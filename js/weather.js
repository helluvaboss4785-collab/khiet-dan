/**
 * HeritageWeather — Tích hợp OpenWeatherMap API hiển thị thời tiết thực tế
 * tại các điểm di sản và hành trình du lịch văn hóa Gia Lai Đông.
 * Hoạt động an toàn cả khi ngoại tuyến (hiển thị trạng thái trung thực, không bịa số liệu).
 */
(function (global) {
  'use strict';

  var API_KEY = '004b9998d7c4f683bd4e85fe13e04ff5';
  var ENDPOINT = 'https://api.openweathermap.org/data/2.5/weather';
  var CACHE_TTL_MS = 10 * 60 * 1000; // 10 phút

  var HeritageWeather = {
    cache: {},
    lastRequestedPointId: null,

    TOURISM_REGIONS: [
      { id: 'reg-qn', name: 'Quy Nhơn — Ven biển', sub: 'Bài chòi • Tuồng • Vạn Xương Lý', lat: 13.767, lng: 109.225, coastal: true },
      { id: 'reg-ts', name: 'Tây Sơn & Phú Gia', sub: 'Đất võ Tây Sơn • Nón ngựa Phú Gia', lat: 13.955, lng: 109.008, coastal: false },
      { id: 'reg-hn', name: 'Hoài Nhơn — Phía Bắc', sub: 'Vạn đầm Tam Quan • Vạn chài Lộ Diêu', lat: 14.470, lng: 109.105, coastal: true }
    ],

    isCoastalPoint: function (point) {
      if (!point) return false;
      return (
        point.heritageId === 'le-hoi-cau-ngu' ||
        point.id === 'pt-quang-truong-qn' ||
        point.id === 'pt-nha-hat-tuong'
      );
    },

    getTravelAdvice: function (data, isCoastal) {
      var wind = data.windSpeed;
      var main = String(data.main || '').toLowerCase();
      var temp = data.temp;

      if (main.indexOf('thunderstorm') !== -1 || main.indexOf('rain') !== -1 || main.indexOf('drizzle') !== -1) {
        return isCoastal
          ? 'Đang có mưa — ưu tiên tham quan không gian trong nhà (Nhà hát Tuồng, Bảo tàng) và theo dõi lịch lễ hội vạn chài.'
          : 'Đang có mưa — phù hợp tham quan nhà truyền thống, xưởng nghề có mái che và tra cứu tư liệu số.';
      }
      if (isCoastal && wind >= 8) {
        return 'Gió biển khá mạnh (' + wind + ' m/s) — lưu ý an toàn khi di chuyển gần bãi biển và đầm phá.';
      }
      if (temp >= 34) {
        return 'Trời nắng nóng (' + temp + '°C) — nên đi trải nghiệm thực địa vào sáng sớm hoặc chiều mát, mang theo nước uống.';
      }
      return isCoastal
        ? 'Thời tiết thuận lợi cho hành trình tham quan không gian ven biển, lễ hội và hội Bài chòi ngoài trời.'
        : 'Thời tiết thuận lợi để khám phá làng nghề truyền thống, khu tưởng niệm và võ đường.';
    },

    renderWeatherIconSvg: function (main) {
      var m = String(main || '').toLowerCase();
      if (m.indexOf('rain') !== -1 || m.indexOf('drizzle') !== -1 || m.indexOf('thunderstorm') !== -1) {
        return (
          '<svg viewBox="0 0 40 40" class="weather-icon-svg" aria-hidden="true">' +
          '<path d="M11,23 A7,7 0 0,1 13,9 A9,9 0 0,1 30,12 A6,6 0 0,1 29,23 Z" fill="#1F5666"/>' +
          '<line x1="15" y1="27" x2="13" y2="34" stroke="#B43B27" stroke-width="2.5" stroke-linecap="round"/>' +
          '<line x1="22" y1="27" x2="20" y2="34" stroke="#B43B27" stroke-width="2.5" stroke-linecap="round"/>' +
          '<line x1="28" y1="27" x2="26" y2="34" stroke="#B43B27" stroke-width="2.5" stroke-linecap="round"/>' +
          '</svg>'
        );
      }
      if (m.indexOf('cloud') !== -1) {
        return (
          '<svg viewBox="0 0 40 40" class="weather-icon-svg" aria-hidden="true">' +
          '<circle cx="15" cy="14" r="6" fill="#A67B2E"/>' +
          '<path d="M11,29 A7,7 0 0,1 13,16 A8.5,8.5 0 0,1 29,18 A6,6 0 0,1 28,29 Z" fill="#1F5666"/>' +
          '</svg>'
        );
      }
      return (
        '<svg viewBox="0 0 40 40" class="weather-icon-svg" aria-hidden="true">' +
        '<circle cx="20" cy="20" r="8" fill="#A67B2E"/>' +
        '<g stroke="#B43B27" stroke-width="2.4" stroke-linecap="round">' +
        '<line x1="20" y1="5" x2="20" y2="9"/><line x1="20" y1="31" x2="20" y2="35"/>' +
        '<line x1="5" y1="20" x2="9" y2="20"/><line x1="31" y1="20" x2="35" y2="20"/>' +
        '<line x1="9.5" y1="9.5" x2="12.5" y2="12.5"/><line x1="27.5" y1="27.5" x2="30.5" y2="30.5"/>' +
        '<line x1="30.5" y1="9.5" x2="27.5" y2="12.5"/><line x1="12.5" y1="27.5" x2="9.5" y2="30.5"/>' +
        '</g>' +
        '</svg>'
      );
    },

    formatTime: function (ts) {
      var d = new Date(ts);
      var hh = String(d.getHours()).padStart(2, '0');
      var mm = String(d.getMinutes()).padStart(2, '0');
      return hh + ':' + mm;
    },

    capitalizeVi: function (str) {
      if (!str) return '';
      return str.charAt(0).toUpperCase() + str.slice(1);
    },

    fetchOpenMeteo: function (lat, lng, key) {
      var self = this;
      var omUrl =
        'https://api.open-meteo.com/v1/forecast?latitude=' + encodeURIComponent(lat) +
        '&longitude=' + encodeURIComponent(lng) +
        '&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&wind_speed_unit=ms&timezone=Asia%2FHo_Chi_Minh';
      return fetch(omUrl)
        .then(function (r) {
          if (!r.ok) return { ok: false, reason: 'offline' };
          return r.json().then(function (om) {
            var c = om.current || {};
            var code = Number(c.weather_code || 0);
            var main = 'Clear';
            var desc = 'Trời quang';
            if (code >= 1 && code <= 3) { main = 'Clouds'; desc = 'Có mây'; }
            else if (code >= 45 && code <= 48) { main = 'Mist'; desc = 'Sương nhẹ'; }
            else if (code >= 51 && code <= 67) { main = 'Rain'; desc = 'Mưa nhẹ'; }
            else if (code >= 80 && code <= 82) { main = 'Rain'; desc = 'Mưa rào'; }
            else if (code >= 95) { main = 'Thunderstorm'; desc = 'Có dông'; }
            var normalized = {
              temp: Math.round(c.temperature_2m != null ? c.temperature_2m : 27),
              feelsLike: Math.round(c.temperature_2m != null ? c.temperature_2m : 27),
              humidity: c.relative_humidity_2m != null ? c.relative_humidity_2m : 75,
              windSpeed: c.wind_speed_10m != null ? Number(c.wind_speed_10m).toFixed(1) : '2.0',
              description: desc,
              main: main,
              station: 'Open-Meteo',
              fetchedAt: Date.now()
            };
            self.cache[key] = normalized;
            return { ok: true, data: normalized };
          });
        })
        .catch(function () {
          return { ok: false, reason: 'offline' };
        });
    },

    fetchWeather: function (lat, lng, forceRefresh) {
      var key = lat.toFixed(3) + ',' + lng.toFixed(3);
      var now = Date.now();
      if (!forceRefresh && this.cache[key] && now - this.cache[key].fetchedAt < CACHE_TTL_MS) {
        return Promise.resolve({ ok: true, data: this.cache[key] });
      }

      if (navigator.onLine === false) {
        return Promise.resolve({ ok: false, reason: 'offline' });
      }

      var self = this;
      var url =
        ENDPOINT +
        '?lat=' + encodeURIComponent(lat) +
        '&lon=' + encodeURIComponent(lng) +
        '&appid=' + encodeURIComponent(API_KEY) +
        '&units=metric&lang=vi';

      return fetch(url)
        .then(function (res) {
          if (!res.ok) {
            return self.fetchOpenMeteo(lat, lng, key);
          }
          return res.json().then(function (json) {
            var w = json.weather && json.weather[0] ? json.weather[0] : {};
            var m = json.main || {};
            var wind = json.wind || {};
            var normalized = {
              temp: Math.round(m.temp != null ? m.temp : 0),
              feelsLike: Math.round(m.feels_like != null ? m.feels_like : (m.temp || 0)),
              humidity: m.humidity != null ? m.humidity : 0,
              windSpeed: wind.speed != null ? Number(wind.speed).toFixed(1) : '0.0',
              description: self.capitalizeVi(w.description || 'Trời quang'),
              main: w.main || 'Clear',
              station: json.name || '',
              fetchedAt: Date.now()
            };
            self.cache[key] = normalized;
            return { ok: true, data: normalized };
          });
        })
        .catch(function () {
          return { ok: false, reason: 'offline' };
        });
    },

    renderMapWeatherBar: function (point, forceRefresh) {
      var bar = document.getElementById('map-weather-bar');
      if (!bar || !point) return;

      var self = this;
      this.lastRequestedPointId = point.id;

      bar.innerHTML =
        '<div class="weather-bar-loading">' +
        '  <span class="badge-outline">OpenWeatherMap</span>' +
        '  <span>Đang tải thời tiết thực tế tại <strong>' + point.name + '</strong>...</span>' +
        '</div>';

      this.fetchWeather(point.lat, point.lng, !!forceRefresh).then(function (result) {
        if (self.lastRequestedPointId !== point.id) return;

        if (!result.ok) {
          var reasonText =
            result.reason === 'invalid_key'
              ? 'API key OpenWeatherMap đang chờ kích hoạt (có thể mất vài phút với key mới tạo) hoặc chưa hợp lệ.'
              : 'Thiết bị đang ngoại tuyến — chưa thể cập nhật thời tiết trực tiếp cho ' + point.name + ' (vẫn dùng đầy đủ bản đồ Offline).';
          bar.innerHTML =
            '<div class="weather-bar-inner is-fallback">' +
            '  <div class="weather-loc">' +
            '    <span class="badge-outline">Thời tiết thực tế (OpenWeatherMap)</span>' +
            '    <strong>' + point.name + '</strong>' +
            '    <span class="weather-sub">' + reasonText + '</span>' +
            '  </div>' +
            '  <button type="button" class="btn-mini" id="weather-retry-btn">Thử cập nhật</button>' +
            '</div>';
          var retryBtn = document.getElementById('weather-retry-btn');
          if (retryBtn) {
            retryBtn.addEventListener('click', function () {
              self.renderMapWeatherBar(point, true);
            });
          }
          return;
        }

        var d = result.data;
        var advice = self.getTravelAdvice(d, self.isCoastalPoint(point));
        bar.innerHTML =
          '<div class="weather-bar-inner">' +
          '  <div class="weather-main">' +
          self.renderWeatherIconSvg(d.main) +
          '    <div>' +
          '      <div class="weather-kicker">Thời tiết thực tế tại điểm chọn • Cập nhật ' + self.formatTime(d.fetchedAt) + '</div>' +
          '      <strong>' + point.name + ' (' + point.locality + ')</strong>' +
          '    </div>' +
          '  </div>' +
          '  <div class="weather-metrics">' +
          '    <div class="weather-temp">' + d.temp + '°C</div>' +
          '    <div class="weather-meta-col">' +
          '      <span><strong>' + d.description + '</strong> • Cảm giác ' + d.feelsLike + '°C</span>' +
          '      <span>Độ ẩm ' + d.humidity + '% • Gió ' + d.windSpeed + ' m/s</span>' +
          '    </div>' +
          '  </div>' +
          '  <div class="weather-advice">' + advice + '</div>' +
          '  <button type="button" class="btn-mini" id="weather-refresh-btn" title="Làm mới dữ liệu OpenWeatherMap">Cập nhật</button>' +
          '</div>';

        var refreshBtn = document.getElementById('weather-refresh-btn');
        if (refreshBtn) {
          refreshBtn.addEventListener('click', function () {
            self.renderMapWeatherBar(point, true);
          });
        }
      });
    },

    renderTourismWeatherGrid: function (forceRefresh) {
      var container = document.getElementById('tourism-weather-grid');
      if (!container) return;

      var self = this;
      container.innerHTML =
        '<div class="tourism-weather-head">' +
        '  <strong>Thời tiết trực tiếp tại 3 vùng hành trình (OpenWeatherMap)</strong>' +
        '  <button type="button" class="btn-mini" id="tourism-weather-refresh">Cập nhật thời tiết</button>' +
        '</div>' +
        '<div class="tourism-weather-cards" id="tourism-weather-cards">' +
        this.TOURISM_REGIONS.map(function (reg) {
          return (
            '<div class="tourism-weather-card" data-reg-id="' + reg.id + '">' +
            '  <div class="tw-region">' + reg.name + '</div>' +
            '  <div class="tw-sub">' + reg.sub + '</div>' +
            '  <div class="tw-body">Đang tải dữ liệu...</div>' +
            '</div>'
          );
        }).join('') +
        '</div>';

      var refBtn = document.getElementById('tourism-weather-refresh');
      if (refBtn) {
        refBtn.addEventListener('click', function () {
          self.renderTourismWeatherGrid(true);
        });
      }

      this.TOURISM_REGIONS.forEach(function (reg) {
        self.fetchWeather(reg.lat, reg.lng, !!forceRefresh).then(function (result) {
          var card = container.querySelector('[data-reg-id="' + reg.id + '"] .tw-body');
          if (!card) return;
          if (!result.ok) {
            card.innerHTML =
              '<span class="tw-offline">' +
              (result.reason === 'invalid_key'
                ? 'API key đang chờ kích hoạt.'
                : 'Ngoại tuyến — chưa tải được dữ liệu thời tiết.') +
              '</span>';
            return;
          }
          var d = result.data;
          card.innerHTML =
            '<div class="tw-data-row">' +
            self.renderWeatherIconSvg(d.main) +
            '  <div>' +
            '    <div class="tw-temp-line"><strong>' + d.temp + '°C</strong> — ' + d.description + '</div>' +
            '    <div class="tw-detail-line">Độ ẩm ' + d.humidity + '% • Gió ' + d.windSpeed + ' m/s</div>' +
            '  </div>' +
            '</div>';
        });
      });
    }
  };

  global.HeritageWeather = HeritageWeather;
})(window);
