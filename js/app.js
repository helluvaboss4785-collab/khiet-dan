/**
 * HeritageApp — Điều phối giao diện chính, Thư viện 5 di sản, Modal Hồ sơ 7 trường,
 * Trung tâm Mã QR, Trắc nghiệm Giáo dục, Tuyến Du lịch và Phiếu Khảo sát 6 tiêu chí.
 */
(function (global) {
  'use strict';

  var SURVEY_KEY = 'gialaidong_heritage_survey_v1';

  var HeritageApp = {
    quizIdx: 0,
    quizScore: 0,
    quizAnswered: false,
    quizSelectedOption: -1,
    lastFocusedEl: null,
    isSpeaking: false,
    toastTimer: null,

    init: function () {
      this.setupNavMenu();
      this.renderHeritageCards();
      this.renderRoutes();
      this.renderQuiz();
      this.renderTransparencyTable();
      this.setupQRHub();
      this.setupSurvey();
      this.setupModal();
      this.setupAddPointModal();
      this.setupMyMapsModal();

      // Khởi tạo Bản đồ số, Thời tiết du lịch & Trải nghiệm sản phẩm số
      var self = this;
      if (global.HeritageWeather) {
        global.HeritageWeather.renderTourismWeatherGrid(false);
      }
      if (global.HeritageMap) {
        global.HeritageMap.init({
          onOpenDetail: function (id) { self.openHeritageModal(id); },
          onOpenQR: function (id) { self.focusQRForHeritage(id); },
          onQuickAddAtCoords: function (lat, lng) { self.openAddPointModal(lat, lng); }
        });
      }
      if (global.HeritageExperiences) {
        global.HeritageExperiences.init({
          onOpenDetail: function (id) { self.openHeritageModal(id); },
          onOpenQR: function (id) { self.focusQRForHeritage(id); },
          onFocusMap: function (id) {
            self.scrollToId('ban-do-so');
            if (global.HeritageMap) global.HeritageMap.focusHeritage(id);
          }
        });
      }

      this.handleDeepLink();
      this.setupHeroInteractions();
      this.setupScrollReveal();
    },

    setupHeroInteractions: function () {
      var self = this;
      var hero = document.querySelector('.hero--editorial');
      var showcase = document.querySelector('.hero-showcase');
      if (
        hero &&
        showcase &&
        window.matchMedia &&
        window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        hero.addEventListener('pointermove', function (e) {
          var rect = hero.getBoundingClientRect();
          var nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          var ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          showcase.style.setProperty('--hx', (nx * 14).toFixed(1) + 'px');
          showcase.style.setProperty('--hy', (ny * 10).toFixed(1) + 'px');
        });
        hero.addEventListener('pointerleave', function () {
          showcase.style.setProperty('--hx', '0px');
          showcase.style.setProperty('--hy', '0px');
        });
      }

      var inset = document.querySelector('.hero-showcase-inset');
      if (inset) {
        inset.addEventListener('click', function () {
          self.openHeritageModal('non-ngua-phu-gia');
        });
      }

      var card = document.querySelector('.hero-showcase-card');
      if (card) {
        card.addEventListener('click', function () {
          self.openHeritageModal('bai-choi');
        });
      }

      var factCards = document.querySelectorAll('.hero-fact-card');
      var targets = ['di-san', 'ban-do-so', 'minh-bach-khao-sat'];
      factCards.forEach(function (fc, idx) {
        fc.addEventListener('click', function () {
          if (targets[idx]) self.scrollToId(targets[idx]);
        });
      });
    },

    setupScrollReveal: function () {
      if (
        typeof window.IntersectionObserver === 'undefined' ||
        (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      ) {
        return;
      }

      var targets = document.querySelectorAll(
        'main > section:not(.hero) .section-head, ' +
        'main > section:not(.hero) .map-toolbar, ' +
        'main > section:not(.hero) .map-subbar, ' +
        'main > section:not(.hero) .weather-bar, ' +
        'main > section:not(.hero) .map-stage, ' +
        'main > section:not(.hero) .map-sidebar, ' +
        'main > section:not(.hero) .heritage-card, ' +
        'main > section:not(.hero) .exp-tabs, ' +
        'main > section:not(.hero) .exp-stage, ' +
        'main > section:not(.hero) .qr-controls, ' +
        'main > section:not(.hero) .qr-preview-box, ' +
        'main > section:not(.hero) .edu-grid > div > h3, ' +
        'main > section:not(.hero) .tourism-weather-card, ' +
        'main > section:not(.hero) .route-card, ' +
        'main > section:not(.hero) .quiz-card, ' +
        'main > section:not(.hero) .ethics-box, ' +
        'main > section:not(.hero) .ethics-list li, ' +
        'main > section:not(.hero) .table-scroll, ' +
        'main > section:not(.hero) tbody tr, ' +
        'main > section:not(.hero) .survey-box, ' +
        'main > section:not(.hero) .survey-box .field-group, ' +
        'main > section:not(.hero) .survey-stats, ' +
        'footer.closing .closing__cta, ' +
        'footer.closing .closing__links .span-4, ' +
        'footer.closing .footer__col, ' +
        'footer.closing .footer__legal'
      );

      if (!targets.length) return;
      document.documentElement.classList.add('sr-ready');

      var staggerGroups = new WeakMap();
      targets.forEach(function (el) {
        el.classList.add('sr-item');
        var parent = el.parentElement;
        if (parent) {
          var count = staggerGroups.get(parent) || 0;
          if (count > 0 && count < 6) {
            el.style.setProperty('--sr-delay', (count * 70) + 'ms');
          }
          staggerGroups.set(parent, count + 1);
        }
      });

      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: '0px 0px -36px 0px' }
      );

      targets.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          el.classList.add('is-visible');
        } else {
          io.observe(el);
        }
      });
    },

    scrollToId: function (id) {
      var el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },

    setupNavMenu: function () {
      var toggle = document.getElementById('menu-toggle');
      var nav = document.getElementById('primary-nav');
      if (!toggle || !nav) return;
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          nav.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    },

    getHeritage: function (id) {
      var list = global.HERITAGE_DATA.heritages;
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === id) return list[i];
      }
      return null;
    },

    /* ---------------- THƯ VIỆN 5 NHÓM DI SẢN ---------------- */
    renderHeritageCards: function () {
      var grid = document.getElementById('heritage-grid');
      if (!grid) return;
      var self = this;

      grid.innerHTML = global.HERITAGE_DATA.heritages
        .map(function (h) {
          return (
            '<article class="card heritage-card" data-heritage-card="' +
            h.id +
            '">' +
            '  <div class="heritage-card-media">' +
            '    <img src="' +
            h.image +
            '" alt="' +
            h.imageAlt +
            '">' +
            '  </div>' +
            '  <div class="heritage-card-body">' +
            '    <div class="heritage-card-meta">' +
            '      <span class="badge-warm">' +
            h.category +
            '</span>' +
            '      <span class="status-pill status-' +
            h.verification.status +
            '">' +
            (h.verification.status === 'verified' ? 'Đã xác minh' : 'Đang hoàn thiện') +
            '</span>' +
            '    </div>' +
            '    <h3>' +
            h.name +
            '</h3>' +
            '    <p>' +
            h.shortSummary +
            '</p>' +
            '    <div class="heritage-card-spec"><strong>Sản phẩm số ưu tiên:</strong> ' +
            h.digitalProducts.label +
            '</div>' +
            '    <div class="heritage-card-actions">' +
            '      <button type="button" class="btn-mini btn-mini-primary" data-open-dossier="' +
            h.id +
            '">Xem hồ sơ 7 trường</button>' +
            '      <button type="button" class="btn-mini" data-jump-exp="' +
            h.digitalProducts.experienceTab +
            '">Trải nghiệm số</button>' +
            '      <button type="button" class="btn-mini" data-jump-qr="' +
            h.id +
            '">Mã QR</button>' +
            '    </div>' +
            '  </div>' +
            '</article>'
          );
        })
        .join('');

      grid.querySelectorAll('[data-open-dossier]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          self.openHeritageModal(this.getAttribute('data-open-dossier'));
        });
      });
      grid.querySelectorAll('[data-jump-exp]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var tab = this.getAttribute('data-jump-exp');
          self.scrollToId('trai-nghiem');
          if (global.HeritageExperiences) global.HeritageExperiences.setTab(tab);
        });
      });
      grid.querySelectorAll('[data-jump-qr]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          self.focusQRForHeritage(this.getAttribute('data-jump-qr'));
        });
      });
    },

    /* ---------------- MODAL HỒ SƠ 7 TRƯỜNG ---------------- */
    setupModal: function () {
      var self = this;
      var modal = document.getElementById('heritage-modal');
      var closeBtn = document.getElementById('modal-close-btn');
      if (!modal) return;

      if (closeBtn) {
        closeBtn.addEventListener('click', function () {
          self.closeHeritageModal();
        });
      }
      modal.addEventListener('click', function (e) {
        if (e.target === modal) self.closeHeritageModal();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !modal.hidden) self.closeHeritageModal();
      });
    },

    openHeritageModal: function (heritageId) {
      var h = this.getHeritage(heritageId);
      var modal = document.getElementById('heritage-modal');
      var content = document.getElementById('modal-dossier-body');
      var titleEl = document.getElementById('modal-title');
      if (!h || !modal || !content) return;

      this.stopAudioGuide();
      this.lastFocusedEl = document.activeElement;
      if (titleEl) titleEl.textContent = h.name;

      var valuesHtml = h.values.map(function (v) { return '<li>' + v + '</li>'; }).join('');
      var digitalHtml = h.digitalProducts.items.map(function (d) { return '<li>' + d + '</li>'; }).join('');
      var sourcesHtml = h.sources
        .map(function (s) {
          return '<li><a href="' + s.url + '" target="_blank" rel="noopener noreferrer">' + s.title + '</a></li>';
        })
        .join('');

      content.innerHTML =
        '<div class="audio-guide-bar">' +
        '  <button type="button" class="btn-mini btn-mini-primary" id="modal-audio-btn">Nghe thuyết minh (Audio Guide)</button>' +
        '  <span class="source-note-small" id="modal-audio-status" style="margin:0">Nhấn phát để nghe giới thiệu di sản bằng giọng đọc tiếng Việt</span>' +
        '</div>' +
        '<div class="dossier-fields">' +
        '  <div class="dossier-block">' +
        '    <h4>1. Nhận diện di sản</h4>' +
        '    <p><strong>Loại hình:</strong> ' + h.category + '<br><strong>Ghi danh:</strong> ' + h.recognition + '</p>' +
        '  </div>' +
        '  <div class="dossier-block">' +
        '    <h4>2. Không gian &amp; Địa điểm thực hành</h4>' +
        '    <p><strong>Địa bàn:</strong> ' + h.space.location + '<br><strong>Bối cảnh:</strong> ' + h.space.context + '<br><strong>Tọa độ tham chiếu công khai:</strong> ' + h.space.coordinatesText + '</p>' +
        '  </div>' +
        '  <div class="dossier-block">' +
        '    <h4>3. Giá trị văn hóa – lịch sử – giáo dục</h4>' +
        '    <ul>' + valuesHtml + '</ul>' +
        '  </div>' +
        '  <div class="dossier-block">' +
        '    <h4>4. Chủ thể thực hành &amp; trao truyền</h4>' +
        '    <p>' + h.practitioners + '</p>' +
        '  </div>' +
        '  <div class="dossier-block">' +
        '    <h4>5. Bộ sản phẩm số ưu tiên</h4>' +
        '    <ul>' + digitalHtml + '</ul>' +
        '  </div>' +
        '  <div class="dossier-block">' +
        '    <h4>6. Liên kết nguồn tham khảo chính thống</h4>' +
        '    <ul>' + sourcesHtml + '</ul>' +
        '  </div>' +
        '  <div class="dossier-block">' +
        '    <h4>7. Trạng thái kiểm chứng dữ liệu</h4>' +
        '    <p><span class="status-pill status-' + h.verification.status + '">' + h.verification.statusText + '</span></p>' +
        '    <p style="margin-top:8px">' + h.verification.note + '</p>' +
        '  </div>' +
        '  <div class="map-popup-actions">' +
        '    <button type="button" class="btn btn-primary" id="modal-go-map">Định vị trên Bản đồ số</button>' +
        '    <button type="button" class="btn btn-outline" id="modal-go-exp">Mở trải nghiệm đặc thù</button>' +
        '    <button type="button" class="btn btn-outline" id="modal-go-qr">Tạo mã QR di sản</button>' +
        '    <button type="button" class="btn btn-outline" id="modal-copy-cite">Sao chép trích dẫn</button>' +
        '  </div>' +
        '</div>';

      modal.hidden = false;
      var closeBtn = document.getElementById('modal-close-btn');
      if (closeBtn) closeBtn.focus();

      var self = this;
      document.getElementById('modal-audio-btn').addEventListener('click', function () {
        self.toggleAudioGuide(h);
      });
      document.getElementById('modal-copy-cite').addEventListener('click', function () {
        self.copyHeritageCitation(h);
      });
      document.getElementById('modal-go-map').addEventListener('click', function () {
        self.closeHeritageModal();
        self.scrollToId('ban-do-so');
        if (global.HeritageMap) global.HeritageMap.focusHeritage(h.id);
      });
      document.getElementById('modal-go-exp').addEventListener('click', function () {
        self.closeHeritageModal();
        self.scrollToId('trai-nghiem');
        if (global.HeritageExperiences) global.HeritageExperiences.setTab(h.digitalProducts.experienceTab);
      });
      document.getElementById('modal-go-qr').addEventListener('click', function () {
        self.closeHeritageModal();
        self.focusQRForHeritage(h.id);
      });
    },

    closeHeritageModal: function () {
      this.stopAudioGuide();
      var modal = document.getElementById('heritage-modal');
      if (modal) modal.hidden = true;
      if (this.lastFocusedEl && typeof this.lastFocusedEl.focus === 'function') {
        this.lastFocusedEl.focus();
      }
    },

    /* ---------------- AUDIO GUIDE, TRÍCH DẪN & TOAST ---------------- */
    showToast: function (msg) {
      var box = document.getElementById('toast-box');
      var text = document.getElementById('toast-message');
      if (!box || !text) return;
      text.textContent = msg;
      box.hidden = false;
      if (this.toastTimer) clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(function () {
        box.hidden = true;
      }, 3400);
    },

    toggleAudioGuide: function (h) {
      if (this.isSpeaking) {
        this.stopAudioGuide();
        return;
      }
      if (!('speechSynthesis' in global)) {
        this.showToast('Trình duyệt hiện tại không hỗ trợ đọc thuyết minh tự động.');
        return;
      }
      var self = this;
      global.speechSynthesis.cancel();
      var textToRead = h.name + '. ' + h.recognition + '. Địa bàn: ' + h.space.location + '. ' + h.shortSummary + ' Chủ thể thực hành: ' + h.practitioners;
      var utterance = new global.SpeechSynthesisUtterance(textToRead);
      utterance.lang = 'vi-VN';
      utterance.rate = 0.95;

      var btn = document.getElementById('modal-audio-btn');
      var status = document.getElementById('modal-audio-status');

      utterance.onstart = function () {
        self.isSpeaking = true;
        if (btn) btn.textContent = 'Dừng thuyết minh';
        if (status) status.textContent = 'Đang phát thuyết minh di sản...';
      };
      utterance.onend = function () {
        self.stopAudioGuide();
      };
      utterance.onerror = function () {
        self.stopAudioGuide();
        self.showToast('Thiết bị chưa cài đặt giọng đọc tiếng Việt hoặc bị chặn phát âm thanh.');
      };

      global.speechSynthesis.speak(utterance);
    },

    stopAudioGuide: function () {
      if ('speechSynthesis' in global) {
        global.speechSynthesis.cancel();
      }
      this.isSpeaking = false;
      var btn = document.getElementById('modal-audio-btn');
      var status = document.getElementById('modal-audio-status');
      if (btn) btn.textContent = 'Nghe thuyết minh (Audio Guide)';
      if (status) status.textContent = 'Nhấn phát để nghe giới thiệu di sản bằng giọng đọc tiếng Việt';
    },

    copyHeritageCitation: function (h) {
      var sourceTitles = h.sources.map(function (s) { return s.title + ' (' + s.url + ')'; }).join('; ');
      var text = 'DI SẢN: ' + h.name + '\n- Ghi danh: ' + h.recognition + '\n- Địa bàn: ' + h.space.location + '\n- Chủ thể: ' + h.practitioners + '\n- Nguồn tham khảo: ' + sourceTitles;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        var self = this;
        navigator.clipboard.writeText(text).then(function () {
          self.showToast('Đã sao chép thông tin trích dẫn di sản!');
        }, function () {
          self.fallbackCopyText(text);
        });
      } else {
        this.fallbackCopyText(text);
      }
    },

    fallbackCopyText: function (text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        this.showToast('Đã sao chép thông tin trích dẫn di sản!');
      } catch (e) {
        this.showToast('Không thể sao chép tự động trên trình duyệt này.');
      }
      document.body.removeChild(ta);
    },

    /* ---------------- THÊM ĐIỂM DI SẢN & XUẤT CSV GOOGLE MY MAPS ---------------- */
    setupAddPointModal: function () {
      var self = this;
      var openBtn = document.getElementById('btn-add-point');
      var modal = document.getElementById('add-point-modal');
      var closeBtn = document.getElementById('add-point-close-btn');
      var cancelBtn = document.getElementById('add-point-cancel-btn');
      var form = document.getElementById('add-point-form');

      if (!modal) return;
      if (openBtn) openBtn.addEventListener('click', function () { self.openAddPointModal(); });
      if (closeBtn) closeBtn.addEventListener('click', function () { self.closeAddPointModal(); });
      if (cancelBtn) cancelBtn.addEventListener('click', function () { self.closeAddPointModal(); });
      modal.addEventListener('click', function (e) {
        if (e.target === modal) self.closeAddPointModal();
      });

      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var newPt = {
            id: 'pt-custom-' + Date.now(),
            heritageId: document.getElementById('ap-heritage').value,
            name: document.getElementById('ap-name').value.trim(),
            locality: document.getElementById('ap-locality').value.trim(),
            lat: parseFloat(document.getElementById('ap-lat').value),
            lng: parseFloat(document.getElementById('ap-lng').value),
            summary: document.getElementById('ap-summary').value.trim()
          };
          if (global.HeritageMap) {
            global.HeritageMap.addCustomPoint(newPt);
          }
          self.populateQROptions();
          self.closeAddPointModal();
          self.showToast('Đã thêm "' + newPt.name + '" lên bản đồ số!');
        });
      }
    },

    openAddPointModal: function (lat, lng) {
      var modal = document.getElementById('add-point-modal');
      var form = document.getElementById('add-point-form');
      if (!modal || !form) return;
      form.reset();
      if (lat !== undefined && lng !== undefined) {
        document.getElementById('ap-lat').value = lat;
        document.getElementById('ap-lng').value = lng;
      }
      modal.hidden = false;
      var nameInput = document.getElementById('ap-name');
      if (nameInput) nameInput.focus();
    },

    closeAddPointModal: function () {
      var modal = document.getElementById('add-point-modal');
      if (modal) modal.hidden = true;
    },

    setupMyMapsModal: function () {
      var self = this;
      var openBtn = document.getElementById('btn-data-mymaps');
      var modal = document.getElementById('data-mymaps-modal');
      var closeBtn = document.getElementById('data-mymaps-close-btn');
      var exportBtn = document.getElementById('btn-export-mymaps-csv');
      var resetBtn = document.getElementById('btn-reset-custom-points');

      if (!modal) return;
      if (openBtn) openBtn.addEventListener('click', function () { self.openMyMapsModal(); });
      if (closeBtn) closeBtn.addEventListener('click', function () { modal.hidden = true; });
      modal.addEventListener('click', function (e) {
        if (e.target === modal) modal.hidden = true;
      });
      if (exportBtn) exportBtn.addEventListener('click', function () { self.exportMapPointsCSV(); });
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          if (global.HeritageMap) global.HeritageMap.resetCustomPoints();
          self.populateQROptions();
          self.openMyMapsModal();
          self.showToast('Đã khôi phục danh sách 10 điểm di sản gốc.');
        });
      }
    },

    openMyMapsModal: function () {
      var modal = document.getElementById('data-mymaps-modal');
      var tbody = document.getElementById('mymaps-preview-tbody');
      if (!modal || !tbody) return;
      var points = global.HeritageMap ? global.HeritageMap.getAllPoints() : global.HERITAGE_DATA.mapPoints;
      var self = this;

      tbody.innerHTML = points
        .map(function (pt, idx) {
          var h = self.getHeritage(pt.heritageId);
          return (
            '<tr>' +
            '<td>' + (idx + 1) + '</td>' +
            '<td><strong>' + pt.name + '</strong></td>' +
            '<td>' + (h ? h.shortName : pt.heritageId) + '</td>' +
            '<td>' + pt.locality + '</td>' +
            '<td><code>' + pt.lat + ', ' + pt.lng + '</code></td>' +
            '</tr>'
          );
        })
        .join('');
      modal.hidden = false;
    },

    exportMapPointsCSV: function () {
      var points = global.HeritageMap ? global.HeritageMap.getAllPoints() : global.HERITAGE_DATA.mapPoints;
      var base = this.getDefaultBaseUrl().split('?')[0].split('#')[0];
      var esc = function (val) {
        return '"' + String(val || '').replace(/"/g, '""') + '"';
      };
      var headers = ['STT', 'TenDiemDiSan', 'NhomDiSan', 'DiaBan', 'ViDo', 'KinhDo', 'TomTat', 'MaQR'];
      var self = this;
      var rows = points.map(function (pt, idx) {
        var h = self.getHeritage(pt.heritageId);
        var qrLink = base + '?di-san=' + pt.heritageId + '&diem=' + pt.id;
        return [
          idx + 1,
          esc(pt.name),
          esc(h ? h.name : pt.heritageId),
          esc(pt.locality),
          pt.lat,
          pt.lng,
          esc(pt.summary),
          esc(qrLink)
        ].join(',');
      });
      var csv = '\uFEFF' + [headers.join(',')].concat(rows).join('\n');
      var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'Du_Lieu_Ban_Do_So_Di_San_Gia_Lai_Dong.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      this.showToast('Đã tải xuống tệp CSV chuẩn cho Google My Maps!');
    },

    /* ---------------- TRUNG TÂM MÃ QR DI SẢN ---------------- */
    getDefaultBaseUrl: function () {
      if (global.location.protocol === 'http:' || global.location.protocol === 'https:') {
        return global.location.origin + global.location.pathname;
      }
      return 'https://disan-gialaidong.edu.vn/';
    },

    setupQRHub: function () {
      var self = this;
      var targetSelect = document.getElementById('qr-target-select');
      var baseInput = document.getElementById('qr-base-url');
      var downloadBtn = document.getElementById('qr-download-btn');
      var printBtn = document.getElementById('qr-print-btn');

      if (!targetSelect || !baseInput) return;

      this.populateQROptions();
      baseInput.value = this.getDefaultBaseUrl();

      targetSelect.addEventListener('change', function () { self.renderQRPreview(); });
      baseInput.addEventListener('input', function () { self.renderQRPreview(); });

      if (downloadBtn) {
        downloadBtn.addEventListener('click', function () {
          var meta = self.getSelectedQRTarget();
          if (global.HeritageQR) {
            global.HeritageQR.downloadPNG(meta.url, meta.title, meta.subtitle, meta.filename);
          }
        });
      }

      if (printBtn) {
        printBtn.addEventListener('click', function () {
          self.preparePrintSheet();
          global.print();
        });
      }

      this.renderQRPreview();
    },

    populateQROptions: function () {
      var targetSelect = document.getElementById('qr-target-select');
      if (!targetSelect) return;
      var prev = targetSelect.value;
      var allPts = global.HeritageMap ? global.HeritageMap.getAllPoints() : global.HERITAGE_DATA.mapPoints;
      var optionsHtml = '<optgroup label="5 Nhóm di sản (Mở hồ sơ 7 trường)">';
      global.HERITAGE_DATA.heritages.forEach(function (h) {
        optionsHtml += '<option value="heritage:' + h.id + '">' + h.name + '</option>';
      });
      optionsHtml += '</optgroup><optgroup label="' + allPts.length + ' Điểm ghim trên Bản đồ số">';
      allPts.forEach(function (pt) {
        optionsHtml += '<option value="point:' + pt.id + '">' + pt.name + ' (' + pt.locality + ')</option>';
      });
      optionsHtml += '</optgroup>';
      targetSelect.innerHTML = optionsHtml;
      if (prev) targetSelect.value = prev;
    },

    getSelectedQRTarget: function () {
      var targetSelect = document.getElementById('qr-target-select');
      var baseInput = document.getElementById('qr-base-url');
      var raw = targetSelect ? targetSelect.value : 'heritage:non-ngua-phu-gia';
      var base = (baseInput && baseInput.value.trim()) || this.getDefaultBaseUrl();
      base = base.split('?')[0].split('#')[0];

      var parts = raw.split(':');
      var kind = parts[0];
      var id = parts[1];

      if (kind === 'point') {
        var pts = global.HeritageMap ? global.HeritageMap.getAllPoints() : global.HERITAGE_DATA.mapPoints;
        for (var i = 0; i < pts.length; i++) {
          if (pts[i].id === id) {
            return {
              title: pts[i].name,
              subtitle: pts[i].locality + ' — Bản đồ số Gia Lai Đông',
              url: base + '?di-san=' + pts[i].heritageId + '&diem=' + pts[i].id,
              filename: 'qr-' + pts[i].id + '.png'
            };
          }
        }
      }

      var h = this.getHeritage(id) || global.HERITAGE_DATA.heritages[0];
      return {
        title: h.name,
        subtitle: h.recognition,
        url: base + '?di-san=' + h.id,
        filename: 'qr-' + h.id + '.png'
      };
    },

    renderQRPreview: function () {
      var canvas = document.getElementById('qr-canvas');
      var titleEl = document.getElementById('qr-preview-title');
      var urlEl = document.getElementById('qr-preview-url');
      if (!canvas || !global.HeritageQR) return;

      var meta = this.getSelectedQRTarget();
      global.HeritageQR.renderToCanvas(canvas, meta.url, { size: 220, quiet: 3 });
      if (titleEl) titleEl.textContent = meta.title;
      if (urlEl) urlEl.textContent = meta.url;
    },

    focusQRForHeritage: function (heritageId) {
      var targetSelect = document.getElementById('qr-target-select');
      if (targetSelect) {
        targetSelect.value = 'heritage:' + heritageId;
        this.renderQRPreview();
      }
      this.scrollToId('ma-qr');
    },

    preparePrintSheet: function () {
      var sheet = document.getElementById('print-sheet');
      var baseInput = document.getElementById('qr-base-url');
      if (!sheet || !global.HeritageQR) return;

      var base = ((baseInput && baseInput.value.trim()) || this.getDefaultBaseUrl()).split('?')[0].split('#')[0];
      sheet.innerHTML = '';

      global.HERITAGE_DATA.heritages.forEach(function (h) {
        var url = base + '?di-san=' + h.id;
        var card = document.createElement('div');
        card.className = 'print-qr-card';
        var c = document.createElement('canvas');
        global.HeritageQR.renderToCanvas(c, url, { size: 170, quiet: 2 });
        var img = document.createElement('img');
        img.src = c.toDataURL('image/png');
        img.alt = 'Mã QR ' + h.name;
        img.style.margin = '0 auto';

        var title = document.createElement('h4');
        title.textContent = h.name;
        var sub = document.createElement('p');
        sub.textContent = h.recognition + ' • Quét để mở hồ sơ & bản đồ số';
        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(sub);
        sheet.appendChild(card);
      });
    },

    handleDeepLink: function () {
      var params = new URLSearchParams(global.location.search);
      var heritageId = params.get('di-san');
      var pointId = params.get('diem');

      if (pointId && global.HeritageMap) {
        global.HeritageMap.selectPoint(pointId);
      }
      if (heritageId && this.getHeritage(heritageId)) {
        var self = this;
        setTimeout(function () {
          self.openHeritageModal(heritageId);
        }, 180);
      }
    },

    /* ---------------- TUYẾN DU LỊCH & TRẮC NGHIỆM ---------------- */
    renderRoutes: function () {
      var el = document.getElementById('tourism-routes');
      if (!el) return;
      var self = this;

      el.innerHTML = global.HERITAGE_DATA.tourismRoutes
        .map(function (r) {
          return (
            '<article class="route-card">' +
            '  <div class="route-meta">' + r.duration + ' • ' + r.pointIds.length + ' điểm dừng</div>' +
            '  <h4>' + r.name + '</h4>' +
            '  <p>' + r.description + '</p>' +
            '  <button type="button" class="btn-mini btn-mini-primary" data-show-route="' + r.id + '">Xem tuyến trên Bản đồ số</button>' +
            '</article>'
          );
        })
        .join('');

      el.querySelectorAll('[data-show-route]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var rid = this.getAttribute('data-show-route');
          self.scrollToId('ban-do-so');
          if (global.HeritageMap) global.HeritageMap.showRoute(rid);
        });
      });
    },

    renderQuiz: function () {
      var box = document.getElementById('quiz-box');
      if (!box) return;
      var self = this;
      var questions = global.HERITAGE_DATA.quizQuestions;

      if (this.quizIdx >= questions.length) {
        box.innerHTML =
          '<h3>Hoàn thành bài trắc nghiệm giáo dục di sản!</h3>' +
          '<p>Điểm số của bạn: <strong>' + this.quizScore + ' / ' + questions.length + '</strong> câu trả lời đúng.</p>' +
          '<p>Bạn có thể mở lại từng hồ sơ di sản hoặc khám phá bản đồ số để tìm hiểu thêm tư liệu nguồn.</p>' +
          '<button type="button" class="btn btn-primary" id="quiz-restart">Làm lại bộ câu hỏi</button>';
        document.getElementById('quiz-restart').addEventListener('click', function () {
          self.quizIdx = 0;
          self.quizScore = 0;
          self.quizAnswered = false;
          self.quizSelectedOption = -1;
          self.renderQuiz();
        });
        return;
      }

      var q = questions[this.quizIdx];
      var optsHtml = q.options
        .map(function (opt, idx) {
          var cls = 'quiz-option';
          if (self.quizAnswered) {
            if (idx === q.correct) cls += ' is-correct';
            else if (idx === self.quizSelectedOption) cls += ' is-wrong';
          }
          return (
            '<button type="button" class="' + cls + '" data-quiz-opt="' + idx + '"' +
            (self.quizAnswered ? ' disabled' : '') +
            '>' +
            String.fromCharCode(65 + idx) + '. ' + opt +
            '</button>'
          );
        })
        .join('');

      var feedbackHtml = this.quizAnswered
        ? '<div class="quiz-feedback"><strong>' +
          (this.quizSelectedOption === q.correct ? 'Chính xác! ' : 'Chưa đúng. ') +
          '</strong>' + q.explanation + '</div>' +
          '<button type="button" class="btn btn-primary" id="quiz-next">' +
          (this.quizIdx === questions.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo') +
          '</button>'
        : '';

      box.innerHTML =
        '<div class="craft-step-meta">' +
        '  <span class="badge-warm">Câu ' + (this.quizIdx + 1) + ' / ' + questions.length + '</span>' +
        '  <span class="badge-outline">Điểm hiện tại: ' + this.quizScore + '</span>' +
        '</div>' +
        '<h3>' + q.question + '</h3>' +
        '<div class="quiz-options">' + optsHtml + '</div>' +
        feedbackHtml;

      box.querySelectorAll('[data-quiz-opt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (self.quizAnswered) return;
          var chosen = parseInt(this.getAttribute('data-quiz-opt'), 10);
          self.quizAnswered = true;
          self.quizSelectedOption = chosen;
          if (chosen === q.correct) self.quizScore++;
          self.renderQuiz();
        });
      });

      var nextBtn = document.getElementById('quiz-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          self.quizIdx++;
          self.quizAnswered = false;
          self.quizSelectedOption = -1;
          self.renderQuiz();
        });
      }
    },

    /* ---------------- BẢNG DỮ LIỆU & PHIẾU KHẢO SÁT ---------------- */
    renderTransparencyTable: function () {
      var tbody = document.getElementById('transparency-tbody');
      if (!tbody) return;

      tbody.innerHTML = global.HERITAGE_DATA.heritages
        .map(function (h) {
          var linksHtml = h.sources
            .map(function (s) {
              return '<div><a href="' + s.url + '" target="_blank" rel="noopener noreferrer">' + s.title + '</a></div>';
            })
            .join('');
          return (
            '<tr>' +
            '<td><strong>' + h.name + '</strong><br><small>' + h.recognition + '</small></td>' +
            '<td>' + h.space.location + '</td>' +
            '<td>' + h.digitalProducts.label + '</td>' +
            '<td>' + linksHtml + '</td>' +
            '<td><span class="status-pill status-' + h.verification.status + '">' + h.verification.statusText + '</span></td>' +
            '</tr>'
          );
        })
        .join('');
    },

    loadSurveyEntries: function () {
      try {
        var raw = global.localStorage.getItem(SURVEY_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    },

    saveSurveyEntries: function (entries) {
      try {
        global.localStorage.setItem(SURVEY_KEY, JSON.stringify(entries));
      } catch (e) {}
    },

    setupSurvey: function () {
      var self = this;
      var form = document.getElementById('survey-form');
      var exportBtn = document.getElementById('survey-export-btn');
      var clearBtn = document.getElementById('survey-clear-btn');

      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var entry = {
            timestamp: new Date().toISOString(),
            role: document.getElementById('sv-role').value,
            accuracy: parseInt(document.getElementById('sv-accuracy').value, 10),
            access: parseInt(document.getElementById('sv-access').value, 10),
            usability: parseInt(document.getElementById('sv-usability').value, 10),
            completeness: parseInt(document.getElementById('sv-completeness').value, 10),
            learning: parseInt(document.getElementById('sv-learning').value, 10),
            comment: (document.getElementById('sv-comment').value || '').trim()
          };
          var list = self.loadSurveyEntries();
          list.push(entry);
          self.saveSurveyEntries(list);
          form.reset();
          var msg = document.getElementById('survey-feedback-msg');
          if (msg) {
            msg.textContent = 'Đã ghi nhận phiếu đánh giá trên trình duyệt này (tổng ' + list.length + ' lượt thử nghiệm).';
            msg.hidden = false;
          }
          self.renderSurveyStats();
        });
      }

      if (exportBtn) {
        exportBtn.addEventListener('click', function () {
          var list = self.loadSurveyEntries();
          if (!list.length) return;
          var header = 'ThoiGian,DoiTuong,DoChinhXac,TruyCap,DeSuDung,DayDuThongTin,HoTroHocTap,YKenCongDong\n';
          var rows = list
            .map(function (it) {
              var safeComment = '"' + String(it.comment || '').replace(/"/g, '""') + '"';
              return [
                it.timestamp,
                it.role,
                it.accuracy,
                it.access,
                it.usability,
                it.completeness,
                it.learning,
                safeComment
              ].join(',');
            })
            .join('\n');
          var blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'phieu-khao-sat-di-san-gia-lai-dong.csv';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      }

      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          self.saveSurveyEntries([]);
          var msg = document.getElementById('survey-feedback-msg');
          if (msg) msg.hidden = true;
          self.renderSurveyStats();
        });
      }

      this.renderSurveyStats();
    },

    renderSurveyStats: function () {
      var statsEl = document.getElementById('survey-stats-box');
      var exportBtn = document.getElementById('survey-export-btn');
      if (!statsEl) return;

      var list = this.loadSurveyEntries();
      if (exportBtn) exportBtn.disabled = list.length === 0;

      if (list.length === 0) {
        statsEl.innerHTML =
          '<p class="source-note-small"><strong>Thống kê thực tế trên thiết bị:</strong> Hiện có <strong>0</strong> lượt đánh giá được lưu. Hệ thống không tạo sẵn số liệu giả định.</p>';
        return;
      }

      var sumAcc = 0, sumUse = 0, sumEdu = 0;
      list.forEach(function (it) {
        sumAcc += it.accuracy;
        sumUse += it.usability;
        sumEdu += it.learning;
      });
      var n = list.length;
      statsEl.innerHTML =
        '<p class="source-note-small"><strong>Tổng hợp trung thực từ các lượt đánh giá trên thiết bị này:</strong></p>' +
        '<div class="stats-row">' +
        '  <div class="stat-tile"><strong>' + n + '</strong><span>Phiếu đã ghi nhận</span></div>' +
        '  <div class="stat-tile"><strong>' + (sumAcc / n).toFixed(1) + '/5</strong><span>Độ chính xác TB</span></div>' +
        '  <div class="stat-tile"><strong>' + ((sumUse + sumEdu) / (2 * n)).toFixed(1) + '/5</strong><span>Dễ dùng &amp; Học tập TB</span></div>' +
        '</div>';
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    HeritageApp.init();
  });

  global.HeritageApp = HeritageApp;
})(window);
