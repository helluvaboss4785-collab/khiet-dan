/**
 * HeritageApp — Điều phối giao diện chính, Thư viện 5 di sản, Modal Hồ sơ 7 trường,
 * Trung tâm Mã QR, Trắc nghiệm Giáo dục, Tuyến Du lịch và Phiếu Khảo sát 6 tiêu chí.
 */
(function (global) {
  'use strict';

  var SURVEY_KEY = 'gialaidong_heritage_survey_v1';
  var COMMUNITY_PROMPT_KEY = 'gialaidong_community_prompts_v1';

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
          onOpenDetail: function (id, pointId) { self.openHeritageModal(id, pointId); },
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

    getPointForModal: function (heritageId, pointId) {
      var pts = global.HeritageMap ? global.HeritageMap.getAllPoints() : global.HERITAGE_DATA.mapPoints;
      if (pointId) {
        for (var i = 0; i < pts.length; i++) {
          if (pts[i].id === pointId) return pts[i];
        }
      }
      for (var j = 0; j < pts.length; j++) {
        if (pts[j].heritageId === heritageId) return pts[j];
      }
      return null;
    },

    openHeritageModal: function (heritageId, pointId) {
      var h = this.getHeritage(heritageId);
      var modal = document.getElementById('heritage-modal');
      var content = document.getElementById('modal-dossier-body');
      var titleEl = document.getElementById('modal-title');
      if (!h || !modal || !content) return;

      var pt = this.getPointForModal(heritageId, pointId);
      this.stopAudioGuide();
      this.lastFocusedEl = document.activeElement;
      if (titleEl) titleEl.textContent = pt ? pt.name : h.name;

      var labelEl = modal.querySelector('.modal-head .t-label');
      if (labelEl) labelEl.textContent = h.category + ' • ' + h.recognition;

      var valuesHtml = h.values.map(function (v) { return '<li>' + v + '</li>'; }).join('');
      var digitalHtml = h.digitalProducts.items.map(function (d) { return '<li>' + d + '</li>'; }).join('');
      var sourcesHtml = h.sources
        .map(function (s) {
          return '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer">' + s.title + '</a>';
        })
        .join(' • ');

      var latText = pt ? pt.lat.toFixed(4) : '13.9000';
      var lngText = pt ? pt.lng.toFixed(4) : '109.1200';
      var coordsFull = pt ? ('Vĩ độ ' + pt.lat + ' • Kinh độ ' + pt.lng) : h.space.coordinatesText;
      var addressText = pt ? (pt.name + ', ' + pt.locality) : h.space.location;
      var introText = pt ? (pt.summary + ' ' + h.shortSummary) : h.shortSummary;
      var base = this.getDefaultBaseUrl().split('?')[0].split('#')[0];
      var qrUrl = pt ? (base + '?di-san=' + h.id + '&diem=' + pt.id) : (base + '?di-san=' + h.id);
      var mapsDirUrl = pt
        ? ('https://www.google.com/maps/dir/?api=1&destination=' + pt.lat + ',' + pt.lng)
        : ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(h.space.location));

      var baiChoiVideos = (h.id === 'bai-choi' && global.HERITAGE_DATA.baiChoiVideos)
        ? global.HERITAGE_DATA.baiChoiVideos
        : [];
      var activeVidIdx = 0;
      if (pt && pt.videoId && baiChoiVideos.length) {
        for (var vi = 0; vi < baiChoiVideos.length; vi++) {
          if (baiChoiVideos[vi].youtubeId === pt.videoId) { activeVidIdx = vi; break; }
        }
      }
      var activeVid = baiChoiVideos[activeVidIdx] || null;
      var dossierVideoHtml = '';
      if (activeVid) {
        var vidPills = baiChoiVideos.map(function (v, idx) {
          return '<button type="button" class="video-pill' + (idx === activeVidIdx ? ' is-active' : '') + '" data-dossier-vid="' + idx + '">' + (idx + 1) + '. ' + v.location + '</button>';
        }).join('');
        dossierVideoHtml =
          '    <div class="dossier-video-box">' +
          '      <div class="dossier-video-head">' +
          '        <strong>Video tư liệu Bài chòi thực tế</strong>' +
          '        <a id="dossier-vid-ext" href="' + activeVid.url + '" target="_blank" rel="noopener noreferrer">Mở trên YouTube ↗</a>' +
          '      </div>' +
          '      <div class="video-pill-row">' + vidPills + '</div>' +
          '      <div class="video-embed-frame">' +
          '        <iframe id="dossier-vid-iframe" src="https://www.youtube.com/embed/' + activeVid.youtubeId + '?rel=0" title="' + activeVid.title + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>' +
          '      </div>' +
          '      <p class="video-caption" id="dossier-vid-caption">' + activeVid.title + ' — ' + activeVid.location + '</p>' +
          '    </div>';
      }

      content.innerHTML =
        '<div class="dossier-scroll-body">' +
        '  <div class="dossier-hero">' +
        '    <img src="' + (pt && pt.image ? pt.image : h.image) + '" alt="' + (pt && pt.imageAlt ? pt.imageAlt : h.imageAlt) + '">' +
        '    <div class="dossier-hero-badges">' +
        '      <span class="dossier-hero-pill">' + h.verification.statusText + '</span>' +
        '      <span class="dossier-hero-pill dossier-hero-coord">' + latText + ', ' + lngText + '</span>' +
        '    </div>' +
        '  </div>' +

        '  <div class="dossier-card">' +
        '    <div class="dossier-card-head">' +
        '      <span class="dossier-num">1</span>' +
        '      <h4>GIỚI THIỆU &amp; GIÁ TRỊ TIÊU BIỂU</h4>' +
        '    </div>' +
        '    <p class="dossier-lead">' + introText + '</p>' +
        '    <ul class="dossier-ul">' + valuesHtml + '</ul>' +
        '  </div>' +

        '  <div class="dossier-card">' +
        '    <div class="dossier-card-head">' +
        '      <span class="dossier-num">2</span>' +
        '      <h4>KHÔNG GIAN THỰC HÀNH &amp; XÁC MINH</h4>' +
        '    </div>' +
        '    <div class="dossier-meta-list">' +
        '      <div class="dossier-meta-row"><span class="dossier-ico" aria-hidden="true">📍</span><div><strong>Địa chỉ cụ thể:</strong> ' + addressText + '</div></div>' +
        '      <div class="dossier-meta-row"><span class="dossier-ico" aria-hidden="true">🧭</span><div><strong>Tọa độ địa lý:</strong> <span class="mono-text">' + coordsFull + '</span></div></div>' +
        '      <div class="dossier-meta-row"><span class="dossier-ico" aria-hidden="true">📖</span><div><strong>Nguồn xác minh:</strong> ' + sourcesHtml + '<div class="source-note-small">' + h.verification.note + '</div></div></div>' +
        '    </div>' +
        '  </div>' +

        '  <div class="dossier-card">' +
        '    <div class="dossier-card-head">' +
        '      <span class="dossier-num">3</span>' +
        '      <h4>NGHỆ NHÂN &amp; CỘNG ĐỒNG CHỦ THỂ</h4>' +
        '    </div>' +
        '    <div class="dossier-artisan-box">' +
        '      <span class="dossier-artisan-ico" aria-hidden="true">👥</span>' +
        '      <div>' +
        '        <p class="dossier-artisan-text">' + h.practitioners + '</p>' +
        '        <p class="dossier-consent-note">* Thông tin không gian thực hành được công bố với sự đồng thuận của chủ thể di sản.</p>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +

        '  <div class="dossier-card">' +
        '    <div class="dossier-card-head">' +
        '      <span class="dossier-num">4</span>' +
        '      <h4>TƯ LIỆU SỐ &amp; THUYẾT MINH ÂM THANH</h4>' +
        '    </div>' +
        '    <div class="audio-guide-card">' +
        '      <button type="button" class="audio-play-circle" id="modal-audio-btn" aria-label="Phát thuyết minh di sản">' +
        '        <span id="modal-audio-icon">▶</span>' +
        '      </button>' +
        '      <div class="audio-guide-info">' +
        '        <strong>Audio Guide: Nghe kể chuyện di sản</strong>' +
        '        <span id="modal-audio-status">Nhấn phát để nghe thuyết minh tự động</span>' +
        '      </div>' +
        '      <span class="audio-tts-tag">TTS / Podcast</span>' +
        '    </div>' +
        '    <div class="dossier-media-grid">' +
        '      <button type="button" class="dossier-action-tile" id="modal-go-exp">' +
        '        <span class="tile-ico tile-ico--video" aria-hidden="true">▶</span>' +
        '        <span><strong>Trải nghiệm &amp; Tư liệu số</strong><small>Mở mô-đun tương tác</small></span>' +
        '      </button>' +
        '      <button type="button" class="dossier-action-tile" id="modal-copy-cite">' +
        '        <span class="tile-ico tile-ico--copy" aria-hidden="true">⧉</span>' +
        '        <span><strong>Sao chép trích dẫn</strong><small>Dùng cho báo cáo KHKT</small></span>' +
        '      </button>' +
        '    </div>' +
        dossierVideoHtml +
        '  </div>' +

        '  <div class="dossier-card">' +
        '    <div class="dossier-card-head">' +
        '      <span class="dossier-num">5</span>' +
        '      <h4>TRẢI NGHIỆM VĂN HÓA &amp; MÃ QR ĐIỂM DI SẢN</h4>' +
        '    </div>' +
        '    <div class="dossier-exp-box">' +
        '      <strong>' + h.digitalProducts.label + '</strong>' +
        '      <ul class="dossier-ul">' + digitalHtml + '</ul>' +
        '    </div>' +
        '    <div class="dossier-qr-box">' +
        '      <div class="dossier-qr-frame"><canvas id="modal-point-qr" width="96" height="96" aria-label="Mã QR điểm di sản"></canvas></div>' +
        '      <div class="dossier-qr-info">' +
        '        <strong>Mã QR định danh hồ sơ di sản</strong>' +
        '        <p>Quét mã tại điểm di sản hoặc trên ấn phẩm truyền thông để mở trực tiếp hồ sơ số này.</p>' +
        '        <button type="button" class="dossier-qr-dl" id="modal-download-qr">⬇ Tải ảnh mã QR này</button>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '</div>' +

        '<div class="dossier-sticky-footer">' +
        '  <a href="' + mapsDirUrl + '" target="_blank" rel="noopener noreferrer" class="btn btn--primary dossier-dir-btn">Chỉ đường Google Maps</a>' +
        '  <button type="button" class="btn btn--secondary" id="modal-go-map">Định vị bản đồ</button>' +
        '</div>';

      modal.hidden = false;
      var closeBtn = document.getElementById('modal-close-btn');
      if (closeBtn) closeBtn.focus();

      var qrCanvas = document.getElementById('modal-point-qr');
      if (qrCanvas && global.HeritageQR) {
        global.HeritageQR.renderToCanvas(qrCanvas, qrUrl, { size: 96, quiet: 2 });
      }

      var self = this;
      document.getElementById('modal-audio-btn').addEventListener('click', function () {
        self.toggleAudioGuide(h, pt);
      });
      document.getElementById('modal-copy-cite').addEventListener('click', function () {
        self.copyHeritageCitation(h);
      });
      document.getElementById('modal-download-qr').addEventListener('click', function () {
        if (global.HeritageQR) {
          var qrTitle = pt ? pt.name : h.name;
          var qrSub = pt ? pt.locality : h.recognition;
          var qrFile = 'qr-' + (pt ? pt.id : h.id) + '.png';
          global.HeritageQR.downloadPNG(qrUrl, qrTitle, qrSub, qrFile);
          self.showToast('Đã tải ảnh mã QR của "' + qrTitle + '"!');
        }
      });
      document.getElementById('modal-go-map').addEventListener('click', function () {
        self.closeHeritageModal();
        self.scrollToId('ban-do-so');
        if (global.HeritageMap) {
          if (pt) global.HeritageMap.selectPoint(pt.id);
          else global.HeritageMap.focusHeritage(h.id);
        }
      });
      document.getElementById('modal-go-exp').addEventListener('click', function () {
        self.closeHeritageModal();
        self.scrollToId('trai-nghiem');
        if (global.HeritageExperiences) global.HeritageExperiences.setTab(h.digitalProducts.experienceTab);
      });
      if (baiChoiVideos.length) {
        content.querySelectorAll('[data-dossier-vid]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var idx = parseInt(this.getAttribute('data-dossier-vid'), 10);
            var v = baiChoiVideos[idx];
            if (!v) return;
            content.querySelectorAll('[data-dossier-vid]').forEach(function (b) { b.classList.remove('is-active'); });
            this.classList.add('is-active');
            var iframe = document.getElementById('dossier-vid-iframe');
            var ext = document.getElementById('dossier-vid-ext');
            var cap = document.getElementById('dossier-vid-caption');
            if (iframe) {
              iframe.src = 'https://www.youtube.com/embed/' + v.youtubeId + '?rel=0';
              iframe.title = v.title;
            }
            if (ext) ext.href = v.url;
            if (cap) cap.textContent = v.title + ' — ' + v.location;
          });
        });
      }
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

    toggleAudioGuide: function (h, pt) {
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
      var title = pt ? pt.name : h.name;
      var loc = pt ? pt.locality : h.space.location;
      var textToRead = title + '. ' + h.recognition + '. Địa bàn: ' + loc + '. ' + h.shortSummary + ' Chủ thể thực hành: ' + h.practitioners;
      var utterance = new global.SpeechSynthesisUtterance(textToRead);
      utterance.lang = 'vi-VN';
      utterance.rate = 0.95;

      var icon = document.getElementById('modal-audio-icon');
      var status = document.getElementById('modal-audio-status');

      utterance.onstart = function () {
        self.isSpeaking = true;
        if (icon) icon.textContent = '■';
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
      var icon = document.getElementById('modal-audio-icon');
      var status = document.getElementById('modal-audio-status');
      if (icon) icon.textContent = '▶';
      if (status) status.textContent = 'Nhấn phát để nghe thuyết minh tự động';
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
      var exportGeoJsonBtn = document.getElementById('btn-export-geojson');
      var exportKmlBtn = document.getElementById('btn-export-kml');
      var resetBtn = document.getElementById('btn-reset-custom-points');

      if (!modal) return;
      if (openBtn) openBtn.addEventListener('click', function () { self.openMyMapsModal(); });
      if (closeBtn) closeBtn.addEventListener('click', function () { modal.hidden = true; });
      modal.addEventListener('click', function (e) {
        if (e.target === modal) modal.hidden = true;
      });
      if (exportBtn) exportBtn.addEventListener('click', function () { self.exportMapPointsCSV(); });
      if (exportGeoJsonBtn) exportGeoJsonBtn.addEventListener('click', function () { self.exportMapPointsGeoJSON(); });
      if (exportKmlBtn) exportKmlBtn.addEventListener('click', function () { self.exportMapPointsKML(); });
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          if (global.HeritageMap) global.HeritageMap.resetCustomPoints();
          self.populateQROptions();
          self.openMyMapsModal();
          self.showToast('Đã khôi phục danh sách 43 điểm di sản gốc.');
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

    downloadTextFile: function (content, filename, mimeType) {
      var blob = new Blob([content], { type: mimeType });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },

    exportMapPointsGeoJSON: function () {
      if (!global.HeritageGIS) return;
      var points = global.HeritageMap ? global.HeritageMap.getAllPoints() : global.HERITAGE_DATA.mapPoints;
      var fc = global.HeritageGIS.buildHeritageGeoJSON(points, global.HERITAGE_DATA.heritages);
      var routeFc = global.HeritageGIS.buildRoutesGeoJSON(global.HERITAGE_DATA.tourismRoutes, points);
      fc.features = fc.features.concat(routeFc.features);
      this.downloadTextFile(
        JSON.stringify(fc, null, 2),
        'Di_San_Gia_Lai_Dong.geojson',
        'application/geo+json;charset=utf-8;'
      );
      this.showToast('Đã xuất tệp GeoJSON (RFC 7946) kèm điểm & tuyến hành trình!');
    },

    exportMapPointsKML: function () {
      if (!global.HeritageGIS) return;
      var points = global.HeritageMap ? global.HeritageMap.getAllPoints() : global.HERITAGE_DATA.mapPoints;
      var fc = global.HeritageGIS.buildHeritageGeoJSON(points, global.HERITAGE_DATA.heritages);
      var routeFc = global.HeritageGIS.buildRoutesGeoJSON(global.HERITAGE_DATA.tourismRoutes, points);
      fc.features = fc.features.concat(routeFc.features);
      var kml = global.HeritageGIS.toKML(fc);
      this.downloadTextFile(
        kml,
        'Di_San_Gia_Lai_Dong.kml',
        'application/vnd.google-earth.kml+xml;charset=utf-8;'
      );
      this.showToast('Đã xuất tệp KML 2.2 (Google Earth / QGIS)!');
    },

    exportMapPointsCSV: function () {
      var points = global.HeritageMap ? global.HeritageMap.getAllPoints() : global.HERITAGE_DATA.mapPoints;
      var base = this.getDefaultBaseUrl().split('?')[0].split('#')[0];
      var esc = function (val) {
        return '"' + String(val || '').replace(/"/g, '""') + '"';
      };
      var headers = ['STT', 'TenDiemDiSan', 'NhomDiSan', 'DiaBan', 'ViDo', 'KinhDo', 'WKT', 'TomTat', 'MaQR'];
      var self = this;
      var rows = points.map(function (pt, idx) {
        var h = self.getHeritage(pt.heritageId);
        var qrLink = base + '?di-san=' + pt.heritageId + '&diem=' + pt.id;
        var wkt = 'POINT (' + pt.lng + ' ' + pt.lat + ')';
        return [
          idx + 1,
          esc(pt.name),
          esc(h ? h.name : pt.heritageId),
          esc(pt.locality),
          pt.lat,
          pt.lng,
          esc(wkt),
          esc(pt.summary),
          esc(qrLink)
        ].join(',');
      });
      var csv = '\uFEFF' + [headers.join(',')].concat(rows).join('\n');
      this.downloadTextFile(csv, 'Du_Lieu_Ban_Do_So_Di_San_Gia_Lai_Dong.csv', 'text/csv;charset=utf-8;');
      this.showToast('Đã tải xuống tệp CSV + WKT chuẩn GIS!');
    },

    /* ---------------- TRUNG TÂM MÃ QR DI SẢN ---------------- */
    getDefaultBaseUrl: function () {
      var host = global.location.hostname;
      if (host === 'localhost' || host === '127.0.0.1') {
        return 'https://helluvaboss4785-collab.github.io/khiet-dan/';
      }
      if (global.location.protocol === 'http:' || global.location.protocol === 'https:') {
        return global.location.origin + global.location.pathname;
      }
      return 'https://helluvaboss4785-collab.github.io/khiet-dan/';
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
      this.setupCommunityPrompts();
      this.setupHeroSiteQR();
    },

    setupHeroSiteQR: function () {
      var canvas = document.getElementById('hero-site-qr');
      var dlBtn = document.getElementById('hero-site-qr-dl');
      if (!canvas || !global.HeritageQR) return;
      var siteUrl = this.getDefaultBaseUrl().split('?')[0].split('#')[0];
      global.HeritageQR.renderToCanvas(canvas, siteUrl, { size: 88, quiet: 2 });
      if (dlBtn) {
        var self = this;
        dlBtn.addEventListener('click', function () {
          global.HeritageQR.downloadPNG(siteUrl, 'Bản đồ số Di sản Gia Lai Đông', 'Quét mã để truy cập trang web', 'qr-trang-web-gia-lai-dong.png');
          self.showToast('Đã tải ảnh mã QR truy cập trang web!');
        });
      }
    },

    loadCommunityPrompts: function () {
      try {
        var raw = global.localStorage.getItem(COMMUNITY_PROMPT_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    },

    saveCommunityPrompts: function (items) {
      try {
        global.localStorage.setItem(COMMUNITY_PROMPT_KEY, JSON.stringify(items));
      } catch (e) {}
    },

    escapeHtml: function (str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    },

    normalizeViText: function (str) {
      return String(str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/\s+/g, ' ')
        .trim();
    },

    aggregateCommunityField: function (list, field) {
      var map = {};
      var order = [];
      var self = this;
      list.forEach(function (it) {
        var raw = (it[field] || '').trim();
        if (!raw) return;
        raw.split(/[,;\n]+/).forEach(function (part) {
          var label = part.trim();
          var key = self.normalizeViText(label);
          if (!key) return;
          if (!map[key]) {
            map[key] = { key: key, label: label, count: 0 };
            order.push(map[key]);
          }
          map[key].count += 1;
        });
      });
      order.sort(function (a, b) {
        return b.count - a.count;
      });
      return order;
    },

    checkMissingDuplicate: function (val) {
      var hintEl = document.getElementById('community-missing-hint');
      if (!hintEl) return;
      var norm = this.normalizeViText(val);
      if (norm.length < 3) {
        hintEl.hidden = true;
        return;
      }
      var self = this;
      var mapPts = (global.HERITAGE_DATA && global.HERITAGE_DATA.mapPoints) || [];
      var matchedMap = mapPts.find(function (p) {
        var pn = self.normalizeViText(p.name + ' ' + p.locality);
        return pn.indexOf(norm) !== -1 || norm.indexOf(self.normalizeViText(p.name)) !== -1;
      });
      if (matchedMap) {
        hintEl.textContent = 'Gợi ý: "' + matchedMap.name + '" đã có sẵn trên bản đồ GIS.';
        hintEl.hidden = false;
        return;
      }
      var agg = this.aggregateCommunityField(this.loadCommunityPrompts(), 'missingPlaces');
      var matchedAgg = agg.find(function (a) {
        return a.key === norm || a.key.indexOf(norm) !== -1 || norm.indexOf(a.key) !== -1;
      });
      if (matchedAgg) {
        hintEl.textContent = 'Địa điểm "' + matchedAgg.label + '" đã được đề xuất bên dưới (' + matchedAgg.count + ' lượt) — bạn có thể bấm +1 thay vì nhập lại.';
        hintEl.hidden = false;
        return;
      }
      hintEl.hidden = true;
    },

    setupCommunityPrompts: function () {
      var self = this;
      var form = document.getElementById('community-prompt-form');
      var clearBtn = document.getElementById('community-prompt-clear-btn');
      var missingInput = document.getElementById('community-missing-places');

      if (missingInput) {
        missingInput.addEventListener('input', function () {
          self.checkMissingDuplicate(this.value);
        });
      }

      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var missingEl = document.getElementById('community-missing-places');
          var tetEl = document.getElementById('community-tet-plans');
          var missing = (missingEl ? missingEl.value : '').trim();
          var tet = (tetEl ? tetEl.value : '').trim();
          var msg = document.getElementById('community-prompt-msg');
          var hintEl = document.getElementById('community-missing-hint');

          if (!missing && !tet) {
            if (msg) {
              msg.textContent = 'Vui lòng nhập ít nhất một nội dung chia sẻ trước khi gửi.';
              msg.hidden = false;
            }
            return;
          }

          var list = self.loadCommunityPrompts();
          list.unshift({
            timestamp: new Date().toISOString(),
            missingPlaces: missing,
            tetPlans: tet
          });
          self.saveCommunityPrompts(list);
          form.reset();
          if (hintEl) hintEl.hidden = true;
          if (msg) {
            msg.textContent = 'Cảm ơn bạn đã chia sẻ! Dữ liệu đã được tổng hợp tự động bên dưới.';
            msg.hidden = false;
          }
          self.renderCommunityPrompts();
        });
      }

      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          self.saveCommunityPrompts([]);
          var msg = document.getElementById('community-prompt-msg');
          var hintEl = document.getElementById('community-missing-hint');
          if (msg) msg.hidden = true;
          if (hintEl) hintEl.hidden = true;
          self.renderCommunityPrompts();
        });
      }

      this.renderCommunityPrompts();
    },

    renderCommunityPrompts: function () {
      var listEl = document.getElementById('community-prompt-list');
      if (!listEl) return;
      var list = this.loadCommunityPrompts();
      if (!list.length) {
        listEl.innerHTML = '';
        return;
      }
      var self = this;
      var missingAgg = this.aggregateCommunityField(list, 'missingPlaces');
      var tetAgg = this.aggregateCommunityField(list, 'tetPlans');

      var html = '';
      if (missingAgg.length) {
        html +=
          '<div class="community-agg-section">' +
          '  <p class="source-note-small"><strong>Tổng hợp địa điểm gợi ý bổ sung (' + missingAgg.length + ' địa điểm, gom nhóm chống trùng):</strong></p>' +
          '  <div class="community-agg-chips">' +
          missingAgg
            .map(function (it) {
              return (
                '<span class="community-agg-chip">' +
                '  <span>' + self.escapeHtml(it.label) + '</span>' +
                '  <small>' + it.count + ' lượt</small>' +
                '  <button type="button" class="community-plus-btn" data-plus-field="missingPlaces" data-plus-label="' + self.escapeHtml(it.label) + '" title="Đồng tình đề xuất điểm này">+1</button>' +
                '</span>'
              );
            })
            .join('') +
          '  </div>' +
          '</div>';
      }

      if (tetAgg.length) {
        html +=
          '<div class="community-agg-section">' +
          '  <p class="source-note-small"><strong>Tổng hợp dự định du xuân Tết này (' + tetAgg.length + ' địa điểm / dự định):</strong></p>' +
          '  <div class="community-agg-chips">' +
          tetAgg
            .map(function (it) {
              return (
                '<span class="community-agg-chip">' +
                '  <span>' + self.escapeHtml(it.label) + '</span>' +
                '  <small>' + it.count + ' lượt</small>' +
                '  <button type="button" class="community-plus-btn" data-plus-field="tetPlans" data-plus-label="' + self.escapeHtml(it.label) + '" title="Cùng dự định đến nơi này">+1</button>' +
                '</span>'
              );
            })
            .join('') +
          '  </div>' +
          '</div>';
      }

      listEl.innerHTML = html;

      listEl.querySelectorAll('[data-plus-field]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var field = this.getAttribute('data-plus-field');
          var label = this.getAttribute('data-plus-label');
          var items = self.loadCommunityPrompts();
          var entry = { timestamp: new Date().toISOString(), missingPlaces: '', tetPlans: '' };
          entry[field] = label;
          items.unshift(entry);
          self.saveCommunityPrompts(items);
          self.renderCommunityPrompts();
        });
      });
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
