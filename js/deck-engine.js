/* ==========================================================================
   NORDIC FOREST & BRASS — DIRECT 22-SLIDE BENTO KEYNOTE ENGINE
   - Zero per-person intro/handoff overhead
   - Direct 22-Slide Flow:
       Slide 01: Cover & 5-Module Roadmap
       Slides 02–21: All 20 Core Technical Slides (Sections 1–5)
       Slide 22: Future Project Showcase (Auto-Looping) + Thank You & Q&A
   - Clickable Top Chapter Ribbon + Floating Bottom-Right Command Cluster
   ========================================================================== */

(function () {
  var Data = window.AUTO_DECK && window.AUTO_DECK.Data;
  var Diagrams = window.AUTO_DECK && window.AUTO_DECK.Diagrams;
  if (!Data || !Diagrams) return;

  var CONFIG = Data.config;
  var fallbackRegistry = {};
  var fallbackSeq = 0;

  window.AUTO_DECK.applyFallback = function (imgEl, key) {
    if (!imgEl || !imgEl.parentNode) return;
    var svgMarkup = fallbackRegistry[key];
    if (svgMarkup) {
      imgEl.parentNode.innerHTML = svgMarkup;
    }
  };

  function registerImg(src, alt, fallbackSvg) {
    var key = 'fb_' + (++fallbackSeq);
    fallbackRegistry[key] = fallbackSvg;
    return (
      '<img src="' +
      escapeAttr(src) +
      '" alt="' +
      escapeAttr(alt) +
      '" onerror="window.AUTO_DECK.applyFallback(this,\'' +
      key +
      '\')" />'
    );
  }

  function escapeAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  /* ------------------------------------------------------------------------
     BUILD DIRECT 22-SLIDE DECK (Cover + 20 Tech + 1 Future Finale = 22)
     ------------------------------------------------------------------------ */
  var DECK = [];
  var CHAPTERS = [];
  var sectionStartIndexMap = {};

  function buildDeck() {
    DECK = [];
    CHAPTERS = [];
    sectionStartIndexMap = {};

    /* Slide 01 / 22: Cover */
    CHAPTERS.push({ key: 'cover', label: 'Cover', startIndex: 0 });
    DECK.push({
      type: 'cover',
      chapterKey: 'cover',
      group: 'Cover Keynote',
      folio: '01 / 22',
      section: 'COVER',
      chapterTitle: 'Cover & 5-Module Curriculum Roadmap',
      title: CONFIG.programTitle
    });

    /* Slides 02–21 / 22: 20 Technical Slides directly grouped into 5 Sections */
    CONFIG.sections.forEach(function (sec) {
      var chKey = 'sec' + sec.id;
      sectionStartIndexMap[sec.id] = DECK.length;
      CHAPTERS.push({
        key: chKey,
        label: sec.ribbon,
        startIndex: DECK.length
      });

      Data.technicalSlides.forEach(function (ts) {
        if (ts.memberId === sec.id) {
          var deckNo = DECK.length + 1; /* 2..21 */
          DECK.push({
            type: 'technical',
            chapterKey: chKey,
            group: 'Section ' + sec.code + ' — ' + sec.title,
            folio: pad2(deckNo) + ' / 22',
            section: ts.sectionLabel,
            chapterTitle: ts.title,
            title: ts.title,
            deckNo: deckNo,
            tech: ts
          });
        }
      });
    });

    /* Slide 22 / 22: Future Project Showcase + Thank You & Q&A */
    CHAPTERS.push({ key: 'future', label: 'Project', startIndex: DECK.length });
    DECK.push({
      type: 'future',
      chapterKey: 'future',
      group: 'Future Unique Project & Q&A',
      folio: '22 / 22',
      section: Data.futureSlide.sectionLabel,
      chapterTitle: 'Future Project Showcase & Q&A',
      title: Data.futureSlide.title,
      future: Data.futureSlide
    });
  }

  /* ------------------------------------------------------------------------
     BENTO SLIDE RENDERERS
     ------------------------------------------------------------------------ */

  function renderTheoryBento(block, idx) {
    var tagCls = block.tagStyle === 'olive' ? 'bento-tag emerald' : 'bento-tag';
    var body = '';

    if (block.type === 'bullets') {
      var ulCls = block.bulletStyle === 'olive' ? 'bento-bullets emerald-dots' : 'bento-bullets';
      body =
        '<ul class="' +
        ulCls +
        '">' +
        block.items
          .map(function (it) {
            return '<li>' + it + '</li>';
          })
          .join('') +
        '</ul>';
    } else if (block.type === 'table') {
      body =
        '<table class="spec-table"><thead><tr>' +
        block.headers
          .map(function (h) {
            return '<th>' + h + '</th>';
          })
          .join('') +
        '</tr></thead><tbody>' +
        block.rows
          .map(function (row) {
            return (
              '<tr>' +
              row
                .map(function (cell) {
                  return '<td>' + cell + '</td>';
                })
                .join('') +
              '</tr>'
            );
          })
          .join('') +
        '</tbody></table>';
    } else if (block.type === 'formula') {
      body =
        '<div class="formula-banner">' +
          '<span class="formula-math">' + block.math + '</span>' +
          '<span class="formula-note">' + block.note + '</span>' +
        '</div>';
    }

    return (
      '<section class="bento-tile bento-anim" style="--b-idx:' + idx + '">' +
        '<h3 class="theory-card-head">' +
          '<span class="' + tagCls + '">' + block.tag + '</span>' +
          '<span>' + block.title + '</span>' +
        '</h3>' +
        body +
      '</section>'
    );
  }

  function renderCoverSlide(dirClass) {
    var logoImg = registerImg(CONFIG.instituteLogo, CONFIG.instituteName, Diagrams.instituteLogoSVG());
    var moduleCardsHtml = CONFIG.sections
      .map(function (sec, i) {
        return (
          '<button type="button" class="bento-module-card bento-anim" style="--b-idx:' + (i + 2) + '" data-jump-section="' + sec.id + '">' +
            '<div class="module-card-head">' +
              '<span class="module-num-pill">SECTION ' + sec.code + '</span>' +
              '<span class="module-range">' + escapeAttr(sec.range) + '</span>' +
            '</div>' +
            '<div class="module-card-title">' + escapeAttr(sec.title) + '</div>' +
            '<div class="module-card-desc">' + escapeAttr(sec.summary) + '</div>' +
          '</button>'
        );
      })
      .join('');

    return (
      '<section class="bento-slide ' + dirClass + '">' +
        '<div class="cover-bento-top">' +
          '<div class="bento-tile cover-hero-tile bento-anim" style="--b-idx:0">' +
            '<div class="cover-inst-pill">' +
              '<div class="cover-crest-box">' + logoImg + '</div>' +
              '<div>' +
                '<p class="cover-inst-title">' + escapeAttr(CONFIG.instituteName) + '</p>' +
                '<p class="cover-dept-sub">' + escapeAttr(CONFIG.department) + '</p>' +
              '</div>' +
            '</div>' +
            '<h1 class="cover-h1">Electrical &amp; <span class="brass-word">Industrial Automation</span></h1>' +
            '<p class="cover-desc">' + escapeAttr(CONFIG.programSubtitle) + '</p>' +
          '</div>' +

          '<aside class="bento-tile bento-tile-sage cover-launch-tile bento-anim" style="--b-idx:1">' +
            '<div class="launch-stats-grid">' +
              '<div class="launch-stat-box"><div class="launch-stat-num">22</div><div class="launch-stat-lbl">Total Slides</div></div>' +
              '<div class="launch-stat-box"><div class="launch-stat-num">05</div><div class="launch-stat-lbl">Core Modules</div></div>' +
              '<div class="launch-stat-box"><div class="launch-stat-num">3 Mo</div><div class="launch-stat-lbl">Attachment</div></div>' +
              '<div class="launch-stat-box"><div class="launch-stat-num">IEC</div><div class="launch-stat-lbl">Live SVGs</div></div>' +
            '</div>' +
            '<button type="button" class="btn-start-bento" data-action="next">' +
              '<span>Start Presentation (01 / 22)</span>' +
              '<svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '</button>' +
          '</aside>' +
        '</div>' +

        '<div class="cover-team-bar bento-anim" style="--b-idx:2">' +
          '<span class="cover-team-eyebrow">CURRICULUM ROADMAP · 21 CONTENT SLIDES + COVER</span>' +
          '<span class="cover-team-tip">Click any module card to jump directly to that section</span>' +
        '</div>' +
        '<div class="bento-member-row">' + moduleCardsHtml + '</div>' +
      '</section>'
    );
  }

  function renderTechnicalSlide(slide, dirClass) {
    var t = slide.tech;
    var leftHtml = t.leftBlocks
      .map(function (blk, idx) {
        return renderTheoryBento(blk, idx + 1);
      })
      .join('');
    var diagramHtml = Diagrams.render(t.diagramId);
    var flipClass = slide.deckNo % 2 === 1 ? ' flip-bento' : '';

    return (
      '<section class="bento-slide ' + dirClass + '">' +
        '<div class="bento-tile slide-title-tile title-with-badges bento-anim" style="--b-idx:0">' +
          '<div>' +
            '<div class="title-eyebrow-row">' +
              '<span class="pill-emerald">' + escapeAttr(t.sectionLabel) + '</span>' +
              '<span class="pill-brass">SLIDE ' + pad2(slide.deckNo) + ' / 22</span>' +
            '</div>' +
            '<h1 class="bento-h1">' + escapeAttr(t.title) + '</h1>' +
            '<p class="bento-sub">' + escapeAttr(t.subtitle) + '</p>' +
          '</div>' +
        '</div>' +

        '<div class="tech-bento-body' + flipClass + '">' +
          '<div class="tech-theory-col">' + leftHtml + '</div>' +
          '<div class="tech-diagram-col bento-anim" style="--b-idx:2">' + diagramHtml + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function buildKpiMarkup(mode) {
    var cards = mode.metrics
      .map(function (m) {
        var toneCls = m.tone === 'olive' ? 'emerald' : 'brass';
        return (
          '<div class="kpi-bento-card">' +
            '<div class="kpi-val ' + toneCls + '">' + escapeAttr(m.val) + '</div>' +
            '<div class="kpi-lbl">' + escapeAttr(m.lbl) + '</div>' +
          '</div>'
        );
      })
      .join('');
    return (
      '<div class="kpi-mode-tile">' +
        '<div class="kpi-mode-eyebrow">' + escapeAttr(mode.eyebrow) + '</div>' +
        '<div class="kpi-mode-title">' + escapeAttr(mode.name) + '</div>' +
      '</div>' +
      '<div class="kpi-grid-2x2">' + cards + '</div>'
    );
  }

  function renderFutureSlide(slide, dirClass) {
    var f = slide.future;
    var bulletsHtml = f.highlights
      .map(function (it) {
        return '<li>' + it + '</li>';
      })
      .join('');

    return (
      '<section class="bento-slide ' + dirClass + '">' +
        '<div class="bento-tile slide-title-tile title-with-badges bento-anim" style="--b-idx:0">' +
          '<div>' +
            '<div class="title-eyebrow-row">' +
              '<span class="pill-emerald">' + escapeAttr(f.sectionLabel) + '</span>' +
              '<span class="pill-brass">SLIDE 22 / 22 · FINALE</span>' +
            '</div>' +
            '<h1 class="bento-h1">' + escapeAttr(f.title) + '</h1>' +
            '<p class="bento-sub">' + escapeAttr(f.subtitle) + '</p>' +
          '</div>' +
        '</div>' +

        '<div class="showcase-bento">' +
          '<div class="bento-anim" style="--b-idx:1;display:flex;flex-direction:column">' +
            Diagrams.render(f.diagramId) +
          '</div>' +
          '<div class="kpi-bento-stack bento-anim" style="--b-idx:2">' +
            '<div class="bento-tile" style="padding:14px 18px">' +
              '<h3 class="theory-card-head" style="margin-bottom:7px"><span class="bento-tag">GOALS</span><span>System Highlights</span></h3>' +
              '<ul class="bento-bullets compact-bullets">' + bulletsHtml + '</ul>' +
            '</div>' +
            '<div id="showcase-kpi-panel" class="kpi-bento-stack">' +
              buildKpiMarkup(f.kpiModes[0]) +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="thankyou-bento bento-anim" style="--b-idx:3">' +
          '<div>' +
            '<h2 class="thankyou-h2">Thank You — Questions &amp; Technical Q&amp;A</h2>' +
            '<p class="thankyou-sub">' + escapeAttr(CONFIG.instituteName) + ' · ' + escapeAttr(CONFIG.department) + ' · ' + escapeAttr(CONFIG.sessionTag) + '</p>' +
          '</div>' +
          '<span class="pill-brass">END OF PRESENTATION (22 / 22)</span>' +
        '</div>' +
      '</section>'
    );
  }

  /* ------------------------------------------------------------------------
     STATE, CHAPTER RIBBON, AUTO-CYCLE ENGINE & EVENTS
     ------------------------------------------------------------------------ */

  var currentIndex = 0;
  var activeCycleTimer = null;

  var dom = {
    stage: document.getElementById('deck-stage'),
    progressFill: document.getElementById('top-progress-fill'),
    logo: document.getElementById('masthead-logo'),
    institute: document.getElementById('masthead-institute'),
    dept: document.getElementById('masthead-dept'),
    chapterRibbon: document.getElementById('chapter-ribbon'),
    folio: document.getElementById('masthead-folio'),
    chapterTitle: document.getElementById('footer-chapter-title'),
    counterCurrent: document.getElementById('counter-current'),
    counterTotal: document.getElementById('counter-total'),
    btnPrev: document.getElementById('btn-prev'),
    btnNext: document.getElementById('btn-next'),
    btnHome: document.getElementById('btn-home'),
    btnOverview: document.getElementById('btn-overview'),
    btnCounterOverview: document.getElementById('btn-counter-overview'),
    btnCloseOverview: document.getElementById('btn-close-overview'),
    overviewBackdrop: document.getElementById('overview-backdrop'),
    overviewModal: document.getElementById('overview-modal'),
    overviewGrid: document.getElementById('overview-grid'),
    btnFullscreen: document.getElementById('btn-fullscreen')
  };

  function initHeader() {
    dom.logo.innerHTML = registerImg(CONFIG.instituteLogo, CONFIG.instituteName, Diagrams.instituteLogoSVG());
    dom.institute.textContent = CONFIG.instituteName;
    dom.dept.textContent = CONFIG.department;
    document.title = CONFIG.programTitle + ' — ' + CONFIG.instituteName;

    dom.chapterRibbon.innerHTML = CHAPTERS.map(function (ch) {
      return (
        '<button type="button" class="ribbon-pill" data-chapter-key="' +
        escapeAttr(ch.key) +
        '" data-jump-idx="' +
        ch.startIndex +
        '">' +
        escapeAttr(ch.label) +
        '</button>'
      );
    }).join('');
    dom.counterTotal.textContent = pad2(DECK.length);
  }

  function updateChrome() {
    var slide = DECK[currentIndex];
    dom.folio.textContent = slide.folio;
    dom.chapterTitle.textContent = slide.chapterTitle;
    dom.counterCurrent.textContent = pad2(currentIndex + 1);
    dom.btnPrev.disabled = currentIndex === 0;
    dom.btnNext.disabled = currentIndex === DECK.length - 1;

    var pct = DECK.length > 1 ? ((currentIndex + 1) / DECK.length) * 100 : 100;
    dom.progressFill.style.width = pct.toFixed(1) + '%';

    var pills = dom.chapterRibbon.querySelectorAll('.ribbon-pill');
    for (var i = 0; i < pills.length; i++) {
      pills[i].classList.toggle('active', pills[i].getAttribute('data-chapter-key') === slide.chapterKey);
    }
  }

  function stopDiagramCycle() {
    if (activeCycleTimer) {
      clearInterval(activeCycleTimer);
      activeCycleTimer = null;
    }
  }

  function startDiagramCycle(slide) {
    stopDiagramCycle();
    var frame = dom.stage.querySelector('[data-auto-cycle="true"]');
    if (!frame) return;

    var count = parseInt(frame.getAttribute('data-stage-count'), 10) || 1;
    if (count <= 1) return;

    var cycleMs = parseInt(frame.getAttribute('data-cycle-ms'), 10) || 3900;
    var captions = [];
    try {
      captions = JSON.parse(frame.getAttribute('data-stage-captions') || '[]');
    } catch (e) {
      captions = [];
    }

    var stageIdx = 0;
    var captionEl = frame.querySelector('.caption-pill');
    var dots = frame.querySelectorAll('.stage-dot');
    var kpiPanel = document.getElementById('showcase-kpi-panel');

    activeCycleTimer = setInterval(function () {
      stageIdx = (stageIdx + 1) % count;
      frame.setAttribute('data-stage', String(stageIdx));

      if (captionEl && captions[stageIdx]) {
        captionEl.textContent = captions[stageIdx];
      }
      for (var d = 0; d < dots.length; d++) {
        dots[d].classList.toggle('active', d === stageIdx);
      }

      if (slide.type === 'future' && kpiPanel && slide.future.kpiModes[stageIdx]) {
        kpiPanel.innerHTML = buildKpiMarkup(slide.future.kpiModes[stageIdx]);
      }
    }, cycleMs);
  }

  function renderSlide(index, direction) {
    if (index < 0 || index >= DECK.length) return;
    currentIndex = index;
    var slide = DECK[currentIndex];
    var dirClass = direction === 'backward' ? 'zoom-backward' : 'zoom-forward';

    var html = '';
    if (slide.type === 'cover') html = renderCoverSlide(dirClass);
    else if (slide.type === 'technical') html = renderTechnicalSlide(slide, dirClass);
    else if (slide.type === 'future') html = renderFutureSlide(slide, dirClass);

    dom.stage.innerHTML = html;
    dom.stage.scrollTop = 0;
    updateChrome();
    startDiagramCycle(slide);
  }

  function goNext() {
    if (currentIndex < DECK.length - 1) renderSlide(currentIndex + 1, 'forward');
  }

  function goPrev() {
    if (currentIndex > 0) renderSlide(currentIndex - 1, 'backward');
  }

  function goTo(idx) {
    if (idx === currentIndex || idx < 0 || idx >= DECK.length) return;
    renderSlide(idx, idx > currentIndex ? 'forward' : 'backward');
  }

  function openOverview() {
    var groupsOrder = [];
    var groupsMap = {};
    DECK.forEach(function (s, idx) {
      if (!groupsMap[s.group]) {
        groupsMap[s.group] = [];
        groupsOrder.push(s.group);
      }
      groupsMap[s.group].push({ slide: s, idx: idx });
    });

    dom.overviewGrid.innerHTML = groupsOrder
      .map(function (gName) {
        var cards = groupsMap[gName]
          .map(function (entry) {
            var isCurr = entry.idx === currentIndex;
            return (
              '<button type="button" class="ov-card' +
              (isCurr ? ' current' : '') +
              '" data-ov-jump="' +
              entry.idx +
              '">' +
                '<div class="ov-card-top"><span>SLIDE ' + pad2(entry.idx + 1) + '</span><span>' + escapeAttr(entry.slide.folio) + '</span></div>' +
                '<div class="ov-card-title">' + escapeAttr(entry.slide.title) + '</div>' +
                '<div class="ov-card-meta">' + escapeAttr(entry.slide.section) + '</div>' +
              '</button>'
            );
          })
          .join('');
        return '<div><h3 class="ov-group-title">' + escapeAttr(gName) + '</h3><div class="ov-grid">' + cards + '</div></div>';
      })
      .join('');

    dom.overviewModal.hidden = false;
  }

  function closeOverview() {
    dom.overviewModal.hidden = true;
    dom.stage.focus();
  }

  function toggleFullscreen() {
    var enterIcon = dom.btnFullscreen.querySelector('.icon-fs-enter');
    var exitIcon = dom.btnFullscreen.querySelector('.icon-fs-exit');
    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(function () {});
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
    setTimeout(function () {
      var active = Boolean(document.fullscreenElement);
      if (enterIcon) enterIcon.hidden = active;
      if (exitIcon) exitIcon.hidden = !active;
    }, 120);
  }

  function bindEvents() {
    dom.btnPrev.addEventListener('click', goPrev);
    dom.btnNext.addEventListener('click', goNext);
    dom.btnHome.addEventListener('click', function () { goTo(0); });
    dom.btnOverview.addEventListener('click', openOverview);
    dom.btnCounterOverview.addEventListener('click', openOverview);
    dom.btnCloseOverview.addEventListener('click', closeOverview);
    dom.overviewBackdrop.addEventListener('click', closeOverview);
    dom.btnFullscreen.addEventListener('click', toggleFullscreen);

    document.addEventListener('fullscreenchange', function () {
      var active = Boolean(document.fullscreenElement);
      var enterIcon = dom.btnFullscreen.querySelector('.icon-fs-enter');
      var exitIcon = dom.btnFullscreen.querySelector('.icon-fs-exit');
      if (enterIcon) enterIcon.hidden = active;
      if (exitIcon) exitIcon.hidden = !active;
    });

    dom.chapterRibbon.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-jump-idx]');
      if (!btn) return;
      goTo(parseInt(btn.getAttribute('data-jump-idx'), 10));
    });

    dom.stage.addEventListener('click', function (e) {
      var nextTrigger = e.target.closest('[data-action="next"]');
      if (nextTrigger) {
        goNext();
        return;
      }
      var secCard = e.target.closest('[data-jump-section]');
      if (secCard) {
        var sId = parseInt(secCard.getAttribute('data-jump-section'), 10);
        if (typeof sectionStartIndexMap[sId] === 'number') {
          goTo(sectionStartIndexMap[sId]);
        }
      }
    });

    dom.overviewGrid.addEventListener('click', function (e) {
      var card = e.target.closest('[data-ov-jump]');
      if (!card) return;
      var targetIdx = parseInt(card.getAttribute('data-ov-jump'), 10);
      closeOverview();
      goTo(targetIdx);
    });

    document.addEventListener('keydown', function (e) {
      var modalOpen = !dom.overviewModal.hidden;
      if (e.key === 'Escape' && modalOpen) {
        e.preventDefault();
        closeOverview();
        return;
      }
      if (e.key === 'g' || e.key === 'G' || e.key === 'o' || e.key === 'O') {
        e.preventDefault();
        if (modalOpen) closeOverview();
        else openOverview();
        return;
      }
      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
        return;
      }
      if (modalOpen) return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === ' ') {
        if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
        e.preventDefault();
        if (e.shiftKey) goPrev();
        else goNext();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(DECK.length - 1);
      }
    });

    var touchStartX = 0;
    var touchStartY = 0;
    dom.stage.addEventListener(
      'touchstart',
      function (e) {
        if (!e.touches || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    dom.stage.addEventListener(
      'touchend',
      function (e) {
        if (!e.changedTouches || e.changedTouches.length !== 1) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.35) {
          if (dx < 0) goNext();
          else goPrev();
        }
      },
      { passive: true }
    );
  }

  buildDeck();
  initHeader();
  bindEvents();
  renderSlide(0, 'forward');
})();
