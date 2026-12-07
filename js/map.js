/**
 * HeritageMap — Bản đồ số tương tác song chế độ (Leaflet + Bản đồ SVG Offline)
 * Bảo đảm hiển thị đầy đủ ghim di sản, bộ lọc, tuyến du lịch văn hóa, chú giải và popup
 * ngay cả khi trình diễn ngoại tuyến (offline) hoặc mở trực tiếp file://.
 */
(function (global) {
  'use strict';

  var CUSTOM_POINTS_KEY = 'gialaidong_custom_points_v1';

  var HeritageMap = {
    mode: 'auto', // 'leaflet' | 'svg'
    basemapType: 'street',
    leafletMap: null,
    leafletBasemapLayer: null,
    leafletLayer: null,
    leafletRouteLayer: null,
    leafletBufferLayer: null,
    leafletZoneLayer: null,
    leafletMeasureLayer: null,
    leafletCustomGeoJsonLayer: null,
    leafletUserLayer: null,
    leafletMarkers: {},
    activeRouteId: null,
    selectedPointId: null,
    customPoints: [],
    customGeoJsonData: null,
    gisLayers: {
      points: true,
      buffers: false,
      zones: false,
      customGeoJson: true
    },
    gisTool: 'none', // 'none' | 'distance' | 'area' | 'buffer'
    bufferRadiusMeters: 5000,
    measureCoords: [],
    filters: {
      heritageId: 'all',
      level: 'all',
      status: 'all',
      query: ''
    },
    onOpenDetail: null,
    onOpenQR: null,
    onQuickAddAtCoords: null,

    init: function (options) {
      var opts = options || {};
      this.onOpenDetail = opts.onOpenDetail || function () {};
      this.onOpenQR = opts.onOpenQR || function () {};
      this.onQuickAddAtCoords = opts.onQuickAddAtCoords || function () {};

      this.loadCustomPoints();
      this.bindControls();
      this.renderLegend();

      // Khởi tạo ngay Bản đồ đồ họa (Offline) để hiển thị tức thì không bị chặn mạng
      this.mode = 'svg';
      this.updateModeButtons();
      this.applyFilters();

      // Hiển thị thời tiết & tọa độ CRS mặc định cho điểm trung tâm Quy Nhơn
      var allPts = this.getAllPoints();
      if (allPts.length > 0) {
        var defPt = this.getPointById('pt-quang-truong-qn') || allPts[0];
        this.updateCoordReadout(defPt.lat, defPt.lng, defPt.name);
        if (global.HeritageWeather) {
          global.HeritageWeather.renderMapWeatherBar(defPt, false);
        }
      }

      // Tải nền Leaflet không chặn khi có kết nối mạng
      if (navigator.onLine !== false) {
        this.loadLeafletAsync();
      }
    },

    loadCustomPoints: function () {
      try {
        var raw = global.localStorage.getItem(CUSTOM_POINTS_KEY);
        this.customPoints = raw ? JSON.parse(raw) : [];
      } catch (e) {
        this.customPoints = [];
      }
    },

    saveCustomPoints: function () {
      try {
        global.localStorage.setItem(CUSTOM_POINTS_KEY, JSON.stringify(this.customPoints));
      } catch (e) {}
    },

    getAllPoints: function () {
      return global.HERITAGE_DATA.mapPoints.concat(this.customPoints);
    },

    latLngToSvg: function (lat, lng) {
      var x = Math.round(220 + (lng - 108.90) * 1150);
      var y = Math.round(520 - (lat - 13.75) * 530);
      return {
        svgX: Math.max(40, Math.min(750, x)),
        svgY: Math.max(40, Math.min(540, y))
      };
    },

    addCustomPoint: function (pt) {
      var coords = this.latLngToSvg(pt.lat, pt.lng);
      pt.svgX = coords.svgX;
      pt.svgY = coords.svgY;
      pt.isCustom = true;
      this.customPoints.push(pt);
      this.saveCustomPoints();
      this.applyFilters();
      this.selectPoint(pt.id);
    },

    resetCustomPoints: function () {
      this.customPoints = [];
      this.saveCustomPoints();
      this.selectedPointId = null;
      this.applyFilters();
    },

    getPointById: function (pointId) {
      var allPts = this.getAllPoints();
      for (var i = 0; i < allPts.length; i++) {
        if (allPts[i].id === pointId) return allPts[i];
      }
      return null;
    },

    loadLeafletAsync: function () {
      var self = this;
      if (typeof global.L !== 'undefined') {
        this.tryUpgradeToLeaflet();
        return;
      }
      var css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(css);

      var script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.async = true;
      script.onload = function () {
        if (self.userLockedSvg) return;
        self.tryUpgradeToLeaflet();
      };
      document.head.appendChild(script);
    },

    tryUpgradeToLeaflet: function () {
      if (typeof global.L === 'undefined') return;
      this.mode = 'leaflet';
      this.initLeaflet();
      this.updateModeButtons();
      this.renderCurrentMode();
      if (this.leafletMap) {
        var mapRef = this.leafletMap;
        setTimeout(function () { mapRef.invalidateSize(); }, 80);
      }
    },

    bindControls: function () {
      var self = this;

      var heritageSelect = document.getElementById('map-filter-heritage');
      var levelSelect = document.getElementById('map-filter-level');
      var statusSelect = document.getElementById('map-filter-status');
      var searchInput = document.getElementById('map-search');
      var resetBtn = document.getElementById('map-reset-btn');
      var btnLeaflet = document.getElementById('btn-mode-leaflet');
      var btnSvg = document.getElementById('btn-mode-svg');
      var clearRouteBtn = document.getElementById('map-clear-route');

      if (heritageSelect) {
        heritageSelect.addEventListener('change', function () {
          self.filters.heritageId = this.value;
          self.applyFilters();
        });
      }
      if (levelSelect) {
        levelSelect.addEventListener('change', function () {
          self.filters.level = this.value;
          self.applyFilters();
        });
      }
      if (statusSelect) {
        statusSelect.addEventListener('change', function () {
          self.filters.status = this.value;
          self.applyFilters();
        });
      }
      if (searchInput) {
        searchInput.addEventListener('input', function () {
          self.filters.query = this.value.trim().toLowerCase();
          self.applyFilters();
        });
      }
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          self.filters = { heritageId: 'all', level: 'all', status: 'all', query: '' };
          self.activeRouteId = null;
          if (heritageSelect) heritageSelect.value = 'all';
          if (levelSelect) levelSelect.value = 'all';
          if (statusSelect) statusSelect.value = 'all';
          if (searchInput) searchInput.value = '';
          self.applyFilters();
        });
      }
      if (clearRouteBtn) {
        clearRouteBtn.addEventListener('click', function () {
          self.activeRouteId = null;
          self.applyFilters();
        });
      }
      if (btnLeaflet) {
        btnLeaflet.addEventListener('click', function () {
          self.switchMode('leaflet');
        });
      }
      if (btnSvg) {
        btnSvg.addEventListener('click', function () {
          self.switchMode('svg');
        });
      }

      var fitBtn = document.getElementById('btn-fit-markers');
      if (fitBtn) {
        fitBtn.addEventListener('click', function () {
          self.fitAllMarkers();
        });
      }

      document.querySelectorAll('[data-basemap]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          self.switchBasemap(this.getAttribute('data-basemap'));
        });
      });

      // GIS Layer toggles
      document.querySelectorAll('[data-gis-layer]').forEach(function (cb) {
        cb.addEventListener('change', function () {
          var layerName = this.getAttribute('data-gis-layer');
          self.gisLayers[layerName] = !!this.checked;
          self.renderCurrentMode();
        });
      });

      // GIS Spatial Analysis tools
      document.querySelectorAll('[data-gis-tool]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var tool = this.getAttribute('data-gis-tool');
          self.setGisTool(self.gisTool === tool ? 'none' : tool);
        });
      });

      var bufferRadiusSelect = document.getElementById('gis-buffer-radius');
      if (bufferRadiusSelect) {
        bufferRadiusSelect.addEventListener('change', function () {
          self.bufferRadiusMeters = parseInt(this.value, 10) || 5000;
          if (self.gisLayers.buffers) self.renderCurrentMode();
          if (self.gisTool === 'buffer' && self.measureCoords.length > 0) {
            var last = self.measureCoords[self.measureCoords.length - 1];
            self.runBufferQueryAt(last[0], last[1]);
          }
        });
      }

      var clearToolBtn = document.getElementById('gis-tool-clear');
      if (clearToolBtn) {
        clearToolBtn.addEventListener('click', function () {
          self.clearGisToolData();
        });
      }

      var locateBtn = document.getElementById('btn-gis-locate');
      if (locateBtn) {
        locateBtn.addEventListener('click', function () {
          self.locateUser();
        });
      }

      var importInput = document.getElementById('gis-import-geojson');
      if (importInput) {
        importInput.addEventListener('change', function (e) {
          var file = e.target.files && e.target.files[0];
          if (!file) return;
          var reader = new FileReader();
          reader.onload = function (ev) {
            try {
              var parsed = JSON.parse(ev.target.result);
              self.importGeoJSON(parsed, file.name);
            } catch (err) {
              self.showMapNotice('Tệp GeoJSON không hợp lệ: ' + err.message);
            }
            importInput.value = '';
          };
          reader.readAsText(file, 'utf-8');
        });
      }

      var fsBtn = document.getElementById('btn-map-fullscreen');
      var exitFsBtn = document.getElementById('btn-map-exit-fullscreen');
      var toggleFullscreen = function (forceState) {
        var ws = document.getElementById('map-workspace');
        if (!ws) return;
        var next = typeof forceState === 'boolean' ? forceState : !ws.classList.contains('is-fullscreen');
        ws.classList.toggle('is-fullscreen', next);
        document.body.classList.toggle('map-fullscreen-open', next);
        if (fsBtn) {
          fsBtn.setAttribute('aria-expanded', next ? 'true' : 'false');
          fsBtn.textContent = next ? 'Thu gọn bản đồ' : 'Mở toàn bản đồ';
        }
        if (exitFsBtn) {
          exitFsBtn.hidden = !next;
        }
        setTimeout(function () {
          if (self.leafletMap) self.leafletMap.invalidateSize();
        }, 180);
      };
      if (fsBtn) fsBtn.addEventListener('click', function () { toggleFullscreen(); });
      if (exitFsBtn) exitFsBtn.addEventListener('click', function () { toggleFullscreen(false); });
      document.addEventListener('keydown', function (e) {
        var ws = document.getElementById('map-workspace');
        if (e.key === 'Escape' && ws && ws.classList.contains('is-fullscreen')) {
          toggleFullscreen(false);
        }
      });
    },

    switchMode: function (targetMode) {
      if (targetMode === 'leaflet') {
        this.userLockedSvg = false;
        if (typeof global.L === 'undefined') {
          this.showMapNotice('Chưa tải được thư viện bản đồ trực tuyến (đang ngoại tuyến) — giữ Bản đồ đồ họa Offline.');
          this.mode = 'svg';
        } else {
          this.mode = 'leaflet';
          if (!this.leafletMap) this.initLeaflet();
        }
      } else {
        this.userLockedSvg = true;
        this.mode = 'svg';
      }
      this.updateModeButtons();
      this.renderCurrentMode();
      if (this.mode === 'leaflet' && this.leafletMap) {
        var mapRef = this.leafletMap;
        setTimeout(function () {
          mapRef.invalidateSize();
        }, 80);
      }
    },

    updateModeButtons: function () {
      var leafletEl = document.getElementById('leaflet-map');
      var svgEl = document.getElementById('svg-map-wrap');
      var btnLeaflet = document.getElementById('btn-mode-leaflet');
      var btnSvg = document.getElementById('btn-mode-svg');
      var statusBadge = document.getElementById('map-mode-badge');
      var basemapSwitcher = document.getElementById('basemap-switcher');
      var gisToolbar = document.getElementById('gis-toolbar');

      if (this.mode === 'leaflet') {
        if (leafletEl) leafletEl.hidden = false;
        if (svgEl) svgEl.hidden = true;
        if (btnLeaflet) btnLeaflet.classList.add('is-active');
        if (btnSvg) btnSvg.classList.remove('is-active');
        if (basemapSwitcher) basemapSwitcher.hidden = false;
        if (gisToolbar) gisToolbar.classList.remove('is-offline');
        if (statusBadge) statusBadge.textContent = 'Chế độ: WebGIS Leaflet (EPSG:4326)';
      } else {
        if (leafletEl) leafletEl.hidden = true;
        if (svgEl) svgEl.hidden = false;
        if (btnLeaflet) btnLeaflet.classList.remove('is-active');
        if (btnSvg) btnSvg.classList.add('is-active');
        if (basemapSwitcher) basemapSwitcher.hidden = true;
        if (gisToolbar) gisToolbar.classList.add('is-offline');
        if (statusBadge) statusBadge.textContent = 'Chế độ: Bản đồ đồ họa (Offline)';
      }
    },

    showMapNotice: function (msg) {
      var notice = document.getElementById('map-notice');
      if (!notice) return;
      notice.textContent = msg;
      notice.hidden = false;
      setTimeout(function () {
        notice.hidden = true;
      }, 4500);
    },

    initLeaflet: function () {
      var container = document.getElementById('leaflet-map');
      if (!container || typeof global.L === 'undefined' || this.leafletMap) return;

      var self = this;
      this.leafletMap = global.L.map(container, {
        center: [14.05, 109.12],
        zoom: 9,
        scrollWheelZoom: false
      });

      this.switchBasemap(this.basemapType);
      global.L.control.scale({ metric: true, imperial: false, position: 'bottomleft' }).addTo(this.leafletMap);

      this.leafletZoneLayer = global.L.layerGroup().addTo(this.leafletMap);
      this.leafletBufferLayer = global.L.layerGroup().addTo(this.leafletMap);
      this.leafletRouteLayer = global.L.layerGroup().addTo(this.leafletMap);
      this.leafletCustomGeoJsonLayer = global.L.layerGroup().addTo(this.leafletMap);
      this.leafletLayer = global.L.layerGroup().addTo(this.leafletMap);
      this.leafletMeasureLayer = global.L.layerGroup().addTo(this.leafletMap);
      this.leafletUserLayer = global.L.layerGroup().addTo(this.leafletMap);

      // Thanh tọa độ CRS thời gian thực (EPSG:4326, DMS, EPSG:3857, UTM 49N)
      this.leafletMap.on('mousemove', function (e) {
        self.updateCoordReadout(e.latlng.lat, e.latlng.lng);
      });

      // Xử lý click cho công cụ Phân tích Không gian (Đo khoảng cách / Diện tích / Buffer)
      this.leafletMap.on('click', function (e) {
        if (self.gisTool === 'none') return;
        var lat = e.latlng.lat;
        var lng = e.latlng.lng;
        if (self.gisTool === 'distance' || self.gisTool === 'area') {
          self.measureCoords.push([lat, lng]);
          self.renderMeasureOverlay();
        } else if (self.gisTool === 'buffer') {
          self.measureCoords = [[lat, lng]];
          self.runBufferQueryAt(lat, lng);
        }
      });

      // Nhấp chuột phải lên bản đồ để lấy nhanh tọa độ thực địa
      this.leafletMap.on('contextmenu', function (e) {
        var lat = e.latlng.lat.toFixed(5);
        var lng = e.latlng.lng.toFixed(5);
        var popupNode = document.createElement('div');
        popupNode.className = 'map-popup';
        popupNode.innerHTML =
          '<div class="map-popup-tag">Tọa độ thực địa</div>' +
          '<p style="font-family:var(--font-mono);font-size:12px;margin:6px 0">Vĩ độ: <strong>' + lat + '</strong><br>Kinh độ: <strong>' + lng + '</strong></p>' +
          '<button type="button" class="btn-mini btn-mini-primary" data-quick-add> + Thêm di sản tại điểm này</button>';

        var quickBtn = popupNode.querySelector('[data-quick-add]');
        if (quickBtn) {
          quickBtn.addEventListener('click', function () {
            self.leafletMap.closePopup();
            self.onQuickAddAtCoords(lat, lng);
          });
        }
        global.L.popup().setLatLng(e.latlng).setContent(popupNode).openOn(self.leafletMap);
      });
    },

    switchBasemap: function (type) {
      if (!this.leafletMap || typeof global.L === 'undefined') return;
      var configs = {
        street: {
          url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
          attribution: 'Tiles &copy; Esri &amp; OpenStreetMap contributors',
          maxZoom: 18
        },
        satellite: {
          url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
          attribution: 'Tiles &copy; Esri World Imagery',
          maxZoom: 18
        },
        topo: {
          url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
          attribution: 'Map data &copy; OpenStreetMap, SRTM | OpenTopoMap',
          maxZoom: 17
        },
        osm: {
          url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
          attribution: '&copy; OpenStreetMap contributors',
          maxZoom: 19
        }
      };
      var cfg = configs[type] || configs.street;
      this.basemapType = type;

      if (this.leafletBasemapLayer) {
        this.leafletMap.removeLayer(this.leafletBasemapLayer);
      }

      var self = this;
      var tileLayer = global.L.tileLayer(cfg.url, {
        attribution: cfg.attribution,
        maxZoom: cfg.maxZoom
      });

      var tileFailedCount = 0;
      tileLayer.on('tileerror', function () {
        tileFailedCount++;
        if (tileFailedCount >= 3 && self.mode === 'leaflet') {
          self.mode = 'svg';
          self.updateModeButtons();
          self.renderCurrentMode();
          self.showMapNotice('Không tải được nền bản đồ trực tuyến — hệ thống đã tự chuyển sang Bản đồ đồ họa Offline.');
        }
      });

      this.leafletBasemapLayer = tileLayer.addTo(this.leafletMap);

      document.querySelectorAll('[data-basemap]').forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-basemap') === type);
      });
    },

    fitAllMarkers: function () {
      var points = this.getFilteredPoints();
      if (!points.length) return;
      if (this.mode === 'leaflet' && this.leafletMap && typeof global.L !== 'undefined') {
        var bounds = global.L.latLngBounds(
          points.map(function (p) {
            return [p.lat, p.lng];
          })
        );
        this.leafletMap.fitBounds(bounds, { padding: [45, 45], maxZoom: 13 });
      } else {
        this.selectedPointId = null;
        this.renderSidebarList();
        this.renderSvgMap();
      }
    },

    getHeritageById: function (id) {
      var list = global.HERITAGE_DATA.heritages;
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === id) return list[i];
      }
      return null;
    },

    getFilteredPoints: function () {
      var self = this;
      var points = this.getAllPoints();
      return points.filter(function (pt) {
        var h = self.getHeritageById(pt.heritageId);
        if (!h) return false;
        if (self.filters.heritageId !== 'all' && pt.heritageId !== self.filters.heritageId) return false;
        if (self.filters.level !== 'all' && h.recognitionLevel !== self.filters.level) return false;
        if (self.filters.status !== 'all' && h.verification.status !== self.filters.status) return false;
        if (self.filters.query) {
          var hay = (pt.name + ' ' + pt.locality + ' ' + pt.summary + ' ' + h.name).toLowerCase();
          if (hay.indexOf(self.filters.query) === -1) return false;
        }
        return true;
      });
    },

    applyFilters: function () {
      this.renderSidebarList();
      this.renderCurrentMode();
      this.updateRouteBanner();
    },

    renderLegend: function () {
      var el = document.getElementById('map-legend');
      if (!el) return;
      var self = this;
      var html = '';
      global.HERITAGE_DATA.heritages.forEach(function (h) {
        html +=
          '<button type="button" class="legend-chip" data-filter-heritage="' +
          h.id +
          '">' +
          '<span class="legend-dot" style="background:' +
          h.color +
          '"></span>' +
          '<span>' +
          h.shortName +
          '</span>' +
          '</button>';
      });
      el.innerHTML = html;

      var chips = el.querySelectorAll('.legend-chip');
      chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
          var hid = this.getAttribute('data-filter-heritage');
          var select = document.getElementById('map-filter-heritage');
          if (self.filters.heritageId === hid) {
            self.filters.heritageId = 'all';
          } else {
            self.filters.heritageId = hid;
          }
          if (select) select.value = self.filters.heritageId;
          self.applyFilters();
        });
      });
    },

    updateRouteBanner: function () {
      var banner = document.getElementById('map-route-banner');
      var titleEl = document.getElementById('map-route-title');
      if (!banner || !titleEl) return;
      if (!this.activeRouteId) {
        banner.hidden = true;
        return;
      }
      var route = null;
      var routes = global.HERITAGE_DATA.tourismRoutes;
      for (var i = 0; i < routes.length; i++) {
        if (routes[i].id === this.activeRouteId) {
          route = routes[i];
          break;
        }
      }
      if (!route) {
        banner.hidden = true;
        return;
      }
      titleEl.textContent = 'Đang hiển thị tuyến: ' + route.name + ' (' + route.pointIds.length + ' điểm)';
      banner.hidden = false;
    },

    renderSidebarList: function () {
      var listEl = document.getElementById('map-point-list');
      var countEl = document.getElementById('map-point-count');
      if (!listEl) return;

      var points = this.getFilteredPoints();
      if (countEl) {
        countEl.textContent = points.length + ' / ' + this.getAllPoints().length + ' điểm';
      }

      if (!points.length) {
        listEl.innerHTML =
          '<div class="empty-state">Không tìm thấy điểm di sản nào khớp bộ lọc. Hãy bấm "Đặt lại" để xem lại toàn bộ 10 địa điểm.</div>';
        return;
      }

      var self = this;
      var html = '';
      points.forEach(function (pt) {
        var h = self.getHeritageById(pt.heritageId);
        var activeCls = self.selectedPointId === pt.id ? ' is-selected' : '';
        html +=
          '<article class="point-item' +
          activeCls +
          '" data-point-id="' +
          pt.id +
          '" tabindex="0" role="button">' +
          '<div class="point-item-head">' +
          '<span class="point-dot" style="background:' +
          h.color +
          '"></span>' +
          '<span class="point-tag">' +
          h.shortName +
          '</span>' +
          '<span class="status-pill status-' +
          h.verification.status +
          '">' +
          (h.verification.status === 'verified' ? 'Đã xác minh' : 'Đang hoàn thiện') +
          '</span>' +
          '</div>' +
          '<h4 class="point-title">' +
          pt.name +
          '</h4>' +
          '<p class="point-loc">' +
          pt.locality +
          '</p>' +
          '</article>';
      });
      listEl.innerHTML = html;

      var items = listEl.querySelectorAll('.point-item');
      items.forEach(function (el) {
        el.addEventListener('click', function () {
          self.selectPoint(this.getAttribute('data-point-id'));
        });
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            self.selectPoint(this.getAttribute('data-point-id'));
          }
        });
      });

      // Cập nhật trạng thái nổi bật cho legend
      var legendChips = document.querySelectorAll('.legend-chip');
      legendChips.forEach(function (chip) {
        var cid = chip.getAttribute('data-filter-heritage');
        chip.classList.toggle('is-active', self.filters.heritageId === cid);
      });
    },

    renderCurrentMode: function () {
      if (this.mode === 'leaflet' && this.leafletMap) {
        this.renderLeafletMarkers();
      } else {
        this.renderSvgMap();
      }
    },

    getActiveRoutePoints: function () {
      if (!this.activeRouteId) return [];
      var routes = global.HERITAGE_DATA.tourismRoutes;
      var route = null;
      for (var i = 0; i < routes.length; i++) {
        if (routes[i].id === this.activeRouteId) {
          route = routes[i];
          break;
        }
      }
      if (!route) return [];
      var allPts = global.HERITAGE_DATA.mapPoints;
      var out = [];
      route.pointIds.forEach(function (pid) {
        for (var j = 0; j < allPts.length; j++) {
          if (allPts[j].id === pid) {
            out.push(allPts[j]);
            break;
          }
        }
      });
      return out;
    },

    renderLeafletMarkers: function () {
      if (!this.leafletLayer || !this.leafletRouteLayer) return;
      this.leafletLayer.clearLayers();
      this.leafletRouteLayer.clearLayers();
      if (this.leafletBufferLayer) this.leafletBufferLayer.clearLayers();
      if (this.leafletZoneLayer) this.leafletZoneLayer.clearLayers();
      if (this.leafletCustomGeoJsonLayer) this.leafletCustomGeoJsonLayer.clearLayers();
      this.leafletMarkers = {};

      var self = this;
      var points = this.getFilteredPoints();

      // Lớp 1: Ranh giới vùng không gian văn hóa Gia Lai Đông (GeoJSON Polygon)
      this.renderGisZonesLayer();

      // Lớp 2: Vùng đệm bảo tồn (Buffer Polygon) quanh các điểm di sản
      this.renderGisBuffersLayer(points);

      // Lớp 3: GeoJSON người dùng nạp thêm
      this.renderCustomGeoJsonLayer();

      // Vẽ tuyến du lịch nếu đang chọn
      var routePts = this.getActiveRoutePoints();
      if (routePts.length >= 2) {
        var latlngs = routePts.map(function (p) {
          return [p.lat, p.lng];
        });
        global.L.polyline(latlngs, {
          color: '#B43B27',
          weight: 4,
          dashArray: '8 8',
          opacity: 0.9
        }).addTo(this.leafletRouteLayer);
      }

      if (!this.gisLayers.points) return;

      var featuredIds = {
        'pt-phu-gia': true,
        'pt-bai-choi-qn': true,
        'pt-tam-quan': true,
        'pt-tuong-dao-tan': true,
        'pt-vo-trung-tam': true
      };

      points.forEach(function (pt) {
        var h = self.getHeritageById(pt.heritageId);
        var isFeatured = !!featuredIds[pt.id];
        var markerIcon = global.L.divIcon({
          className: 'custom-heritage-pin',
          html:
            '<div class="leaflet-pin-dot' + (isFeatured ? ' is-featured' : '') + '" style="background:' +
            h.color +
            '"><span></span></div>',
          iconSize: [24, 24],
          iconAnchor: [12, 12]
        });

        var marker = global.L.marker([pt.lat, pt.lng], { icon: markerIcon }).addTo(self.leafletLayer);
        marker.bindTooltip(pt.name, {
          permanent: isFeatured,
          direction: 'right',
          offset: [12, 0],
          className: 'leaflet-pin-tooltip'
        });
        var popupNode = document.createElement('div');
        popupNode.className = 'map-popup';
        popupNode.innerHTML =
          '<div class="map-popup-media">' +
          '<img src="' + (pt.image || h.image) + '" alt="' + (pt.imageAlt || h.imageAlt) + '">' +
          '<span class="map-popup-badge" style="background:' + h.color + '">' + h.shortName + '</span>' +
          '</div>' +
          '<div class="map-popup-body">' +
          '<h4>' + pt.name + '</h4>' +
          '<p class="map-popup-loc">📍 ' + pt.locality + '</p>' +
          '<p class="map-popup-desc">' + pt.summary + '</p>' +
          '<div class="map-popup-actions">' +
          '<button type="button" class="btn-mini btn-mini-primary map-popup-main-btn" data-popup-detail="' + h.id + '">Xem hồ sơ di sản số</button>' +
          '<div class="map-popup-subactions">' +
          '<button type="button" class="btn-mini" data-popup-qr="' + h.id + '">Mã QR</button>' +
          '<a class="btn-mini" href="https://www.google.com/maps/dir/?api=1&destination=' + pt.lat + ',' + pt.lng + '" target="_blank" rel="noopener noreferrer">Chỉ đường</a>' +
          '</div>' +
          '</div>' +
          '</div>';

        var dBtn = popupNode.querySelector('[data-popup-detail]');
        var qBtn = popupNode.querySelector('[data-popup-qr]');
        if (dBtn) {
          dBtn.addEventListener('click', function (ev) {
            ev.stopPropagation();
            self.onOpenDetail(h.id, pt.id);
          });
        }
        if (qBtn) {
          qBtn.addEventListener('click', function (ev) {
            ev.stopPropagation();
            self.onOpenQR(h.id, pt.id);
          });
        }

        marker.bindPopup(popupNode, { maxWidth: 310, minWidth: 280 });
        marker.on('popupopen', function () {
          self.selectedPointId = pt.id;
          self.renderSidebarList();
        });

        self.leafletMarkers[pt.id] = marker;
      });
    },

    renderSvgMap: function () {
      var container = document.getElementById('svg-map-canvas');
      if (!container) return;

      var self = this;
      var points = this.getFilteredPoints();
      var routePts = this.getActiveRoutePoints();

      var routePath = '';
      if (routePts.length >= 2) {
        var coords = routePts.map(function (p) {
          return p.svgX + ',' + p.svgY;
        });
        routePath =
          '<polyline points="' +
          coords.join(' ') +
          '" fill="none" stroke="#B43B27" stroke-width="3.5" stroke-dasharray="9 6" stroke-linecap="round" stroke-linejoin="round"/>';
      }

      var pinsSvg = '';
      points.forEach(function (pt, idx) {
        var h = self.getHeritageById(pt.heritageId);
        var isSel = self.selectedPointId === pt.id;
        var r = isSel ? 12 : 9.5;
        var labelLeft = pt.svgX >= 520;
        var labelX = labelLeft ? pt.svgX - 14 : pt.svgX + 14;
        var anchor = labelLeft ? 'end' : 'start';
        pinsSvg +=
          '<g class="svg-pin-group" data-svg-point="' +
          pt.id +
          '" tabindex="0" role="button" aria-label="' +
          pt.name +
          '">' +
          (isSel ? '<circle cx="' + pt.svgX + '" cy="' + pt.svgY + '" r="20" fill="' + h.color + '" opacity="0.22"/>' : '') +
          '<circle cx="' +
          pt.svgX +
          '" cy="' +
          pt.svgY +
          '" r="' +
          r +
          '" fill="' +
          h.color +
          '" stroke="#FAF6EF" stroke-width="3"/>' +
          '<text x="' +
          labelX +
          '" y="' +
          (pt.svgY + 4) +
          '" text-anchor="' +
          anchor +
          '" class="svg-pin-label">' +
          (idx + 1) +
          '. ' +
          pt.name +
          '</text>' +
          '</g>';
      });

      container.innerHTML =
        '<svg viewBox="0 0 800 580" class="offline-map-svg" role="img" aria-label="Bản đồ số vùng Gia Lai Đông">' +
        '<defs>' +
        '<linearGradient id="seaBg" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="#D9E8EC"/>' +
        '<stop offset="100%" stop-color="#C7DCE3"/>' +
        '</linearGradient>' +
        '</defs>' +
        '<!-- Biển Đông -->' +
        '<rect width="800" height="580" fill="url(#seaBg)"/>' +
        '<!-- Lưới kinh vĩ độ mờ -->' +
        '<g stroke="#9EB9C2" stroke-width="0.8" stroke-dasharray="4 6" opacity="0.5">' +
        '<line x1="0" y1="120" x2="800" y2="120"/><line x1="0" y1="240" x2="800" y2="240"/>' +
        '<line x1="0" y1="360" x2="800" y2="360"/><line x1="0" y1="480" x2="800" y2="480"/>' +
        '<line x1="160" y1="0" x2="160" y2="580"/><line x1="320" y1="0" x2="320" y2="580"/>' +
        '<line x1="480" y1="0" x2="480" y2="580"/><line x1="640" y1="0" x2="640" y2="580"/>' +
        '</g>' +
        '<!-- Đường bờ đất liền Gia Lai Đông (dạng bản đồ biên tập) -->' +
        '<path d="M0,0 L435,0 C442,40 448,68 456,92 C472,126 502,155 516,188 C525,212 518,245 508,274 C498,305 516,336 534,358 C576,348 648,358 672,388 C684,412 664,442 622,456 C606,466 604,492 595,520 C582,545 554,562 536,580 L0,580 Z" fill="#F4EDE0" stroke="#B7A992" stroke-width="2"/>' +
        '<!-- Đầm Thị Nại -->' +
        '<path d="M532,372 C558,366 592,388 594,424 C594,448 574,462 558,452 C540,438 524,398 532,372 Z" fill="#CFE2E7" stroke="#9EB9C2" stroke-width="1.2"/>' +
        '<!-- Sông Côn chảy từ Tây Sơn về Tuy Phước -->' +
        '<path d="M110,362 C195,350 280,368 360,378 C435,388 492,402 536,418" fill="none" stroke="#8EB7C4" stroke-width="3" opacity="0.75"/>' +
        '<!-- Tên địa bàn tham chiếu -->' +
        '<g class="svg-region-labels">' +
        '<text x="305" y="96">HOÀI NHƠN</text>' +
        '<text x="315" y="295">PHÙ CÁT / XUÂN AN</text>' +
        '<text x="150" y="330">TÂY SƠN</text>' +
        '<text x="330" y="395">AN NHƠN</text>' +
        '<text x="415" y="458">TUY PHƯỚC</text>' +
        '<text x="485" y="535">QUY NHƠN</text>' +
        '<text x="645" y="215" class="svg-sea-label">BIỂN ĐÔNG</text>' +
        '</g>' +
        routePath +
        pinsSvg +
        '</svg>';

      var groups = container.querySelectorAll('.svg-pin-group');
      groups.forEach(function (g) {
        g.addEventListener('click', function () {
          self.selectPoint(this.getAttribute('data-svg-point'));
        });
        g.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            self.selectPoint(this.getAttribute('data-svg-point'));
          }
        });
      });

      this.renderSvgDetailCard();
    },

    renderSvgDetailCard: function () {
      var card = document.getElementById('svg-selected-card');
      if (!card) return;
      if (!this.selectedPointId) {
        card.innerHTML =
          '<p class="svg-hint">Chạm vào một điểm ghim trên bản đồ hoặc danh sách bên cạnh để xem thông tin nhanh, mở hồ sơ 7 trường hoặc tạo mã QR.</p>';
        return;
      }
      var pt = this.getPointById(this.selectedPointId);
      if (!pt) return;
      var h = this.getHeritageById(pt.heritageId);
      var self = this;

      card.innerHTML =
        '<div class="svg-card-top">' +
        '<span class="point-tag" style="color:' +
        h.color +
        '">' +
        h.shortName +
        '</span>' +
        '<span class="status-pill status-' +
        h.verification.status +
        '">' +
        h.verification.statusText +
        '</span>' +
        '</div>' +
        '<h4>' +
        pt.name +
        '</h4>' +
        '<p class="point-loc">' +
        pt.locality +
        ' (' +
        pt.lat +
        '° B, ' +
        pt.lng +
        '° Đ)</p>' +
        '<p>' +
        pt.summary +
        '</p>' +
        '<div class="map-popup-actions">' +
        '<button type="button" class="btn-mini btn-mini-primary" id="svg-card-detail">Xem hồ sơ 7 trường</button>' +
        '<button type="button" class="btn-mini" id="svg-card-qr">Tạo mã QR</button>' +
        '<a class="btn-mini" href="https://www.google.com/maps/dir/?api=1&destination=' +
        pt.lat +
        ',' +
        pt.lng +
        '" target="_blank" rel="noopener noreferrer">Chỉ đường Google Maps</a>' +
        '</div>';

      var btnD = document.getElementById('svg-card-detail');
      var btnQ = document.getElementById('svg-card-qr');
      if (btnD) btnD.addEventListener('click', function () { self.onOpenDetail(h.id, pt.id); });
      if (btnQ) btnQ.addEventListener('click', function () { self.onOpenQR(h.id, pt.id); });
    },

    selectPoint: function (pointId) {
      this.selectedPointId = pointId;
      this.renderSidebarList();

      var pt = this.getPointById(pointId);
      if (pt) {
        this.updateCoordReadout(pt.lat, pt.lng, pt.name);
        if (global.HeritageWeather) {
          global.HeritageWeather.renderMapWeatherBar(pt, false);
        }
        if (this.gisTool === 'buffer' && this.mode === 'leaflet') {
          this.measureCoords = [[pt.lat, pt.lng]];
          this.runBufferQueryAt(pt.lat, pt.lng, pt.name);
        }
      }

      if (this.mode === 'leaflet' && this.leafletMap) {
        var marker = this.leafletMarkers[pointId];
        if (marker) {
          this.leafletMap.panTo(marker.getLatLng(), { animate: true });
          marker.openPopup();
        }
      } else {
        this.renderSvgMap();
      }
    },

    focusHeritage: function (heritageId) {
      this.filters.heritageId = heritageId;
      var select = document.getElementById('map-filter-heritage');
      if (select) select.value = heritageId;
      this.activeRouteId = null;
      this.applyFilters();

      var filtered = this.getFilteredPoints();
      if (filtered.length > 0) {
        this.selectPoint(filtered[0].id);
      }
    },

    showRoute: function (routeId) {
      this.filters = { heritageId: 'all', level: 'all', status: 'all', query: '' };
      var heritageSelect = document.getElementById('map-filter-heritage');
      var levelSelect = document.getElementById('map-filter-level');
      var statusSelect = document.getElementById('map-filter-status');
      var searchInput = document.getElementById('map-search');
      if (heritageSelect) heritageSelect.value = 'all';
      if (levelSelect) levelSelect.value = 'all';
      if (statusSelect) statusSelect.value = 'all';
      if (searchInput) searchInput.value = '';

      this.activeRouteId = routeId;
      this.applyFilters();

      var routePts = this.getActiveRoutePoints();
      if (routePts.length > 0) {
        this.selectedPointId = routePts[0].id;
        this.renderSidebarList();
        if (this.mode === 'leaflet' && this.leafletMap) {
          var bounds = global.L.latLngBounds(
            routePts.map(function (p) {
              return [p.lat, p.lng];
            })
          );
          this.leafletMap.fitBounds(bounds, { padding: [45, 45] });
        } else {
          this.renderSvgMap();
        }
      }
    },

    /* ---------------- CÔNG CỤ & LỚP DỮ LIỆU CHUẨN GIS ---------------- */
    updateCoordReadout: function (lat, lng, label) {
      var bar = document.getElementById('gis-coord-bar');
      if (!bar || !global.HeritageGIS) return;
      var epsg3857 = global.HeritageGIS.latLngToEPSG3857(lat, lng);
      var utm = global.HeritageGIS.latLngToUTM49N(lat, lng);
      var dms = global.HeritageGIS.latLngToDMS(lat, lng);

      bar.innerHTML =
        (label ? '<span class="gis-coord-label">' + label + '</span>' : '') +
        '<span><strong>WGS84 (EPSG:4326):</strong> ' + Number(lat).toFixed(5) + ', ' + Number(lng).toFixed(5) + '</span>' +
        '<span><strong>DMS:</strong> ' + dms + '</span>' +
        '<span><strong>EPSG:3857:</strong> ' + Math.round(epsg3857.x) + ' m, ' + Math.round(epsg3857.y) + ' m</span>' +
        '<span><strong>UTM ' + utm.zone + ':</strong> E ' + Math.round(utm.easting) + ' m, N ' + Math.round(utm.northing) + ' m</span>';
    },

    renderGisZonesLayer: function () {
      if (!this.leafletZoneLayer || !this.gisLayers.zones || !global.HeritageGIS || typeof global.L === 'undefined') return;
      var zonesGeoJson = global.HeritageGIS.buildAdminZonesGeoJSON();
      global.L.geoJSON(zonesGeoJson, {
        style: function (feature) {
          var color = (feature.properties && feature.properties.color) || '#1F5E78';
          return {
            color: color,
            weight: 1.8,
            dashArray: '5 5',
            fillColor: color,
            fillOpacity: 0.08
          };
        },
        onEachFeature: function (feature, layer) {
          var p = feature.properties || {};
          layer.bindPopup(
            '<div class="map-popup"><div class="map-popup-body">' +
              '<div class="map-popup-tag">Vùng không gian văn hóa (GeoJSON Polygon)</div>' +
              '<h4>' + (p.name || 'Khu vực') + '</h4>' +
              '<p class="map-popup-desc">' + (p.focus || '') + '</p>' +
              '<p class="map-popup-loc" style="margin-top:6px">' + (p.note || '') + '</p>' +
            '</div></div>'
          );
        }
      }).addTo(this.leafletZoneLayer);
    },

    renderGisBuffersLayer: function (points) {
      if (!this.leafletBufferLayer || !this.gisLayers.buffers || !global.HeritageGIS || typeof global.L === 'undefined') return;
      var self = this;
      var radius = this.bufferRadiusMeters || 5000;
      (points || []).forEach(function (pt) {
        var h = self.getHeritageById(pt.heritageId);
        var color = (h && h.color) || '#B43B27';
        var ring = global.HeritageGIS.createCirclePolygonCoords(pt.lat, pt.lng, radius, 48);
        var geojsonFeature = {
          type: 'Feature',
          geometry: { type: 'Polygon', coordinates: ring },
          properties: { name: pt.name, radius: radius }
        };
        global.L.geoJSON(geojsonFeature, {
          style: {
            color: color,
            weight: 1.5,
            fillColor: color,
            fillOpacity: 0.12
          }
        }).addTo(self.leafletBufferLayer);
      });
    },

    renderCustomGeoJsonLayer: function () {
      if (!this.leafletCustomGeoJsonLayer || !this.gisLayers.customGeoJson || !this.customGeoJsonData || typeof global.L === 'undefined') return;
      global.L.geoJSON(this.customGeoJsonData, {
        style: {
          color: '#0F766E',
          weight: 2.5,
          fillColor: '#14B8A6',
          fillOpacity: 0.18
        },
        pointToLayer: function (feature, latlng) {
          return global.L.circleMarker(latlng, {
            radius: 7,
            fillColor: '#0F766E',
            color: '#FAF6EF',
            weight: 2,
            fillOpacity: 0.9
          });
        },
        onEachFeature: function (feature, layer) {
          var props = feature.properties || {};
          var keys = Object.keys(props).slice(0, 6);
          var rows = keys
            .map(function (k) {
              return '<div><strong>' + k + ':</strong> ' + String(props[k]) + '</div>';
            })
            .join('');
          layer.bindPopup(
            '<div class="map-popup"><div class="map-popup-body">' +
              '<div class="map-popup-tag">Lớp GeoJSON nhập ngoài</div>' +
              '<h4>' + (props.name || props.ten || 'Đối tượng không gian') + '</h4>' +
              '<div style="font-size:12px;line-height:1.5">' + (rows || 'Không có thuộc tính') + '</div>' +
            '</div></div>'
          );
        }
      }).addTo(this.leafletCustomGeoJsonLayer);
    },

    importGeoJSON: function (geojsonObj, fileName) {
      if (!geojsonObj || (geojsonObj.type !== 'FeatureCollection' && geojsonObj.type !== 'Feature' && !geojsonObj.coordinates)) {
        this.showMapNotice('Dữ liệu không đúng chuẩn GeoJSON (RFC 7946).');
        return;
      }
      this.customGeoJsonData = geojsonObj;
      this.gisLayers.customGeoJson = true;
      var cb = document.querySelector('[data-gis-layer="customGeoJson"]');
      if (cb) {
        cb.checked = true;
        cb.disabled = false;
      }
      if (this.mode !== 'leaflet' && typeof global.L !== 'undefined') {
        this.switchMode('leaflet');
      } else {
        this.renderCurrentMode();
      }
      if (this.leafletMap && this.leafletCustomGeoJsonLayer) {
        try {
          var layer = global.L.geoJSON(geojsonObj);
          var b = layer.getBounds();
          if (b && b.isValid()) this.leafletMap.fitBounds(b, { padding: [36, 36] });
        } catch (e) {}
      }
      this.showMapNotice('Đã nạp lớp GeoJSON: ' + (fileName || 'custom.geojson'));
    },

    setGisTool: function (tool) {
      this.gisTool = tool;
      this.measureCoords = [];
      if (this.leafletMeasureLayer) this.leafletMeasureLayer.clearLayers();

      document.querySelectorAll('[data-gis-tool]').forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-gis-tool') === tool);
      });

      var mapEl = document.getElementById('leaflet-map');
      if (mapEl) {
        mapEl.classList.toggle('is-measuring', tool !== 'none');
      }

      var resultEl = document.getElementById('gis-analysis-result');
      if (!resultEl) return;

      if (tool === 'none') {
        resultEl.hidden = true;
        resultEl.innerHTML = '';
        return;
      }

      if (this.mode !== 'leaflet') {
        this.showMapNotice('Công cụ vẽ trực tiếp hoạt động tối ưu trên Bản đồ địa lý (Leaflet).');
      }

      resultEl.hidden = false;
      if (tool === 'distance') {
        resultEl.innerHTML = '<strong>Đo khoảng cách trắc địa:</strong> Nhấp lên bản đồ để chọn các điểm nối tuyến.';
      } else if (tool === 'area') {
        resultEl.innerHTML = '<strong>Đo diện tích đa giác:</strong> Nhấp ít nhất 3 điểm trên bản đồ để khép kín vùng.';
      } else if (tool === 'buffer') {
        resultEl.innerHTML = '<strong>Phân tích vùng đệm (Buffer):</strong> Nhấp một điểm bất kỳ trên bản đồ hoặc chọn 1 điểm di sản để tìm các điểm lân cận.';
      }
    },

    clearGisToolData: function () {
      this.measureCoords = [];
      if (this.leafletMeasureLayer) this.leafletMeasureLayer.clearLayers();
      this.setGisTool('none');
    },

    renderMeasureOverlay: function () {
      if (!this.leafletMeasureLayer || typeof global.L === 'undefined' || !global.HeritageGIS) return;
      this.leafletMeasureLayer.clearLayers();
      var coords = this.measureCoords;
      if (!coords.length) return;

      coords.forEach(function (c) {
        global.L.circleMarker(c, {
          radius: 5,
          color: '#1C1917',
          fillColor: '#FAF6EF',
          weight: 2,
          fillOpacity: 1
        }).addTo(this.leafletMeasureLayer);
      }, this);

      var resultEl = document.getElementById('gis-analysis-result');
      if (this.gisTool === 'distance') {
        if (coords.length >= 2) {
          global.L.polyline(coords, { color: '#B43B27', weight: 3, dashArray: '6 4' }).addTo(this.leafletMeasureLayer);
          var len = global.HeritageGIS.polylineLengthMeters(coords);
          if (resultEl) {
            resultEl.hidden = false;
            resultEl.innerHTML =
              '<strong>Khoảng cách tuyến (' + coords.length + ' điểm):</strong> ' +
              '<code>' + global.HeritageGIS.formatDistance(len) + '</code> (' + Math.round(len) + ' m)';
          }
        }
      } else if (this.gisTool === 'area') {
        if (coords.length >= 2) {
          global.L.polygon(coords, {
            color: '#1F5E78',
            weight: 2.5,
            fillColor: '#1F5E78',
            fillOpacity: 0.2
          }).addTo(this.leafletMeasureLayer);
        }
        if (coords.length >= 3) {
          var area = global.HeritageGIS.polygonAreaSqMeters(coords);
          var perim = global.HeritageGIS.polylineLengthMeters(coords.concat([coords[0]]));
          if (resultEl) {
            resultEl.hidden = false;
            resultEl.innerHTML =
              '<strong>Diện tích vùng (' + coords.length + ' đỉnh):</strong> ' +
              '<code>' + global.HeritageGIS.formatArea(area) + '</code> &bull; ' +
              '<strong>Chu vi:</strong> <code>' + global.HeritageGIS.formatDistance(perim) + '</code>';
          }
        }
      }
    },

    runBufferQueryAt: function (lat, lng, centerLabel) {
      if (!global.HeritageGIS) return;
      var radius = this.bufferRadiusMeters || 5000;
      if (this.leafletMeasureLayer && typeof global.L !== 'undefined') {
        this.leafletMeasureLayer.clearLayers();
        var ring = global.HeritageGIS.createCirclePolygonCoords(lat, lng, radius, 56);
        global.L.geoJSON(
          { type: 'Feature', geometry: { type: 'Polygon', coordinates: ring } },
          { style: { color: '#B43B27', weight: 2, fillColor: '#B43B27', fillOpacity: 0.14 } }
        ).addTo(this.leafletMeasureLayer);
        global.L.circleMarker([lat, lng], {
          radius: 6,
          color: '#FAF6EF',
          fillColor: '#B43B27',
          weight: 2,
          fillOpacity: 1
        }).addTo(this.leafletMeasureLayer);
      }

      var matches = global.HeritageGIS.findPointsWithinRadius(lat, lng, radius, this.getAllPoints());
      var resultEl = document.getElementById('gis-analysis-result');
      if (!resultEl) return;
      resultEl.hidden = false;
      var title =
        '<strong>Truy vấn vùng đệm ' + global.HeritageGIS.formatDistance(radius) + '</strong>' +
        (centerLabel ? ' quanh <em>' + centerLabel + '</em>' : ' tại (' + Number(lat).toFixed(4) + ', ' + Number(lng).toFixed(4) + ')') +
        ': tìm thấy <strong>' + matches.length + '</strong> điểm di sản.';
      if (!matches.length) {
        resultEl.innerHTML = title;
        return;
      }
      var listHtml = matches
        .map(function (m) {
          return '<li>' + m.point.name + ' (<code>' + global.HeritageGIS.formatDistance(m.distanceMeters) + '</code>)</li>';
        })
        .join('');
      resultEl.innerHTML = title + '<ul class="gis-buffer-list">' + listHtml + '</ul>';
    },

    locateUser: function () {
      var self = this;
      if (!navigator.geolocation) {
        this.showMapNotice('Trình duyệt không hỗ trợ định vị GPS (Geolocation).');
        return;
      }
      this.showMapNotice('Đang lấy tọa độ GPS thực địa...');
      navigator.geolocation.getCurrentPosition(
        function (pos) {
          var lat = pos.coords.latitude;
          var lng = pos.coords.longitude;
          var acc = Math.round(pos.coords.accuracy || 0);
          self.updateCoordReadout(lat, lng, 'Vị trí GPS của bạn (±' + acc + ' m)');

          if (self.mode === 'leaflet' && self.leafletMap && self.leafletUserLayer && typeof global.L !== 'undefined') {
            self.leafletUserLayer.clearLayers();
            global.L.circle([lat, lng], { radius: acc, color: '#2563EB', weight: 1, fillOpacity: 0.12 }).addTo(self.leafletUserLayer);
            global.L.circleMarker([lat, lng], {
              radius: 7,
              color: '#FAF6EF',
              fillColor: '#2563EB',
              weight: 2.5,
              fillOpacity: 1
            })
              .bindPopup('<strong>Vị trí hiện tại của bạn</strong><br>Độ chính xác: ±' + acc + ' m')
              .addTo(self.leafletUserLayer)
              .openPopup();
            self.leafletMap.setView([lat, lng], 13);
          }

          if (global.HeritageGIS) {
            var nearest = global.HeritageGIS.findPointsWithinRadius(lat, lng, 200000, self.getAllPoints());
            if (nearest.length > 0) {
              self.showMapNotice(
                'Di sản gần nhất: ' +
                  nearest[0].point.name +
                  ' (' +
                  global.HeritageGIS.formatDistance(nearest[0].distanceMeters) +
                  ')'
              );
            }
          }
        },
        function (err) {
          self.showMapNotice('Không thể định vị GPS: ' + err.message);
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    }
  };

  global.HeritageMap = HeritageMap;
})(window);
