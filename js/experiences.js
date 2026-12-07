/**
 * HeritageExperiences — 5 Mô-đun trải nghiệm sản phẩm số đặc thù theo từng nhóm di sản
 * Nguyên tắc từ Phụ lục IIIb: Tránh dùng một bộ sản phẩm giống nhau cho mọi di sản.
 */
(function (global) {
  'use strict';

  var HeritageExperiences = {
    activeTab: 'non-ngua',
    onOpenDetail: null,
    onOpenQR: null,
    onFocusMap: null,

    // Trạng thái từng mô-đun
    craftStepIdx: 0,
    cauNguChapterIdx: 0,
    tuongMaskIdx: 0,
    baiChoiVideoIdx: 0,
    voFilter: 'all',
    voSelectedIdx: 0,

    // Trạng thái Bài chòi game & podcast
    game: {
      selectedCards: [], // 3 quân trên thẻ tre
      drawnIds: [],
      lastDrawn: null,
      won: false,
      soundOn: true,
      audioCtx: null
    },
    podcast: {
      activeIdx: 0,
      isPlaying: false,
      progress: 0,
      timer: null
    },

    init: function (options) {
      var opts = options || {};
      this.onOpenDetail = opts.onOpenDetail || function () {};
      this.onOpenQR = opts.onOpenQR || function () {};
      this.onFocusMap = opts.onFocusMap || function () {};

      this.resetBaiChoiGame(false);
      this.bindTabButtons();
      this.renderActivePanel();
    },

    bindTabButtons: function () {
      var self = this;
      var btns = document.querySelectorAll('[data-exp-tab]');
      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          self.setTab(this.getAttribute('data-exp-tab'));
        });
      });
    },

    setTab: function (tabId) {
      this.stopPodcast();
      this.activeTab = tabId;
      var btns = document.querySelectorAll('[data-exp-tab]');
      btns.forEach(function (btn) {
        var match = btn.getAttribute('data-exp-tab') === tabId;
        btn.classList.toggle('is-active', match);
        btn.setAttribute('aria-selected', match ? 'true' : 'false');
      });
      this.renderActivePanel();
    },

    renderActivePanel: function () {
      var panel = document.getElementById('exp-stage');
      if (!panel) return;
      switch (this.activeTab) {
        case 'non-ngua':
          this.renderNonNgua(panel);
          break;
        case 'bai-choi':
          this.renderBaiChoi(panel);
          break;
        case 'cau-ngu':
          this.renderCauNgu(panel);
          break;
        case 'tuong':
          this.renderTuong(panel);
          break;
        case 'vo-co-truyen':
          this.renderVo(panel);
          break;
      }
    },

    /* ---------------- 1. NÓN NGỰA PHÚ GIA (10 CÔNG ĐOẠN) ---------------- */
    renderNonNgua: function (panel) {
      var self = this;
      var steps = global.HERITAGE_DATA.craftSteps;
      var current = steps[this.craftStepIdx];
      var pct = Math.round(((this.craftStepIdx + 1) / steps.length) * 100);

      var pillsHtml = steps
        .map(function (st, idx) {
          return (
            '<button type="button" class="step-pill' +
            (idx === self.craftStepIdx ? ' is-active' : '') +
            '" data-craft-idx="' +
            idx +
            '">' +
            '<span class="step-num">' +
            st.step +
            '</span>' +
            '<span class="step-name">' +
            st.title +
            '</span>' +
            '</button>'
          );
        })
        .join('');

      panel.innerHTML =
        '<div class="exp-grid">' +
        '  <div class="exp-main-col">' +
        '    <div class="exp-header-row">' +
        '      <div>' +
        '        <span class="exp-kicker">Sản phẩm số ưu tiên: Hồ sơ quy trình 10 công đoạn</span>' +
        '        <h3>Quy trình chằm Nón ngựa Phú Gia</h3>' +
        '      </div>' +
        '      <div class="exp-actions-mini">' +
        '        <button type="button" class="btn-mini" id="exp-nn-detail">Hồ sơ 7 trường</button>' +
        '        <button type="button" class="btn-mini" id="exp-nn-qr">Mã QR</button>' +
        '      </div>' +
        '    </div>' +
        '    <div class="craft-progress-bar"><div class="craft-progress-fill" style="width:' +
        pct +
        '%"></div></div>' +
        '    <div class="craft-step-card">' +
        '      <div class="craft-step-meta">' +
        '        <span class="badge-warm">Công đoạn ' +
        current.step +
        ' / ' +
        steps.length +
        '</span>' +
        '        <span class="badge-outline">' +
        current.group +
        '</span>' +
        '      </div>' +
        '      <h4>' +
        current.title +
        '</h4>' +
        '      <p class="craft-detail">' +
        current.detail +
        '</p>' +
        '      <div class="craft-tip"><strong>Bí quyết nghệ nhân:</strong> ' +
        current.tip +
        '</div>' +
        '      <div class="craft-nav">' +
        '        <button type="button" class="btn btn-outline" id="craft-prev"' +
        (this.craftStepIdx === 0 ? ' disabled' : '') +
        '>Công đoạn trước</button>' +
        '        <button type="button" class="btn btn-primary" id="craft-next"' +
        (this.craftStepIdx === steps.length - 1 ? ' disabled' : '') +
        '>Công đoạn tiếp theo</button>' +
        '      </div>' +
        '    </div>' +
        '    <div class="craft-pill-list" role="tablist" aria-label="Danh sách 10 công đoạn">' +
        pillsHtml +
        '    </div>' +
        '  </div>' +
        '  <div class="exp-media-col">' +
        '    <figure class="exp-photo-frame is-dynamic-visual">' +
        this.buildCraftPhotoHtml(this.craftStepIdx, current) +
        '    </figure>' +
        '    <p class="source-note-small">Ảnh tư liệu: Báo Điện tử VOV (hồ sơ dự án) kèm sơ đồ minh họa công đoạn ' +
        (this.craftStepIdx + 1) +
        '/10 tại Làng nghề Phú Gia.</p>' +
        '  </div>' +
        '</div>';

      panel.querySelectorAll('[data-craft-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          self.craftStepIdx = parseInt(this.getAttribute('data-craft-idx'), 10);
          self.renderNonNgua(panel);
        });
      });
      var prev = document.getElementById('craft-prev');
      var next = document.getElementById('craft-next');
      if (prev) prev.addEventListener('click', function () {
        if (self.craftStepIdx > 0) { self.craftStepIdx--; self.renderNonNgua(panel); }
      });
      if (next) next.addEventListener('click', function () {
        if (self.craftStepIdx < steps.length - 1) { self.craftStepIdx++; self.renderNonNgua(panel); }
      });
      var btnD = document.getElementById('exp-nn-detail');
      var btnQ = document.getElementById('exp-nn-qr');
      if (btnD) btnD.addEventListener('click', function () { self.onOpenDetail('non-ngua-phu-gia'); });
      if (btnQ) btnQ.addEventListener('click', function () { self.onOpenQR('non-ngua-phu-gia'); });
    },

    buildCraftPhotoHtml: function (stepIdx, stepObj) {
      var presets = [
        { pos: '22% 24%', scale: 1.32 },
        { pos: '74% 30%', scale: 1.28 },
        { pos: '56% 48%', scale: 1.26 },
        { pos: '36% 64%', scale: 1.28 },
        { pos: '52% 45%', scale: 1.22 },
        { pos: '53% 52%', scale: 1.44 },
        { pos: '64% 68%', scale: 1.34 },
        { pos: '38% 72%', scale: 1.3 },
        { pos: '46% 62%', scale: 1.26 },
        { pos: '52% 46%', scale: 1.38 }
      ];
      var p = presets[stepIdx] || presets[0];
      var svgParts = [
        '<path d="M22 44 L58 18 M28 48 L64 22 M34 52 L70 26" stroke="#F2D078" stroke-width="2.5" stroke-linecap="round"/>',
        '<ellipse cx="46" cy="36" rx="24" ry="11" fill="none" stroke="#F2D078" stroke-width="2.6"/><ellipse cx="46" cy="36" rx="14" ry="6" fill="none" stroke="#FAF6EF" stroke-width="1.4" stroke-dasharray="3 3"/>',
        '<path d="M46 12 L18 48 L74 48 Z" fill="none" stroke="#F2D078" stroke-width="2"/><path d="M46 12 L32 48 M46 12 L60 48 M25 38 L67 38 M32 28 L60 28" stroke="#FAF6EF" stroke-width="1.3" opacity="0.85"/>',
        '<path d="M24 44 Q46 16 68 44 Z" fill="rgba(242,208,120,0.22)" stroke="#F2D078" stroke-width="2"/><path d="M46 18 L46 44 M35 28 L35 44 M57 28 L57 44" stroke="#FAF6EF" stroke-width="1.4"/>',
        '<path d="M46 10 L14 48 Q46 54 78 48 Z" fill="rgba(242,208,120,0.28)" stroke="#F2D078" stroke-width="2.2"/>',
        '<path d="M46 12 L16 48 Q46 53 76 48 Z" fill="rgba(180,59,39,0.28)" stroke="#F2D078" stroke-width="2"/><circle cx="46" cy="34" r="5" fill="#F2D078"/><path d="M34 40 Q46 30 58 40" fill="none" stroke="#FAF6EF" stroke-width="1.8"/>',
        '<path d="M46 12 L16 48 Q46 53 76 48 Z" fill="rgba(242,208,120,0.18)" stroke="#F2D078" stroke-width="2"/><path d="M24 42 Q46 46 68 42 M30 33 Q46 37 62 33 M37 24 Q46 27 55 24" fill="none" stroke="#FAF6EF" stroke-width="1.4" stroke-dasharray="3 2"/>',
        '<path d="M46 12 L16 48 Q46 54 76 48 Z" fill="rgba(242,208,120,0.16)" stroke="#F2D078" stroke-width="1.8"/><path d="M15 48 Q46 55 77 48" fill="none" stroke="#B43B27" stroke-width="4" stroke-linecap="round"/>',
        '<path d="M46 12 L16 48 Q46 54 76 48 Z" fill="rgba(214,158,46,0.42)" stroke="#F2D078" stroke-width="2.2"/><path d="M34 26 L26 42" stroke="#FAF6EF" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>',
        '<path d="M46 14 L16 48 Q46 54 76 48 Z" fill="rgba(242,208,120,0.25)" stroke="#F2D078" stroke-width="2"/><polygon points="46,5 41,15 51,15" fill="#FAF6EF" stroke="#F2D078" stroke-width="1.5"/>'
      ];
      return (
        '<img src="assets/images/non-ngua-phu-gia.jpg" alt="' + stepObj.title + '" style="object-position:' + p.pos + ';transform:scale(' + p.scale + ')">' +
        '<div class="visual-step-overlay">' +
        '  <svg viewBox="0 0 92 60" class="visual-step-svg" aria-hidden="true">' + (svgParts[stepIdx] || svgParts[0]) + '</svg>' +
        '  <div class="visual-step-info"><strong>Công đoạn ' + (stepIdx + 1) + '</strong><span>' + stepObj.title + '</span></div>' +
        '</div>'
      );
    },

    /* ---------------- 2. NGHỆ THUẬT BÀI CHÒI (GAME + PODCAST) ---------------- */
    resetBaiChoiGame: function (shouldRender) {
      var cards = global.HERITAGE_DATA.baiChoiCards.slice();
      for (var i = cards.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = cards[i];
        cards[i] = cards[j];
        cards[j] = tmp;
      }
      this.game.selectedCards = cards.slice(0, 3);
      this.game.drawnIds = [];
      this.game.lastDrawn = null;
      this.game.won = false;
      if (shouldRender && this.activeTab === 'bai-choi') {
        this.renderBaiChoi(document.getElementById('exp-stage'));
      }
    },

    playPhachSound: function (isWin) {
      if (!this.game.soundOn) return;
      try {
        var AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return;
        if (!this.game.audioCtx) this.game.audioCtx = new AudioCtx();
        var ctx = this.game.audioCtx;
        if (ctx.state === 'suspended') ctx.resume();

        var now = ctx.currentTime;
        var notes = isWin ? [523.25, 659.25, 783.99] : [420, 620];
        notes.forEach(function (freq, idx) {
          var osc = ctx.createOscillator();
          var gain = ctx.createGain();
          osc.type = isWin ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);
          gain.gain.setValueAtTime(0.14, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + (isWin ? 0.28 : 0.1));
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + (isWin ? 0.3 : 0.12));
        });
      } catch (e) {
        // Bỏ qua nếu trình duyệt chặn âm thanh
      }
    },

    drawBaiChoiCard: function () {
      if (this.game.won) return;
      var allCards = global.HERITAGE_DATA.baiChoiCards;
      var self = this;
      var remaining = allCards.filter(function (c) {
        return self.game.drawnIds.indexOf(c.id) === -1;
      });
      if (remaining.length === 0) return;

      var pick = remaining[Math.floor(Math.random() * remaining.length)];
      this.game.drawnIds.push(pick.id);
      this.game.lastDrawn = pick;

      var matchedCount = 0;
      this.game.selectedCards.forEach(function (c) {
        if (self.game.drawnIds.indexOf(c.id) !== -1) matchedCount++;
      });
      this.game.won = matchedCount === 3;
      this.playPhachSound(this.game.won);
      this.renderBaiChoi(document.getElementById('exp-stage'));
    },

    renderBaiChoi: function (panel) {
      if (!panel) return;
      var self = this;
      var pods = global.HERITAGE_DATA.baiChoiPodcasts;
      var activePod = pods[this.podcast.activeIdx];
      var videos = global.HERITAGE_DATA.baiChoiVideos || [];
      var activeVid = videos[this.baiChoiVideoIdx] || videos[0] || null;
      var videoSectionHtml = '';
      if (activeVid) {
        var vidPillsHtml = videos
          .map(function (v, idx) {
            return (
              '<button type="button" class="video-pill' +
              (idx === self.baiChoiVideoIdx ? ' is-active' : '') +
              '" data-bc-vid="' +
              idx +
              '">' +
              (idx + 1) +
              '. ' +
              v.location +
              '</button>'
            );
          })
          .join('');
        videoSectionHtml =
          '  <div class="baichoi-video-section">' +
          '    <div class="dossier-video-head">' +
          '      <div>' +
          '        <h4>Video tư liệu Bài chòi thực tế (5 địa bàn)</h4>' +
          '        <p class="game-sub">Chọn từng địa điểm để xem không khí hô thai, dựng chòi và diễn xướng Bài chòi ngoài đời thực.</p>' +
          '      </div>' +
          '      <a class="btn-mini" href="' + activeVid.url + '" target="_blank" rel="noopener noreferrer">Mở trên YouTube ↗</a>' +
          '    </div>' +
          '    <div class="video-pill-row">' + vidPillsHtml + '</div>' +
          '    <div class="video-embed-frame">' +
          '      <iframe src="https://www.youtube.com/embed/' + activeVid.youtubeId + '?rel=0" title="' + activeVid.title + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>' +
          '    </div>' +
          '    <p class="video-caption">' + activeVid.title + ' — ' + activeVid.location + '</p>' +
          '  </div>';
      }

      var bambooHtml = this.game.selectedCards
        .map(function (c) {
          var hit = self.game.drawnIds.indexOf(c.id) !== -1;
          return (
            '<div class="bamboo-slot' +
            (hit ? ' is-hit' : '') +
            '">' +
            '<span class="bamboo-suit">' +
            c.suit +
            '</span>' +
            '<span class="bamboo-symbol">' +
            c.symbol +
            '</span>' +
            '<strong>' +
            c.name +
            '</strong>' +
            '<span class="bamboo-state">' +
            (hit ? 'Đã trúng!' : 'Chờ hô') +
            '</span>' +
            '</div>'
          );
        })
        .join('');

      var lastHtml = '';
      if (this.game.lastDrawn) {
        var isMatch = this.game.selectedCards.some(function (c) {
          return c.id === self.game.lastDrawn.id;
        });
        lastHtml =
          '<div class="hieu-call-box">' +
          '<div class="hieu-badge">' +
          (isMatch ? 'Trùng thẻ của bạn!' : 'Anh Hiệu hô quân:') +
          ' <strong>' +
          this.game.lastDrawn.name +
          '</strong> (' +
          this.game.lastDrawn.suit +
          ')</div>' +
          '<blockquote class="hieu-verse">“' +
          this.game.lastDrawn.verse +
          '”</blockquote>' +
          '<p class="hieu-meaning"><strong>Ý nghĩa văn hóa:</strong> ' +
          this.game.lastDrawn.meaning +
          '</p>' +
          '</div>';
      } else {
        lastHtml =
          '<div class="hieu-call-box is-empty">' +
          '<p>Bạn đang cầm <strong>Thẻ tre 3 quân</strong>. Nhấn <strong>"Rút thẻ &amp; Hô thai"</strong> để anh Hiệu bốc quân từ ống tre và xướng câu thai dân gian.</p>' +
          '</div>';
      }

      var winBanner = this.game.won
        ? '<div class="baichoi-win"><strong>TỚI! CHÚC MỪNG BẠN TRỌN THẺ!</strong> Bạn đã trúng đủ 3 quân bài trên chòi tre. Hãy chơi ván mới để khám phá thêm các câu thai khác.</div>'
        : '';

      var podListHtml = pods
        .map(function (p, idx) {
          return (
            '<button type="button" class="pod-item' +
            (idx === self.podcast.activeIdx ? ' is-active' : '') +
            '" data-pod-idx="' +
            idx +
            '">' +
            '<span>' +
            p.title +
            '</span>' +
            '<small>' +
            p.duration +
            '</small>' +
            '</button>'
          );
        })
        .join('');

      panel.innerHTML =
        '<div class="exp-baichoi-wrap">' +
        '  <div class="exp-header-row">' +
        '    <div>' +
        '      <span class="exp-kicker">Sản phẩm số ưu tiên: Trò chơi Bài chòi trực tuyến &amp; Podcast kể chuyện</span>' +
        '      <h3>Trải nghiệm chiếu hội Bài chòi &amp; Podcast văn hóa</h3>' +
        '    </div>' +
        '    <div class="exp-actions-mini">' +
        '      <button type="button" class="btn-mini" id="exp-bc-detail">Hồ sơ 7 trường</button>' +
        '      <button type="button" class="btn-mini" id="exp-bc-qr">Mã QR</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="exp-grid">' +
        '    <div class="baichoi-game-card">' +
        '      <div class="game-top-bar">' +
        '        <h4>Trò chơi Bài chòi (Rút thẻ &amp; Hô thai)</h4>' +
        '        <button type="button" class="btn-mini" id="bc-sound-toggle">' +
        (this.game.soundOn ? 'Âm thanh phách: Bật' : 'Âm thanh phách: Tắt') +
        '</button>' +
        '      </div>' +
        '      <p class="game-sub">Đã rút ' +
        this.game.drawnIds.length +
        ' / ' +
        global.HERITAGE_DATA.baiChoiCards.length +
        ' quân bài trong ống tre</p>' +
        winBanner +
        '      <div class="bamboo-board" aria-label="Thẻ tre của người chơi">' +
        bambooHtml +
        '</div>' +
        lastHtml +
        '      <div class="game-controls">' +
        '        <button type="button" class="btn btn-primary" id="bc-draw-btn"' +
        (this.game.won ? ' disabled' : '') +
        '>Rút thẻ &amp; Hô thai</button>' +
        '        <button type="button" class="btn btn-outline" id="bc-reset-btn">Đổi thẻ tre / Ván mới</button>' +
        '      </div>' +
        '    </div>' +
        '    <div class="baichoi-podcast-card">' +
        '      <div class="pod-photo-pair">' +
        '        <img class="' + (this.podcast.activeIdx !== 1 ? 'is-pod-active' : 'is-pod-dim') + '" src="assets/images/bai-choi-hoi.jpg" alt="Không gian hội Bài chòi với chòi tre">' +
        '        <img class="' + (this.podcast.activeIdx === 1 ? 'is-pod-active' : 'is-pod-dim') + '" src="assets/images/bai-choi-nghe-nhan.jpg" alt="Nghệ nhân Bài chòi hô thai trên tay cầm thẻ">' +
        '      </div>' +
        '      <div class="podcast-box">' +
        '        <h4>Podcast kịch bản: Tiếng hát từ chòi tre</h4>' +
        '        <div class="pod-list">' +
        podListHtml +
        '</div>' +
        '        <div class="pod-player">' +
        '          <div class="pod-player-head">' +
        '            <strong>' +
        activePod.title +
        '</strong>' +
        '            <span>' +
        activePod.speaker +
        '</span>' +
        '          </div>' +
        '          <div class="pod-progress"><div class="pod-progress-fill" id="pod-progress-fill" style="width:' +
        this.podcast.progress +
        '%"></div></div>' +
        '          <div class="pod-controls">' +
        '            <button type="button" class="btn btn-primary" id="pod-play-btn">' +
        (this.podcast.isPlaying ? 'Tạm dừng đọc' : 'Nghe giọng đọc (TTS)') +
        '</button>' +
        '          </div>' +
        '          <div class="pod-transcript"><strong>Bản ghi lời thoại:</strong> ' +
        activePod.transcript +
        '</div>' +
        '        </div>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        videoSectionHtml +
        '</div>';

      var drawBtn = document.getElementById('bc-draw-btn');
      var resetBtn = document.getElementById('bc-reset-btn');
      var soundBtn = document.getElementById('bc-sound-toggle');
      var podPlayBtn = document.getElementById('pod-play-btn');

      if (drawBtn) drawBtn.addEventListener('click', function () { self.drawBaiChoiCard(); });
      if (resetBtn) resetBtn.addEventListener('click', function () { self.resetBaiChoiGame(true); });
      if (soundBtn) soundBtn.addEventListener('click', function () {
        self.game.soundOn = !self.game.soundOn;
        self.renderBaiChoi(panel);
      });

      panel.querySelectorAll('[data-pod-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          self.stopPodcast();
          self.podcast.activeIdx = parseInt(this.getAttribute('data-pod-idx'), 10);
          self.podcast.progress = 0;
          self.renderBaiChoi(panel);
        });
      });
      if (podPlayBtn) {
        podPlayBtn.addEventListener('click', function () {
          if (self.podcast.isPlaying) {
            self.stopPodcast();
            self.renderBaiChoi(panel);
          } else {
            self.startPodcast();
          }
        });
      }
      var btnD = document.getElementById('exp-bc-detail');
      var btnQ = document.getElementById('exp-bc-qr');
      if (btnD) btnD.addEventListener('click', function () { self.onOpenDetail('bai-choi'); });
      if (btnQ) btnQ.addEventListener('click', function () { self.onOpenQR('bai-choi'); });
      panel.querySelectorAll('[data-bc-vid]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          self.baiChoiVideoIdx = parseInt(this.getAttribute('data-bc-vid'), 10);
          self.renderBaiChoi(panel);
        });
      });
    },

    startPodcast: function () {
      var self = this;
      var activePod = global.HERITAGE_DATA.baiChoiPodcasts[this.podcast.activeIdx];
      this.stopPodcast();
      this.podcast.isPlaying = true;
      this.podcast.progress = 5;

      if ('speechSynthesis' in global) {
        try {
          var utter = new SpeechSynthesisUtterance(activePod.transcript);
          utter.lang = 'vi-VN';
          utter.rate = 0.96;
          utter.onend = function () {
            self.stopPodcast();
            self.podcast.progress = 100;
            if (self.activeTab === 'bai-choi') self.renderBaiChoi(document.getElementById('exp-stage'));
          };
          global.speechSynthesis.speak(utter);
        } catch (e) {
          // Tiếp tục thanh tiến trình đọc transcript
        }
      }

      this.podcast.timer = setInterval(function () {
        if (!self.podcast.isPlaying) return;
        self.podcast.progress = Math.min(100, self.podcast.progress + 3);
        var fill = document.getElementById('pod-progress-fill');
        if (fill) fill.style.width = self.podcast.progress + '%';
        if (self.podcast.progress >= 100) {
          self.stopPodcast();
          if (self.activeTab === 'bai-choi') self.renderBaiChoi(document.getElementById('exp-stage'));
        }
      }, 600);

      this.renderBaiChoi(document.getElementById('exp-stage'));
    },

    stopPodcast: function () {
      this.podcast.isPlaying = false;
      if (this.podcast.timer) {
        clearInterval(this.podcast.timer);
        this.podcast.timer = null;
      }
      if ('speechSynthesis' in global) {
        try {
          global.speechSynthesis.cancel();
        } catch (e) {}
      }
    },

    /* ---------------- 3. LỄ HỘI CẦU NGƯ (CÂU CHUYỆN SỐ 4 CHẶNG) ---------------- */
    renderCauNgu: function (panel) {
      var self = this;
      var chapters = global.HERITAGE_DATA.cauNguChapters;
      var ch = chapters[this.cauNguChapterIdx];

      var navHtml = chapters
        .map(function (c, idx) {
          return (
            '<button type="button" class="chapter-tab' +
            (idx === self.cauNguChapterIdx ? ' is-active' : '') +
            '" data-cn-idx="' +
            idx +
            '">' +
            c.step +
            '</button>'
          );
        })
        .join('');

      var cnPresets = [
        { pos: '50% 42%', scale: 1.0 },
        { pos: '62% 48%', scale: 1.18 },
        { pos: '32% 55%', scale: 1.24 },
        { pos: '45% 32%', scale: 1.12 }
      ];
      var cnP = cnPresets[this.cauNguChapterIdx] || cnPresets[0];

      panel.innerHTML =
        '<div class="exp-header-row">' +
        '  <div>' +
        '    <span class="exp-kicker">Sản phẩm số ưu tiên: Câu chuyện số (Digital Storytelling) &amp; Phóng sự ảnh</span>' +
        '    <h3>Lễ hội Cầu ngư vùng biển Gia Lai Đông</h3>' +
        '  </div>' +
        '  <div class="exp-actions-mini">' +
        '    <button type="button" class="btn-mini" id="exp-cn-detail">Hồ sơ 7 trường</button>' +
        '    <button type="button" class="btn-mini" id="exp-cn-qr">Mã QR</button>' +
        '  </div>' +
        '</div>' +
        '<div class="story-tabs">' +
        navHtml +
        '</div>' +
        '<div class="exp-grid">' +
        '  <div class="exp-media-col">' +
        '    <figure class="exp-photo-frame is-dynamic-visual">' +
        '      <img src="' +
        ch.image +
        '" alt="' +
        ch.title +
        '" style="object-position:' + cnP.pos + ';transform:scale(' + cnP.scale + ')">' +
        '      <div class="visual-step-overlay">' +
        '        <div class="visual-step-info"><strong>' + ch.step + ' / ' + chapters.length + '</strong><span>' + ch.title + '</span></div>' +
        '      </div>' +
        '    </figure>' +
        '    <p class="source-note-small">' +
        ch.captionNote +
        '</p>' +
        '  </div>' +
        '  <div class="exp-main-col">' +
        '    <div class="story-card">' +
        '      <span class="badge-warm">' +
        ch.step +
        ' / ' +
        chapters.length +
        '</span>' +
        '      <h4>' +
        ch.title +
        '</h4>' +
        '      <p class="story-body">' +
        ch.body +
        '</p>' +
        '      <div class="glossary-box">' +
        '        <strong>' +
        ch.glossaryTitle +
        '</strong>' +
        '        <p>' +
        ch.glossaryText +
        '</p>' +
        '      </div>' +
        '      <div class="craft-nav">' +
        '        <button type="button" class="btn btn-outline" id="cn-prev"' +
        (this.cauNguChapterIdx === 0 ? ' disabled' : '') +
        '>Chặng trước</button>' +
        '        <button type="button" class="btn btn-primary" id="cn-next"' +
        (this.cauNguChapterIdx === chapters.length - 1 ? ' disabled' : '') +
        '>Chặng tiếp theo</button>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '</div>';

      panel.querySelectorAll('[data-cn-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          self.cauNguChapterIdx = parseInt(this.getAttribute('data-cn-idx'), 10);
          self.renderCauNgu(panel);
        });
      });
      var prev = document.getElementById('cn-prev');
      var next = document.getElementById('cn-next');
      if (prev) prev.addEventListener('click', function () {
        if (self.cauNguChapterIdx > 0) { self.cauNguChapterIdx--; self.renderCauNgu(panel); }
      });
      if (next) next.addEventListener('click', function () {
        if (self.cauNguChapterIdx < chapters.length - 1) { self.cauNguChapterIdx++; self.renderCauNgu(panel); }
      });
      var btnD = document.getElementById('exp-cn-detail');
      var btnQ = document.getElementById('exp-cn-qr');
      if (btnD) btnD.addEventListener('click', function () { self.onOpenDetail('le-hoi-cau-ngu'); });
      if (btnQ) btnQ.addEventListener('click', function () { self.onOpenQR('le-hoi-cau-ngu'); });
    },

    /* ---------------- 4. TUỒNG BÌNH ĐỊNH (TỪ ĐIỂN MẶT NẠ ƯỚC LỆ) ---------------- */
    buildMaskSvg: function (mask) {
      var extraPattern = '';
      if (mask.id === 'ran') {
        extraPattern =
          '<path d="M90,72 L130,115 L95,148 L120,175" fill="none" stroke="' +
          mask.accentColor +
          '" stroke-width="10" stroke-linecap="round"/>' +
          '<path d="M210,72 L170,115 L205,148 L180,175" fill="none" stroke="' +
          mask.accentColor +
          '" stroke-width="10" stroke-linecap="round"/>';
      } else if (mask.id === 'he') {
        extraPattern =
          '<circle cx="105" cy="175" r="14" fill="#B43B27" opacity="0.72"/>' +
          '<circle cx="195" cy="175" r="14" fill="#B43B27" opacity="0.72"/>' +
          '<path d="M138,136 L162,136 L156,174 L144,174 Z" fill="#FFFFFF" opacity="0.9"/>';
      } else {
        extraPattern =
          '<path d="M130,66 Q150,92 170,66 Q160,104 150,112 Q140,104 130,66 Z" fill="' +
          mask.accentColor +
          '" opacity="0.88"/>';
      }

      var browPath =
        mask.browStyle === 'thin-crooked'
          ? '<path d="M90,115 Q114,102 136,118" fill="none" stroke="' +
            mask.lineColor +
            '" stroke-width="4" stroke-linecap="round"/>' +
            '<path d="M210,115 Q186,102 164,118" fill="none" stroke="' +
            mask.lineColor +
            '" stroke-width="4" stroke-linecap="round"/>'
          : '<path d="M84,112 C104,92 126,98 140,114" fill="none" stroke="' +
            mask.lineColor +
            '" stroke-width="8" stroke-linecap="round"/>' +
            '<path d="M216,112 C196,92 174,98 160,114" fill="none" stroke="' +
            mask.lineColor +
            '" stroke-width="8" stroke-linecap="round"/>';

      var beardSvg = mask.beard
        ? '<path d="M134,225 C132,256 135,274 137,288 M150,227 L150,292 M166,225 C168,256 165,274 163,288" stroke="#1C1917" stroke-width="4" fill="none" stroke-linecap="round"/>'
        : '';

      return (
        '<svg viewBox="0 0 300 310" class="mask-svg" role="img" aria-label="' +
        mask.name +
        '">' +
        '<rect width="300" height="310" rx="16" fill="#FAF6EF"/>' +
        '<circle cx="150" cy="148" r="118" fill="#F2EAE0" stroke="#DFD5C5" stroke-width="2"/>' +
        '<path d="M78,66 C76,176 108,236 150,244 C192,236 224,176 222,66 Q150,48 78,66 Z" fill="' +
        mask.baseColor +
        '" stroke="#1C1917" stroke-width="3.5"/>' +
        extraPattern +
        browPath +
        '<path d="M94,132 Q116,118 136,132 Q116,144 94,132 Z" fill="#FFFFFF" stroke="#1C1917" stroke-width="2"/>' +
        '<path d="M206,132 Q184,118 164,132 Q184,144 206,132 Z" fill="#FFFFFF" stroke="#1C1917" stroke-width="2"/>' +
        '<circle cx="115" cy="132" r="5.5" fill="#1C1917"/>' +
        '<circle cx="185" cy="132" r="5.5" fill="#1C1917"/>' +
        '<path d="M138,168 Q150,158 162,168" fill="none" stroke="' +
        mask.lineColor +
        '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M126,198 Q150,188 174,198 Q150,214 126,198 Z" fill="#1C1917"/>' +
        '<path d="M133,199 Q150,193 167,199" fill="none" stroke="#FFFFFF" stroke-width="2.5"/>' +
        beardSvg +
        '</svg>'
      );
    },

    renderTuong: function (panel) {
      var self = this;
      var masks = global.HERITAGE_DATA.tuongMasks;
      var current = masks[this.tuongMaskIdx];

      var btnsHtml = masks
        .map(function (m, idx) {
          return (
            '<button type="button" class="mask-btn' +
            (idx === self.tuongMaskIdx ? ' is-active' : '') +
            '" data-mask-idx="' +
            idx +
            '">' +
            '<span class="mask-swatch" style="background:' +
            m.baseColor +
            '"></span>' +
            '<span>' +
            m.name.split('—')[0].trim() +
            '</span>' +
            '</button>'
          );
        })
        .join('');

      panel.innerHTML =
        '<div class="exp-header-row">' +
        '  <div>' +
        '    <span class="exp-kicker">Sản phẩm số ưu tiên: Từ điển tương tác Mặt nạ Tuồng ước lệ</span>' +
        '    <h3>Giải mã hệ màu hóa trang Tuồng Bình Định</h3>' +
        '  </div>' +
        '  <div class="exp-actions-mini">' +
        '    <button type="button" class="btn-mini" id="exp-tuong-detail">Hồ sơ 7 trường</button>' +
        '    <button type="button" class="btn-mini" id="exp-tuong-qr">Mã QR</button>' +
        '  </div>' +
        '</div>' +
        '<div class="exp-grid">' +
        '  <div class="exp-media-col">' +
        '    <div class="mask-stage">' +
        this.buildMaskSvg(current) +
        '</div>' +
        '    <p class="source-note-small">Đồ họa vector tương tác mô phỏng hệ quy ước màu sắc mặt nạ Tuồng Đào Tấn (đang bổ sung video thực tế).</p>' +
        '  </div>' +
        '  <div class="exp-main-col">' +
        '    <div class="mask-selector">' +
        btnsHtml +
        '</div>' +
        '    <div class="story-card">' +
        '      <span class="badge-warm">Quy ước tạo hình sân khấu</span>' +
        '      <h4>' +
        current.name +
        '</h4>' +
        '      <p><strong>Tuyến nhân vật tiêu biểu:</strong> ' +
        current.character +
        '</p>' +
        '      <p class="story-body">' +
        current.description +
        '</p>' +
        '      <div class="glossary-box">' +
        '        <strong>Dấu ấn Hậu tổ Đào Tấn (1845–1907)</strong>' +
        '        <p>Tại Khu tưởng niệm Đào Tấn (Tuy Phước) và Nhà hát Nghệ thuật truyền thống Bình Định (Quy Nhơn), nghệ thuật vẽ mặt được coi là ngôn ngữ thị giác đầu tiên giúp khán giả nhận diện thiện – ác ngay khi nhân vật bước ra sân khấu.</p>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '</div>';

      panel.querySelectorAll('[data-mask-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          self.tuongMaskIdx = parseInt(this.getAttribute('data-mask-idx'), 10);
          self.renderTuong(panel);
        });
      });
      var btnD = document.getElementById('exp-tuong-detail');
      var btnQ = document.getElementById('exp-tuong-qr');
      if (btnD) btnD.addEventListener('click', function () { self.onOpenDetail('tuong-binh-dinh'); });
      if (btnQ) btnQ.addEventListener('click', function () { self.onOpenQR('tuong-binh-dinh'); });
    },

    /* ---------------- 5. VÕ CỔ TRUYỀN BÌNH ĐỊNH ---------------- */
    buildVoVisualSvg: function (form) {
      var isWeapon = form.type === 'binh-khi';
      var iconSvg = isWeapon
        ? '<path d="M24 96 L96 24 M84 20 L100 20 L100 36" stroke="#F2D078" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M36 24 L96 84" stroke="#B43B27" stroke-width="3.5" stroke-linecap="round"/><circle cx="60" cy="60" r="46" fill="none" stroke="rgba(250,246,239,0.22)" stroke-width="1.5" stroke-dasharray="5 5"/>'
        : '<circle cx="60" cy="30" r="10" fill="#F2D078"/><path d="M60 42 L60 72 M60 50 L36 42 L26 52 M60 50 L84 38 L94 46 M60 72 L40 98 M60 72 L80 98" stroke="#FAF6EF" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="60" cy="60" r="48" fill="none" stroke="#B43B27" stroke-width="2" stroke-dasharray="6 4"/>';
      return (
        '<svg viewBox="0 0 120 120" class="vo-stage-svg" aria-hidden="true">' + iconSvg + '</svg>' +
        '<div class="vo-stage-meta">' +
        '  <span class="badge-warm">' + form.typeLabel + '</span>' +
        '  <h4>' + form.name + '</h4>' +
        '  <p class="vo-origin"><strong>Xuất xứ:</strong> ' + form.origin + '</p>' +
        '  <p>' + form.summary + '</p>' +
        '  <p class="vo-note">' + form.culturalNote + '</p>' +
        '</div>'
      );
    },

    renderVo: function (panel) {
      var self = this;
      var forms = global.HERITAGE_DATA.voForms.filter(function (f) {
        return self.voFilter === 'all' || f.type === self.voFilter;
      });
      if (this.voSelectedIdx >= forms.length) this.voSelectedIdx = 0;
      var selectedForm = forms[this.voSelectedIdx] || forms[0];

      var cardsHtml = forms
        .map(function (f, idx) {
          return (
            '<button type="button" class="vo-card' + (idx === self.voSelectedIdx ? ' is-selected' : '') + '" data-vo-idx="' + idx + '">' +
            '  <div class="vo-card-top">' +
            '    <span class="badge-warm">' +
            f.typeLabel +
            '</span>' +
            '    <span class="vo-origin">' +
            f.origin +
            '</span>' +
            '  </div>' +
            '  <h4>' +
            f.name +
            '</h4>' +
            '  <p>' +
            f.summary +
            '</p>' +
            '</button>'
          );
        })
        .join('');

      panel.innerHTML =
        '<div class="exp-header-row">' +
        '  <div>' +
        '    <span class="exp-kicker">Sản phẩm số ưu tiên: Thư viện Quyền thuật – Binh khí &amp; Bản đồ đất võ</span>' +
        '    <h3>Khám phá bài quyền và binh khí Võ cổ truyền Bình Định</h3>' +
        '  </div>' +
        '  <div class="exp-actions-mini">' +
        '    <button type="button" class="btn-mini" id="exp-vo-map">Xem vùng Tây Sơn trên bản đồ</button>' +
        '    <button type="button" class="btn-mini" id="exp-vo-detail">Hồ sơ 7 trường</button>' +
        '    <button type="button" class="btn-mini" id="exp-vo-qr">Mã QR</button>' +
        '  </div>' +
        '</div>' +
        '<div class="vo-filter-bar">' +
        '  <button type="button" class="filter-chip' +
        (this.voFilter === 'all' ? ' is-active' : '') +
        '" data-vo-filter="all">Tất cả (6)</button>' +
        '  <button type="button" class="filter-chip' +
        (this.voFilter === 'quyen-thuat' ? ' is-active' : '') +
        '" data-vo-filter="quyen-thuat">Quyền thuật (4)</button>' +
        '  <button type="button" class="filter-chip' +
        (this.voFilter === 'binh-khi' ? ' is-active' : '') +
        '" data-vo-filter="binh-khi">Binh khí (2)</button>' +
        '</div>' +
        '<div class="exp-grid">' +
        '  <div class="exp-main-col"><div class="vo-grid">' + cardsHtml + '</div></div>' +
        '  <div class="exp-media-col"><div class="vo-visual-stage">' + this.buildVoVisualSvg(selectedForm) + '</div></div>' +
        '</div>';

      panel.querySelectorAll('[data-vo-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          self.voSelectedIdx = parseInt(this.getAttribute('data-vo-idx'), 10);
          self.renderVo(panel);
        });
      });

      panel.querySelectorAll('[data-vo-filter]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          self.voFilter = this.getAttribute('data-vo-filter');
          self.voSelectedIdx = 0;
          self.renderVo(panel);
        });
      });
      var btnMap = document.getElementById('exp-vo-map');
      var btnD = document.getElementById('exp-vo-detail');
      var btnQ = document.getElementById('exp-vo-qr');
      if (btnMap) btnMap.addEventListener('click', function () { self.onFocusMap('vo-co-truyen'); });
      if (btnD) btnD.addEventListener('click', function () { self.onOpenDetail('vo-co-truyen'); });
      if (btnQ) btnQ.addEventListener('click', function () { self.onOpenQR('vo-co-truyen'); });
    }
  };

  global.HeritageExperiences = HeritageExperiences;
})(window);
