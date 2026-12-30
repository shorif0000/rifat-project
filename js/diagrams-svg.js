/* ==========================================================================
   AUTO-ANIMATED IEC & PLC SCHEMATIC SVG LIBRARY
   - Dedicated Dark Graphite Frame (#11161F) for classroom projector clarity
   - Strict zero-overlap geometry (rung spacing >= 56px, crisp JetBrains Mono)
   - Calm continuous auto-looping animations (NO click simulators or sliders)
   ========================================================================== */

(function () {
  window.AUTO_DECK = window.AUTO_DECK || {};

  function wrapSchematic(opts) {
    var stagesJson = JSON.stringify(opts.captions).replace(/"/g, '&quot;');
    var dots = opts.captions
      .map(function (_, i) {
        return '<span class="stage-dot' + (i === 0 ? ' active' : '') + '"></span>';
      })
      .join('');

    return (
      '<div class="schematic-frame" data-auto-cycle="true" data-stage="0" data-stage-count="' +
      opts.captions.length +
      '" data-stage-captions="' +
      stagesJson +
      '" data-cycle-ms="' +
      (opts.cycleMs || 3900) +
      '">' +
        '<div class="schematic-topbar">' +
          '<span class="schematic-title"><span class="live-dot"></span>' + opts.title + '</span>' +
          '<span class="schematic-std">' + (opts.standard || 'IEC 60617') + '</span>' +
        '</div>' +
        '<div class="schematic-svg-wrap">' + opts.svg + '</div>' +
        '<div class="schematic-caption-bar">' +
          '<span class="caption-pill">' + opts.captions[0] + '</span>' +
          '<div class="stage-dots">' + dots + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------------
     FALLBACK GRAPHICS (Institute Emblem, Portraits, Topic Hardware Panels)
     ------------------------------------------------------------------------ */

  function instituteLogoSVG() {
    return (
      '<svg viewBox="0 0 64 64" width="100%" height="100%" fill="none" aria-label="Electrical Technology Emblem">' +
        '<rect x="3" y="3" width="58" height="58" rx="12" fill="#07120F"/>' +
        '<circle cx="32" cy="32" r="21" stroke="#EAB308" stroke-width="2.4" stroke-dasharray="6 4"/>' +
        '<circle cx="32" cy="32" r="14" stroke="#10B981" stroke-width="1.6" opacity="0.7"/>' +
        '<path d="M35 15L22 34h10l-3 15 13-19H32l3-15z" fill="#FACC15" stroke="#ECFDF5" stroke-width="1.1" stroke-linejoin="round"/>' +
      '</svg>'
    );
  }

  function memberPortraitSVG(num, name) {
    var initials = (name || 'M' + num)
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(function (w) { return w[0].toUpperCase(); })
      .join('');
    return (
      '<svg viewBox="0 0 240 250" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-label="Presenter Portrait">' +
        '<defs>' +
          '<linearGradient id="pbg' + num + '" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="#14322A"/>' +
            '<stop offset="100%" stop-color="#071410"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect width="240" height="250" fill="url(#pbg' + num + ')"/>' +
        '<circle cx="120" cy="96" r="42" fill="#1D453A" stroke="#EAB308" stroke-width="2.5"/>' +
        '<path d="M46 245c8-48 36-74 74-74s66 26 74 74" fill="#17382F" stroke="#10B981" stroke-width="2"/>' +
        '<text x="120" y="106" text-anchor="middle" fill="#F2FAF6" font-family="Outfit, sans-serif" font-size="30" font-weight="800">' + initials + '</text>' +
        '<rect x="64" y="198" width="112" height="26" rx="13" fill="#EAB308"/>' +
        '<text x="120" y="215" text-anchor="middle" fill="#07120F" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="800">PRESENTER 0' + num + '</text>' +
      '</svg>'
    );
  }

  function hardwareFallbackSVG(topicNum) {
    if (topicNum === 1) {
      return (
        '<svg viewBox="0 0 540 340" width="100%" height="100%" fill="none">' +
          '<rect width="540" height="340" fill="#11161F"/>' +
          '<rect x="48" y="34" width="444" height="272" rx="12" fill="#1A2232" stroke="#334155" stroke-width="2"/>' +
          '<rect x="66" y="54" width="408" height="28" rx="5" fill="#253047"/>' +
          '<text x="270" y="72" text-anchor="middle" class="svg-label-accent">DOMESTIC DISTRIBUTION BOARD (230V AC · 50Hz)</text>' +
          '<line x1="76" y1="158" x2="464" y2="158" stroke="#64748B" stroke-width="6"/>' +
          '<rect x="86" y="104" width="66" height="108" rx="6" fill="#0F172A" stroke="#F59E0B" stroke-width="2"/>' +
          '<rect x="104" y="138" width="30" height="24" rx="3" fill="#C2410C"/>' +
          '<text x="119" y="124" text-anchor="middle" class="svg-label-sm">MAIN</text>' +
          '<text x="119" y="198" text-anchor="middle" class="svg-label-sm">40A DP</text>' +
          '<rect x="166" y="104" width="76" height="108" rx="6" fill="#0F172A" stroke="#34D399" stroke-width="2"/>' +
          '<rect x="184" y="138" width="40" height="22" rx="3" fill="#10B981"/>' +
          '<circle cx="224" cy="120" r="6" fill="#F59E0B"/>' +
          '<text x="200" y="124" text-anchor="middle" class="svg-label-sm">RCCB</text>' +
          '<text x="204" y="198" text-anchor="middle" class="svg-label-sm">30mA</text>' +
          '<rect x="260" y="108" width="42" height="100" rx="5" fill="#0F172A" stroke="#38BDF8" stroke-width="1.8"/>' +
          '<rect x="272" y="142" width="18" height="22" rx="2" fill="#38BDF8"/>' +
          '<text x="281" y="196" text-anchor="middle" class="svg-label-sm">6A</text>' +
          '<rect x="310" y="108" width="42" height="100" rx="5" fill="#0F172A" stroke="#38BDF8" stroke-width="1.8"/>' +
          '<rect x="322" y="142" width="18" height="22" rx="2" fill="#38BDF8"/>' +
          '<text x="331" y="196" text-anchor="middle" class="svg-label-sm">10A</text>' +
          '<rect x="360" y="108" width="42" height="100" rx="5" fill="#0F172A" stroke="#38BDF8" stroke-width="1.8"/>' +
          '<rect x="372" y="142" width="18" height="22" rx="2" fill="#38BDF8"/>' +
          '<text x="381" y="196" text-anchor="middle" class="svg-label-sm">16A</text>' +
          '<rect x="410" y="108" width="42" height="100" rx="5" fill="#0F172A" stroke="#38BDF8" stroke-width="1.8"/>' +
          '<rect x="422" y="142" width="18" height="22" rx="2" fill="#38BDF8"/>' +
          '<text x="431" y="196" text-anchor="middle" class="svg-label-sm">20A</text>' +
          '<rect x="86" y="238" width="170" height="32" rx="5" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5"/>' +
          '<text x="171" y="259" text-anchor="middle" class="svg-label-sm">NEUTRAL BUSBAR (BLUE)</text>' +
          '<rect x="284" y="238" width="168" height="32" rx="5" fill="#1E293B" stroke="#4ADE80" stroke-width="1.5"/>' +
          '<text x="368" y="259" text-anchor="middle" class="svg-label-sm">EARTH BAR (PE &lt; 2Ω)</text>' +
        '</svg>'
      );
    }
    if (topicNum === 2) {
      return (
        '<svg viewBox="0 0 540 340" width="100%" height="100%" fill="none">' +
          '<rect width="540" height="340" fill="#11161F"/>' +
          '<rect x="40" y="34" width="210" height="270" rx="10" fill="#1A2232" stroke="#334155" stroke-width="2"/>' +
          '<text x="145" y="60" text-anchor="middle" class="svg-label-accent">MAGNETIC CONTACTOR + OLR</text>' +
          '<rect x="76" y="80" width="138" height="114" rx="8" fill="#0F172A" stroke="#F59E0B" stroke-width="2"/>' +
          '<text x="145" y="106" text-anchor="middle" class="svg-label">L1 · L2 · L3</text>' +
          '<rect x="114" y="122" width="62" height="34" rx="4" fill="#1E293B" stroke="#94A3B8"/>' +
          '<text x="145" y="143" text-anchor="middle" class="svg-label-accent">KM1</text>' +
          '<text x="145" y="182" text-anchor="middle" class="svg-label-sm">T1 · T2 · T3 | 13-14</text>' +
          '<rect x="86" y="206" width="118" height="76" rx="7" fill="#0F172A" stroke="#FB7185" stroke-width="2"/>' +
          '<text x="145" y="232" text-anchor="middle" class="svg-label">THERMAL OLR</text>' +
          '<circle cx="118" cy="256" r="10" fill="#38BDF8"/>' +
          '<circle cx="172" cy="256" r="10" fill="#FB7185"/>' +
          '<text x="145" y="276" text-anchor="middle" class="svg-label-sm">95-96 NC · 97-98 NO</text>' +
          '<path d="M214 140 H300" stroke="#F59E0B" stroke-width="3" stroke-dasharray="8 6" class="svg-wire-live always"/>' +
          '<rect x="300" y="96" width="176" height="150" rx="18" fill="#1A2232" stroke="#34D399" stroke-width="2.2"/>' +
          '<line x1="322" y1="120" x2="454" y2="120" stroke="#334155" stroke-width="6"/>' +
          '<line x1="322" y1="142" x2="454" y2="142" stroke="#334155" stroke-width="6"/>' +
          '<line x1="322" y1="164" x2="454" y2="164" stroke="#334155" stroke-width="6"/>' +
          '<line x1="322" y1="186" x2="454" y2="186" stroke="#334155" stroke-width="6"/>' +
          '<line x1="322" y1="208" x2="454" y2="208" stroke="#334155" stroke-width="6"/>' +
          '<rect x="352" y="64" width="72" height="34" rx="5" fill="#0F172A" stroke="#F59E0B" stroke-width="1.8"/>' +
          '<text x="388" y="85" text-anchor="middle" class="svg-label-sm">U1-W2</text>' +
          '<rect x="476" y="156" width="34" height="30" rx="4" fill="#94A3B8"/>' +
          '<text x="388" y="274" text-anchor="middle" class="svg-label-accent">3-PHASE INDUCTION MOTOR</text>' +
          '<text x="388" y="294" text-anchor="middle" class="svg-label-sm">400V AC · 50Hz · Y/Δ</text>' +
        '</svg>'
      );
    }
    if (topicNum === 3) {
      return (
        '<svg viewBox="0 0 540 340" width="100%" height="100%" fill="none">' +
          '<rect width="540" height="340" fill="#11161F"/>' +
          '<rect x="42" y="38" width="456" height="264" rx="12" fill="#1A2232" stroke="#334155" stroke-width="2"/>' +
          '<text x="270" y="68" text-anchor="middle" class="svg-label-accent">RELAY LOGIC BANK &amp; AUTOMATIC TRANSFER SWITCH</text>' +
          '<rect x="70" y="92" width="110" height="142" rx="8" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/>' +
          '<text x="125" y="118" text-anchor="middle" class="svg-label">RELAY R1</text>' +
          '<rect x="92" y="132" width="66" height="58" rx="6" fill="#1E293B" stroke="#38BDF8"/>' +
          '<text x="125" y="166" text-anchor="middle" class="svg-label-sm">8-PIN</text>' +
          '<text x="125" y="216" text-anchor="middle" class="svg-label-sm">COM/NO/NC</text>' +
          '<rect x="214" y="92" width="110" height="142" rx="8" fill="#0F172A" stroke="#F59E0B" stroke-width="2"/>' +
          '<text x="269" y="118" text-anchor="middle" class="svg-label">ATS CORE</text>' +
          '<circle cx="269" cy="162" r="28" fill="#1E293B" stroke="#F59E0B" stroke-width="2"/>' +
          '<path d="M255 162h28M269 148v28" stroke="#F59E0B" stroke-width="2.5"/>' +
          '<text x="269" y="216" text-anchor="middle" class="svg-label-sm">GRID ↔ GEN</text>' +
          '<rect x="358" y="92" width="110" height="142" rx="8" fill="#0F172A" stroke="#34D399" stroke-width="2"/>' +
          '<text x="413" y="118" text-anchor="middle" class="svg-label">INTERLOCK</text>' +
          '<rect x="380" y="136" width="66" height="50" rx="6" fill="#1E293B" stroke="#34D399"/>' +
          '<text x="413" y="166" text-anchor="middle" class="svg-label-sm">NC LOCK</text>' +
          '<text x="413" y="216" text-anchor="middle" class="svg-label-sm">ZERO COLLISION</text>' +
          '<line x1="180" y1="162" x2="214" y2="162" class="svg-wire-live always"/>' +
          '<line x1="324" y1="162" x2="358" y2="162" class="svg-wire-live green always"/>' +
          '<text x="270" y="274" text-anchor="middle" class="svg-label-sm">SELF-HOLDING · PRIORITY LOGIC · AUTO CHANGEOVER</text>' +
        '</svg>'
      );
    }
    if (topicNum === 4) {
      return (
        '<svg viewBox="0 0 540 340" width="100%" height="100%" fill="none">' +
          '<rect width="540" height="340" fill="#11161F"/>' +
          '<rect x="40" y="42" width="144" height="256" rx="10" fill="#1A2232" stroke="#F59E0B" stroke-width="2"/>' +
          '<text x="112" y="70" text-anchor="middle" class="svg-label-accent">H3Y-4 TIMER</text>' +
          '<circle cx="112" cy="146" r="44" fill="#0F172A" stroke="#F59E0B" stroke-width="2"/>' +
          '<line x1="112" y1="146" x2="136" y2="124" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>' +
          '<text x="112" y="220" text-anchor="middle" class="svg-label-sm">14-PIN BASE</text>' +
          '<text x="112" y="242" text-anchor="middle" class="svg-label-sm">COIL 13-14</text>' +
          '<rect x="200" y="42" width="138" height="256" rx="10" fill="#1A2232" stroke="#38BDF8" stroke-width="2"/>' +
          '<text x="269" y="70" text-anchor="middle" class="svg-label">COUNTER</text>' +
          '<rect x="220" y="96" width="98" height="44" rx="6" fill="#090E16" stroke="#38BDF8"/>' +
          '<text x="269" y="126" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="24" font-weight="700">0010</text>' +
          '<text x="269" y="176" text-anchor="middle" class="svg-label-sm">8-PIN SOCKET</text>' +
          '<text x="269" y="200" text-anchor="middle" class="svg-label-sm">+ NPN SENSOR</text>' +
          '<rect x="354" y="42" width="146" height="256" rx="10" fill="#1A2232" stroke="#34D399" stroke-width="2"/>' +
          '<text x="427" y="70" text-anchor="middle" class="svg-label-accent">VFD DRIVE</text>' +
          '<rect x="378" y="92" width="98" height="44" rx="6" fill="#090E16" stroke="#34D399"/>' +
          '<text x="427" y="122" text-anchor="middle" fill="#F59E0B" font-family="JetBrains Mono, monospace" font-size="22" font-weight="700">42.5 Hz</text>' +
          '<circle cx="427" cy="186" r="24" fill="#0F172A" stroke="#94A3B8" stroke-width="2"/>' +
          '<text x="427" y="191" text-anchor="middle" class="svg-label-sm">RUN</text>' +
          '<text x="427" y="252" text-anchor="middle" class="svg-label-sm">PWM · V/f LAW</text>' +
        '</svg>'
      );
    }
    return (
      '<svg viewBox="0 0 540 340" width="100%" height="100%" fill="none">' +
        '<rect width="540" height="340" fill="#11161F"/>' +
        '<rect x="38" y="54" width="212" height="232" rx="10" fill="#1A2232" stroke="#38BDF8" stroke-width="2"/>' +
        '<text x="144" y="82" text-anchor="middle" class="svg-label-accent">SIEMENS S7-1200 CPU</text>' +
        '<rect x="58" y="98" width="172" height="34" rx="4" fill="#0F172A" stroke="#334155"/>' +
        '<text x="144" y="120" text-anchor="middle" class="svg-label-sm">DI %I0.0 — %I1.5</text>' +
        '<circle cx="82" cy="162" r="6" fill="#34D399"/>' +
        '<circle cx="104" cy="162" r="6" fill="#F59E0B"/>' +
        '<circle cx="126" cy="162" r="6" fill="#475569"/>' +
        '<text x="182" y="166" text-anchor="middle" class="svg-label-sm">RUN / STOP</text>' +
        '<rect x="58" y="194" width="172" height="34" rx="4" fill="#0F172A" stroke="#334155"/>' +
        '<text x="144" y="216" text-anchor="middle" class="svg-label-sm">DO %Q0.0 — %Q1.1</text>' +
        '<text x="144" y="264" text-anchor="middle" class="svg-label-sm">CPU 1214C DC/DC/DC</text>' +
        '<path d="M250 170 H302" class="svg-wire-live green always"/>' +
        '<text x="276" y="156" text-anchor="middle" class="svg-label-sm">PN</text>' +
        '<rect x="302" y="64" width="200" height="212" rx="12" fill="#1A2232" stroke="#34D399" stroke-width="2"/>' +
        '<rect x="320" y="88" width="164" height="122" rx="6" fill="#0B111C" stroke="#38BDF8"/>' +
        '<text x="402" y="114" text-anchor="middle" class="svg-label-accent">KTP700 HMI</text>' +
        '<rect x="336" y="130" width="58" height="28" rx="4" fill="#10B981"/>' +
        '<text x="365" y="149" text-anchor="middle" fill="#09111B" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">START</text>' +
        '<rect x="408" y="130" width="58" height="28" rx="4" fill="#FB7185"/>' +
        '<text x="437" y="149" text-anchor="middle" fill="#09111B" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">STOP</text>' +
        '<rect x="336" y="172" width="130" height="22" rx="4" fill="#1E293B"/>' +
        '<rect x="336" y="172" width="96" height="22" rx="4" fill="#F59E0B"/>' +
        '<text x="402" y="250" text-anchor="middle" class="svg-label-sm">TIA PORTAL · PROFINET</text>' +
      '</svg>'
    );
  }

  /* ------------------------------------------------------------------------
     TECHNICAL SLIDE DIAGRAMS (01 – 22)
     ------------------------------------------------------------------------ */

  var DIAGRAMS = {
    /* SLIDE 01: LOTO & 0V Dead-Testing Verification Cycle */
    s01_safety: function () {
      return wrapSchematic({
        title: 'LOTO & 0V MULTIMETER DEAD-TESTING SEQUENCE',
        standard: 'NFPA 70E / IEC',
        captions: [
          'STEP 1/4 · SWITCH OFF MAIN ISOLATOR BREAKER',
          'STEP 2/4 · APPLY PERSONAL PADLOCK & DANGER TAG (LOTO)',
          'STEP 3/4 · VERIFY 0.00V AC ON MULTIMETER (L-N, L-PE, N-PE)',
          'STEP 4/4 · WEAR INSULATED PPE GLOVES & BEGIN SAFE WORK'
        ],
        svg:
          '<svg viewBox="0 0 640 360" fill="none">' +
            '<path d="M108 135 H532" class="svg-wire-base"/>' +
            '<path d="M108 135 H248" class="svg-wire-live on-1 on-2 on-3"/>' +
            '<path d="M248 135 H392" class="svg-wire-live on-2 on-3"/>' +
            '<path d="M392 135 H532" class="svg-wire-live green on-3"/>' +
            /* Step 1 Box */
            '<g class="svg-node-dim on-0 on-1 on-2 on-3 glow-0">' +
              '<rect x="44" y="72" width="128" height="126" rx="12" fill="#172030" stroke="#F59E0B" stroke-width="2"/>' +
              '<text x="108" y="98" text-anchor="middle" class="svg-label-accent">01 · ISOLATE</text>' +
              '<rect x="84" y="114" width="48" height="44" rx="6" fill="#0D131D" stroke="#94A3B8"/>' +
              '<text x="108" y="142" text-anchor="middle" fill="#FB7185" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">OFF</text>' +
              '<text x="108" y="182" text-anchor="middle" class="svg-label-sm">Main Breaker</text>' +
            '</g>' +
            /* Step 2 Box */
            '<g class="svg-node-dim on-1 on-2 on-3 glow-1">' +
              '<rect x="188" y="72" width="128" height="126" rx="12" fill="#172030" stroke="#FB7185" stroke-width="2"/>' +
              '<text x="252" y="98" text-anchor="middle" class="svg-label-accent">02 · LOTO</text>' +
              '<path d="M238 132v-10a14 14 0 0 1 28 0v10" stroke="#FB7185" stroke-width="3"/>' +
              '<rect x="232" y="132" width="40" height="30" rx="5" fill="#FB7185"/>' +
              '<text x="252" y="182" text-anchor="middle" class="svg-label-sm">Lock &amp; Tag</text>' +
            '</g>' +
            /* Step 3 Box */
            '<g class="svg-node-dim on-2 on-3 glow-2">' +
              '<rect x="332" y="72" width="128" height="126" rx="12" fill="#172030" stroke="#38BDF8" stroke-width="2"/>' +
              '<text x="396" y="98" text-anchor="middle" class="svg-label-accent">03 · TEST 0V</text>' +
              '<rect x="352" y="114" width="88" height="44" rx="6" fill="#090F18" stroke="#38BDF8"/>' +
              '<text x="396" y="143" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700">0.00 V</text>' +
              '<text x="396" y="182" text-anchor="middle" class="svg-label-sm">CAT-III Meter</text>' +
            '</g>' +
            /* Step 4 Box */
            '<g class="svg-node-dim on-3 glow-green-3">' +
              '<rect x="476" y="72" width="128" height="126" rx="12" fill="#172030" stroke="#34D399" stroke-width="2"/>' +
              '<text x="540" y="98" text-anchor="middle" class="svg-label-accent">04 · SAFE</text>' +
              '<circle cx="540" cy="136" r="22" fill="rgba(52,211,153,0.18)" stroke="#34D399" stroke-width="2.5"/>' +
              '<path d="M530 136l7 7 14-15" stroke="#34D399" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
              '<text x="540" y="182" text-anchor="middle" class="svg-label-sm">PPE Verified</text>' +
            '</g>' +
            /* Bottom Golden Rule Banner */
            '<rect x="44" y="238" width="560" height="84" rx="10" fill="#161E2C" stroke="#2C3A52" stroke-width="1.5"/>' +
            '<text x="324" y="268" text-anchor="middle" class="svg-label-accent">GOLDEN RULE: LIVE → DEAD → LIVE METER CHECK</text>' +
            '<text x="324" y="296" text-anchor="middle" class="svg-label-sm">Confirm meter on known 230V source → Verify 0V on target panel → Re-test meter</text>' +
          '</svg>'
      });
    },

    /* SLIDE 02: Single-Phase 230V Parallel Wiring Diagram */
    s02_parallel: function () {
      return wrapSchematic({
        title: 'SINGLE-PHASE 230V PARALLEL DISTRIBUTION CIRCUIT',
        standard: 'IEC / BNBC COLOR',
        captions: [
          'STAGE 1/3 · STANDBY — 230V AT MAIN MCB, ALL BRANCH SWITCHES OPEN',
          'STAGE 2/3 · LIGHTING BRANCH ON — 230V ACROSS LAMP ONLY (INDEPENDENT)',
          'STAGE 3/3 · ALL PARALLEL BRANCHES ON — FULL 230V TO LAMP, FAN & SOCKET'
        ],
        svg:
          '<svg viewBox="0 0 640 370" fill="none">' +
            /* Supply Rails */
            '<text x="26" y="56" class="svg-label-accent">L (230V)</text>' +
            '<line x1="94" y1="52" x2="586" y2="52" stroke="#D97706" stroke-width="3"/>' +
            '<line x1="94" y1="52" x2="586" y2="52" class="svg-wire-live on-0 on-1 on-2"/>' +

            '<text x="26" y="302" class="svg-label" style="fill:#38BDF8">N (0V)</text>' +
            '<line x1="94" y1="298" x2="586" y2="298" stroke="#38BDF8" stroke-width="3"/>' +

            '<text x="26" y="340" class="svg-label" style="fill:#4ADE80">PE (GND)</text>' +
            '<line x1="94" y1="336" x2="586" y2="336" stroke="#4ADE80" stroke-width="2.5" stroke-dasharray="10 5"/>' +

            /* Main MCB Block */
            '<rect x="96" y="36" width="66" height="32" rx="5" fill="#1E293B" stroke="#F59E0B" stroke-width="2"/>' +
            '<text x="129" y="56" text-anchor="middle" class="svg-label-sm">MCB</text>' +

            /* Branch 1: Lamp (1.5mm²) */
            '<path d="M236 52 V120 M236 164 V298" class="svg-wire-base"/>' +
            '<path d="M236 52 V298" class="svg-wire-live on-1 on-2"/>' +
            '<rect x="218" y="96" width="36" height="32" rx="5" fill="#162030" stroke="#94A3B8"/>' +
            '<text x="236" y="116" text-anchor="middle" class="svg-label-sm">SW1</text>' +
            '<circle cx="236" cy="204" r="24" fill="#162030" stroke="#F59E0B" stroke-width="2.2" class="svg-node-dim on-1 on-2 glow-1 glow-2"/>' +
            '<path d="M224 192l24 24M248 192l-24 24" stroke="#F59E0B" stroke-width="2"/>' +
            '<text x="236" y="250" text-anchor="middle" class="svg-label">LAMP</text>' +
            '<text x="236" y="268" text-anchor="middle" class="svg-label-sm">1.5mm² · 230V</text>' +

            /* Branch 2: Fan (1.5mm²) */
            '<path d="M388 52 V120 M388 164 V298" class="svg-wire-base"/>' +
            '<path d="M388 52 V298" class="svg-wire-live on-2"/>' +
            '<rect x="370" y="96" width="36" height="32" rx="5" fill="#162030" stroke="#94A3B8"/>' +
            '<text x="388" y="116" text-anchor="middle" class="svg-label-sm">SW2</text>' +
            '<circle cx="388" cy="204" r="24" fill="#162030" stroke="#38BDF8" stroke-width="2.2" class="svg-node-dim on-2 glow-2"/>' +
            '<text x="388" y="210" text-anchor="middle" class="svg-label">M~</text>' +
            '<text x="388" y="250" text-anchor="middle" class="svg-label">FAN</text>' +
            '<text x="388" y="268" text-anchor="middle" class="svg-label-sm">1.5mm² · 230V</text>' +

            /* Branch 3: 3-Pin Socket (2.5mm² + Earth) */
            '<path d="M538 52 V120 M538 164 V298" class="svg-wire-base"/>' +
            '<path d="M538 52 V298" class="svg-wire-live green on-2"/>' +
            '<path d="M562 204 H576 V336" stroke="#4ADE80" stroke-width="2" stroke-dasharray="6 4"/>' +
            '<rect x="520" y="96" width="36" height="32" rx="5" fill="#162030" stroke="#94A3B8"/>' +
            '<text x="538" y="116" text-anchor="middle" class="svg-label-sm">SW3</text>' +
            '<rect x="512" y="180" width="52" height="48" rx="8" fill="#162030" stroke="#34D399" stroke-width="2.2" class="svg-node-dim on-2 glow-green-2"/>' +
            '<circle cx="538" cy="194" r="3.5" fill="#4ADE80"/>' +
            '<circle cx="527" cy="212" r="3.5" fill="#38BDF8"/>' +
            '<circle cx="549" cy="212" r="3.5" fill="#F59E0B"/>' +
            '<text x="538" y="250" text-anchor="middle" class="svg-label">SOCKET</text>' +
            '<text x="538" y="268" text-anchor="middle" class="svg-label-sm">2.5mm² + PE</text>' +
          '</svg>'
      });
    },

    /* SLIDE 03: RCCB 30mA Differential Sensing & Trip Cycle */
    s03_rccb: function () {
      return wrapSchematic({
        title: 'RCCB SHOCK PROTECTION — HOW LEAKAGE TRIPS POWER INSTANTLY',
        standard: 'SHOCK GUARD',
        captions: [
          'STAGE 1/3 · NORMAL FLOW — POWER GOING OUT EQUALS POWER RETURNING (SAFE)',
          'STAGE 2/3 · LEAKAGE FAULT — TINY CURRENT ESCAPES TO EARTH ON METAL BODY',
          'STAGE 3/3 · INSTANT CUT — SENSING RING TRIPS BREAKER BEFORE SHOCK HARMS ANYONE'
        ],
        svg:
          '<svg viewBox="0 0 640 370" fill="none">' +
            /* Live Wire L */
            '<text x="26" y="102" class="svg-label-accent">LIVE (L)</text>' +
            '<path d="M98 98 H516 V154" class="svg-wire-base"/>' +
            '<path d="M98 98 H516 V154" class="svg-wire-live on-0 on-1"/>' +
            /* Neutral Wire N */
            '<text x="26" y="232" class="svg-label" style="fill:#38BDF8">NEUTRAL</text>' +
            '<path d="M516 206 V228 H98" class="svg-wire-base"/>' +
            '<path d="M516 206 V228 H98" class="svg-wire-live sky on-0"/>' +
            '<path d="M516 206 V228 H98" class="svg-wire-live sky slow on-1"/>' +

            /* Breaker Contacts */
            '<rect x="148" y="72" width="70" height="184" rx="10" fill="#162030" stroke="#475569" stroke-width="1.8"/>' +
            '<text x="183" y="166" text-anchor="middle" class="svg-label-sm">RCCB</text>' +
            '<line x1="164" y1="98" x2="202" y2="98" stroke="#34D399" stroke-width="3.5" class="svg-node-dim on-0 on-1"/>' +
            '<line x1="164" y1="98" x2="196" y2="80" stroke="#FB7185" stroke-width="3.5" class="svg-node-dim on-2"/>' +
            '<line x1="164" y1="228" x2="202" y2="228" stroke="#34D399" stroke-width="3.5" class="svg-node-dim on-0 on-1"/>' +
            '<line x1="164" y1="228" x2="196" y2="210" stroke="#FB7185" stroke-width="3.5" class="svg-node-dim on-2"/>' +

            /* Sensing Ring */
            '<ellipse cx="340" cy="163" rx="34" ry="88" fill="none" stroke="#94A3B8" stroke-width="10"/>' +
            '<ellipse cx="340" cy="163" rx="34" ry="88" fill="none" stroke="#FB7185" stroke-width="10" class="svg-node-dim on-1 on-2 glow-red-1 glow-red-2"/>' +
            '<text x="340" y="54" text-anchor="middle" class="svg-label">SENSING RING</text>' +

            /* Sensing Coil -> Trip Relay */
            '<path d="M312 222 C275 265 245 275 183 256" class="svg-wire-base"/>' +
            '<path d="M312 222 C275 265 245 275 183 256" class="svg-wire-live coral on-1 on-2"/>' +
            '<rect x="218" y="286" width="166" height="44" rx="8" fill="#182233" stroke="#FB7185" stroke-width="1.8" class="svg-node-dim on-1 on-2 glow-red-2"/>' +
            '<text x="301" y="313" text-anchor="middle" class="svg-label">INSTANT TRIP COIL</text>' +

            /* Appliance Load */
            '<rect x="468" y="152" width="104" height="58" rx="10" fill="#162030" stroke="#F59E0B" stroke-width="2"/>' +
            '<text x="520" y="185" text-anchor="middle" class="svg-label">APPLIANCE</text>' +

            /* Earth Leakage Path */
            '<path d="M520 210 V310" class="svg-wire-base"/>' +
            '<path d="M520 210 V310" class="svg-wire-live coral on-1"/>' +
            '<path d="M500 310 H540 M508 320 H532 M515 330 H525" stroke="#4ADE80" stroke-width="2.5"/>' +
            '<text x="576" y="276" text-anchor="middle" fill="#FB7185" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" class="svg-node-dim on-1">LEAKAGE</text>' +

            /* Plain Visual Readout */
            '<text x="270" y="84" text-anchor="middle" class="svg-label-sm">GOING OUT →</text>' +
            '<text x="270" y="248" text-anchor="middle" class="svg-label-sm" style="fill:#38BDF8">← RETURNING LESS!</text>' +
          '</svg>'
      });
    },

    /* SLIDE 04: Two-Way Staircase Switching (SPDT Traveler Wires) */
    s04_twoway: function () {
      return wrapSchematic({
        title: 'TWO-WAY STAIRCASE SWITCHING (SPDT TRAVELER CIRCUIT)',
        standard: 'IEC 60617',
        captions: [
          'STATE 1/4 · SW1 UP + SW2 UP → TOP TRAVELER ACTIVE → STAIRCASE LAMP ON',
          'STATE 2/4 · SW1 UP + SW2 DOWN → CIRCUIT BROKEN → STAIRCASE LAMP OFF',
          'STATE 3/4 · SW1 DOWN + SW2 DOWN → BOTTOM TRAVELER ACTIVE → LAMP ON',
          'STATE 4/4 · SW1 DOWN + SW2 UP → CIRCUIT BROKEN → STAIRCASE LAMP OFF'
        ],
        svg:
          '<svg viewBox="0 0 640 370" fill="none">' +
            /* Live & Neutral Bus Labels */
            '<text x="28" y="168" class="svg-label-accent">L (230V)</text>' +
            '<path d="M96 164 H158" class="svg-wire-base"/>' +
            '<path d="M96 164 H158" class="svg-wire-live on-0 on-1 on-2 on-3"/>' +

            /* SW1 Box (Ground Floor) */
            '<rect x="134" y="82" width="114" height="164" rx="12" fill="#172030" stroke="#475569" stroke-width="1.8"/>' +
            '<text x="191" y="70" text-anchor="middle" class="svg-label">SW1 (GROUND)</text>' +
            '<circle cx="158" cy="164" r="5" fill="#F59E0B"/>' +
            '<text x="158" y="186" text-anchor="middle" class="svg-label-sm">COM</text>' +
            '<circle cx="222" cy="120" r="5" fill="#E2E8F0"/>' +
            '<text x="222" y="106" text-anchor="middle" class="svg-label-sm">L1</text>' +
            '<circle cx="222" cy="208" r="5" fill="#E2E8F0"/>' +
            '<text x="222" y="232" text-anchor="middle" class="svg-label-sm">L2</text>' +
            /* SW1 Lever Up (Stages 0,1) vs Down (Stages 2,3) */
            '<line x1="158" y1="164" x2="222" y2="120" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round" class="svg-node-dim on-0 on-1 hide-2 hide-3"/>' +
            '<line x1="158" y1="164" x2="222" y2="208" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round" class="svg-node-dim on-2 on-3 hide-0 hide-1"/>' +

            /* Traveler Wires T1 & T2 */
            '<path d="M222 120 H392" class="svg-wire-base"/>' +
            '<path d="M222 120 H392" class="svg-wire-live on-0 on-1"/>' +
            '<text x="307" y="108" text-anchor="middle" class="svg-label-sm">TRAVELER T1</text>' +

            '<path d="M222 208 H392" class="svg-wire-base"/>' +
            '<path d="M222 208 H392" class="svg-wire-live on-2 on-3"/>' +
            '<text x="307" y="230" text-anchor="middle" class="svg-label-sm">TRAVELER T2</text>' +

            /* SW2 Box (Top Floor) */
            '<rect x="368" y="82" width="114" height="164" rx="12" fill="#172030" stroke="#475569" stroke-width="1.8"/>' +
            '<text x="425" y="70" text-anchor="middle" class="svg-label">SW2 (UPSTAIRS)</text>' +
            '<circle cx="392" cy="120" r="5" fill="#E2E8F0"/>' +
            '<text x="392" y="106" text-anchor="middle" class="svg-label-sm">L1</text>' +
            '<circle cx="392" cy="208" r="5" fill="#E2E8F0"/>' +
            '<text x="392" y="232" text-anchor="middle" class="svg-label-sm">L2</text>' +
            '<circle cx="456" cy="164" r="5" fill="#F59E0B"/>' +
            '<text x="456" y="186" text-anchor="middle" class="svg-label-sm">COM</text>' +
            /* SW2 Lever Up (Stages 0,3) vs Down (Stages 1,2) */
            '<line x1="456" y1="164" x2="392" y2="120" stroke="#34D399" stroke-width="3.5" stroke-linecap="round" class="svg-node-dim on-0 on-3 hide-1 hide-2"/>' +
            '<line x1="456" y1="164" x2="392" y2="208" stroke="#34D399" stroke-width="3.5" stroke-linecap="round" class="svg-node-dim on-1 on-2 hide-0 hide-3"/>' +

            /* Lamp & Neutral Return */
            '<path d="M456 164 H552 V194" class="svg-wire-base"/>' +
            '<path d="M456 164 H552 V194" class="svg-wire-live on-0 on-2"/>' +
            '<circle cx="552" cy="222" r="28" fill="#172030" stroke="#F59E0B" stroke-width="2.5" class="svg-node-dim on-0 on-2 glow-0 glow-2"/>' +
            '<circle cx="552" cy="222" r="17" fill="#F59E0B" class="svg-node-dim on-0 on-2 hide-1 hide-3"/>' +
            '<text x="552" y="227" text-anchor="middle" class="svg-label on-0 on-2 hide-1 hide-3" style="fill:#11161F">ON</text>' +
            '<text x="552" y="227" text-anchor="middle" class="svg-label-sm on-1 on-3 hide-0 hide-2">OFF</text>' +
            '<text x="552" y="272" text-anchor="middle" class="svg-label">LAMP</text>' +

            '<path d="M552 250 V316 H96" class="svg-wire-base"/>' +
            '<path d="M552 250 V316 H96" class="svg-wire-live sky on-0 on-2"/>' +
            '<text x="28" y="320" class="svg-label" style="fill:#38BDF8">N (0V)</text>' +
          '</svg>'
      });
    },

    /* SLIDE 05: 6-Terminal Motor Box Star vs Delta Links */
    s05_stardelta_box: function () {
      return wrapSchematic({
        title: '6-TERMINAL MOTOR BOX — STAR (GENTLE) VS DELTA (FULL POWER)',
        standard: 'MOTOR WIRING',
        captions: [
          'MODE 1/2 · STAR (Y) — HORIZONTAL BRASS LINK FOR GENTLE LOW-SURGE START',
          'MODE 2/2 · DELTA (Δ) — VERTICAL BRASS LINKS FOR FULL RUNNING POWER'
        ],
        svg:
          '<svg viewBox="0 0 640 370" fill="none">' +
            /* Terminal Box Housing */
            '<rect x="52" y="54" width="320" height="252" rx="14" fill="#172030" stroke="#475569" stroke-width="2"/>' +
            '<text x="212" y="84" text-anchor="middle" class="svg-label-accent">MOTOR TERMINAL BLOCK</text>' +

            /* Supply Leads L1 L2 L3 */
            '<path d="M126 306 V240" class="svg-wire-live always"/>' +
            '<path d="M212 306 V240" class="svg-wire-live coral always"/>' +
            '<path d="M298 306 V240" class="svg-wire-live sky always"/>' +
            '<text x="126" y="330" text-anchor="middle" class="svg-label-accent">L1</text>' +
            '<text x="212" y="330" text-anchor="middle" class="svg-label" style="fill:#FB7185">L2</text>' +
            '<text x="298" y="330" text-anchor="middle" class="svg-label" style="fill:#38BDF8">L3</text>' +

            /* Star Horizontal Brass Bridge (Stage 0) */
            '<rect x="114" y="128" width="196" height="24" rx="12" fill="rgba(245,158,11,0.28)" stroke="#F59E0B" stroke-width="2.5" class="svg-node-dim on-0 hide-1 glow-0"/>' +

            /* Delta Vertical Brass Bridges (Stage 1) */
            '<g class="svg-node-dim on-1 hide-0 glow-green-1">' +
              '<rect x="114" y="128" width="24" height="124" rx="12" fill="rgba(52,211,153,0.26)" stroke="#34D399" stroke-width="2.5"/>' +
              '<rect x="200" y="128" width="24" height="124" rx="12" fill="rgba(52,211,153,0.26)" stroke="#34D399" stroke-width="2.5"/>' +
              '<rect x="286" y="128" width="24" height="124" rx="12" fill="rgba(52,211,153,0.26)" stroke="#34D399" stroke-width="2.5"/>' +
            '</g>' +

            /* 6 Brass Studs */
            '<circle cx="126" cy="140" r="10" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>' +
            '<circle cx="212" cy="140" r="10" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>' +
            '<circle cx="298" cy="140" r="10" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>' +
            '<text x="126" y="116" text-anchor="middle" class="svg-label">W2</text>' +
            '<text x="212" y="116" text-anchor="middle" class="svg-label">U2</text>' +
            '<text x="298" y="116" text-anchor="middle" class="svg-label">V2</text>' +

            '<circle cx="126" cy="240" r="10" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>' +
            '<circle cx="212" cy="240" r="10" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>' +
            '<circle cx="298" cy="240" r="10" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>' +
            '<text x="126" y="274" text-anchor="middle" class="svg-label">U1</text>' +
            '<text x="212" y="274" text-anchor="middle" class="svg-label">V1</text>' +
            '<text x="298" y="274" text-anchor="middle" class="svg-label">W1</text>' +

            /* Right Side Winding Shape */
            '<rect x="404" y="54" width="194" height="252" rx="14" fill="#161E2C" stroke="#2C3A52" stroke-width="1.8"/>' +
            /* Star Vector (Stage 0) */
            '<g class="svg-node-dim on-0 hide-1">' +
              '<text x="501" y="88" text-anchor="middle" class="svg-label-accent">STAR (Y) LINK</text>' +
              '<line x1="501" y1="184" x2="501" y2="116" stroke="#F59E0B" stroke-width="3.5"/>' +
              '<line x1="501" y1="184" x2="442" y2="226" stroke="#FB7185" stroke-width="3.5"/>' +
              '<line x1="501" y1="184" x2="560" y2="226" stroke="#38BDF8" stroke-width="3.5"/>' +
              '<circle cx="501" cy="184" r="7" fill="#F59E0B"/>' +
              '<text x="501" y="264" text-anchor="middle" class="svg-label">GENTLE START</text>' +
              '<text x="501" y="286" text-anchor="middle" class="svg-label-sm">Low Starting Surge</text>' +
            '</g>' +
            /* Delta Vector (Stage 1) */
            '<g class="svg-node-dim on-1 hide-0">' +
              '<text x="501" y="88" text-anchor="middle" class="svg-label" style="fill:#34D399">DELTA (Δ) LINK</text>' +
              '<polygon points="501,116 442,226 560,226" fill="rgba(52,211,153,0.12)" stroke="#34D399" stroke-width="3.5"/>' +
              '<text x="501" y="264" text-anchor="middle" class="svg-label">FULL POWER</text>' +
              '<text x="501" y="286" text-anchor="middle" class="svg-label-sm">Heavy Factory Load</text>' +
            '</g>' +
          '</svg>'
      });
    },

    /* SLIDE 06: Direct-On-Line (DOL) Starter (Power + Control Ladder) */
    s06_dol: function () {
      return wrapSchematic({
        title: 'DIRECT-ON-LINE (DOL) STARTER — IEC POWER & CONTROL LADDER',
        standard: 'IEC 60947-4-1',
        captions: [
          'STAGE 1/4 · STANDBY — POWER AT KM1 TOP, STOP & OLR (95-96) CLOSED',
          'STAGE 2/4 · START PB PRESSED — COIL KM1 (A1-A2) ENERGIZES, MOTOR STARTS',
          'STAGE 3/4 · START RELEASED — HOLDING CONTACT KM1 (13-14) SEALS MOTOR RUN',
          'STAGE 4/4 · STOP / OLR TRIP — CONTROL RUNG BREAKS, KM1 DROPS OUT SAFELY'
        ],
        svg:
          '<svg viewBox="0 0 640 380" fill="none">' +
            /* LEFT: 3-Phase Power Circuit */
            '<text x="118" y="30" text-anchor="middle" class="svg-label-accent">POWER CIRCUIT (400V)</text>' +
            '<text x="72" y="54" text-anchor="middle" class="svg-label-sm">L1</text>' +
            '<text x="118" y="54" text-anchor="middle" class="svg-label-sm">L2</text>' +
            '<text x="164" y="54" text-anchor="middle" class="svg-label-sm">L3</text>' +
            '<path d="M72 64 V268 M118 64 V268 M164 64 V268" class="svg-wire-base"/>' +
            '<path d="M72 64 V268" class="svg-wire-live on-1 on-2"/>' +
            '<path d="M118 64 V268" class="svg-wire-live coral on-1 on-2"/>' +
            '<path d="M164 64 V268" class="svg-wire-live sky on-1 on-2"/>' +

            /* KM1 Main Poles */
            '<rect x="52" y="114" width="132" height="52" rx="8" fill="#172030" stroke="#F59E0B" stroke-width="2" class="svg-node-dim on-0 on-1 on-2 on-3 glow-1 glow-2"/>' +
            '<text x="118" y="145" text-anchor="middle" class="svg-label-accent">KM1 POLES</text>' +

            /* OLR Heater */
            '<rect x="52" y="190" width="132" height="44" rx="8" fill="#172030" stroke="#FB7185" stroke-width="1.8"/>' +
            '<text x="118" y="217" text-anchor="middle" class="svg-label">OLR F2</text>' +

            /* 3-Phase Motor */
            '<circle cx="118" cy="306" r="36" fill="#172030" stroke="#34D399" stroke-width="2.5" class="svg-node-dim on-0 on-1 on-2 on-3 glow-green-1 glow-green-2"/>' +
            '<text x="118" y="311" text-anchor="middle" class="svg-label-accent">M 3~</text>' +

            /* Divider */
            '<line x1="224" y1="24" x2="224" y2="356" stroke="#283347" stroke-dasharray="6 6"/>' +

            /* RIGHT: Control Ladder (Generous Vertical Spacing) */
            '<text x="430" y="30" text-anchor="middle" class="svg-label-accent">CONTROL LADDER (230V / 24V)</text>' +
            /* L Rail & N Rail */
            '<line x1="258" y1="54" x2="258" y2="344" stroke="#F59E0B" stroke-width="3"/>' +
            '<line x1="604" y1="54" x2="604" y2="344" stroke="#38BDF8" stroke-width="3"/>' +
            '<text x="258" y="46" text-anchor="middle" class="svg-label-sm">L</text>' +
            '<text x="604" y="46" text-anchor="middle" class="svg-label-sm">N</text>' +

            /* Rung 1: OLR NC -> STOP NC -> START NO -> COIL KM1 */
            '<path d="M258 118 H604" class="svg-wire-base"/>' +
            '<path d="M258 118 H402" class="svg-wire-live on-0 on-1 on-2"/>' +
            '<path d="M402 118 H604" class="svg-wire-live on-1"/>' +
            '<path d="M484 118 H604" class="svg-wire-live on-2"/>' +

            /* OLR 95-96 NC */
            '<rect x="278" y="102" width="44" height="32" rx="4" fill="#11161F"/>' +
            '<line x1="292" y1="104" x2="292" y2="132" stroke="#E2E8F0" stroke-width="2.5"/>' +
            '<line x1="308" y1="104" x2="308" y2="132" stroke="#E2E8F0" stroke-width="2.5"/>' +
            '<line x1="286" y1="130" x2="314" y2="106" stroke="#FB7185" stroke-width="2.2" class="svg-node-dim on-0 on-1 on-2 hide-3"/>' +
            '<text x="300" y="92" text-anchor="middle" class="svg-label-sm">OLR 95-96</text>' +

            /* STOP NC */
            '<rect x="348" y="102" width="44" height="32" rx="4" fill="#11161F"/>' +
            '<line x1="362" y1="104" x2="362" y2="132" stroke="#E2E8F0" stroke-width="2.5"/>' +
            '<line x1="378" y1="104" x2="378" y2="132" stroke="#E2E8F0" stroke-width="2.5"/>' +
            '<line x1="356" y1="130" x2="384" y2="106" stroke="#FB7185" stroke-width="2.2" class="svg-node-dim on-0 on-1 on-2 hide-3"/>' +
            '<text x="370" y="92" text-anchor="middle" class="svg-label-sm">STOP NC</text>' +

            /* START NO */
            '<rect x="424" y="102" width="44" height="32" rx="4" fill="#11161F"/>' +
            '<line x1="438" y1="104" x2="438" y2="132" stroke="#34D399" stroke-width="2.5"/>' +
            '<line x1="454" y1="104" x2="454" y2="132" stroke="#34D399" stroke-width="2.5"/>' +
            '<line x1="438" y1="118" x2="454" y2="118" stroke="#34D399" stroke-width="3" class="svg-node-dim on-1 hide-0 hide-2 hide-3"/>' +
            '<text x="446" y="92" text-anchor="middle" class="svg-label-sm">START NO</text>' +

            /* Holding Seal Branch KM1 13-14 (Y = 196, 78px below rung 1!) */
            '<path d="M402 118 V196 H486 V118" class="svg-wire-base"/>' +
            '<path d="M402 118 V196 H486 V118" class="svg-wire-live green on-2"/>' +
            '<rect x="424" y="180" width="44" height="32" rx="4" fill="#11161F"/>' +
            '<line x1="438" y1="182" x2="438" y2="210" stroke="#F59E0B" stroke-width="2.5"/>' +
            '<line x1="454" y1="182" x2="454" y2="210" stroke="#F59E0B" stroke-width="2.5"/>' +
            '<line x1="438" y1="196" x2="454" y2="196" stroke="#34D399" stroke-width="3" class="svg-node-dim on-1 on-2 hide-0 hide-3"/>' +
            '<text x="446" y="232" text-anchor="middle" class="svg-label-accent">KM1 (13-14) SEAL</text>' +

            /* KM1 Coil */
            '<circle cx="546" cy="118" r="22" fill="#172030" stroke="#F59E0B" stroke-width="2.4" class="svg-node-dim on-0 on-1 on-2 on-3 glow-1 glow-2"/>' +
            '<text x="546" y="123" text-anchor="middle" class="svg-label-accent">KM1</text>' +
            '<text x="546" y="88" text-anchor="middle" class="svg-label-sm">A1 – A2</text>' +

            /* Rung 2: Run Indicator Lamp (Y = 292) */
            '<path d="M258 292 H604" class="svg-wire-base"/>' +
            '<path d="M258 292 H604" class="svg-wire-live green on-1 on-2"/>' +
            '<rect x="348" y="276" width="44" height="32" rx="4" fill="#11161F"/>' +
            '<line x1="362" y1="278" x2="362" y2="306" stroke="#34D399" stroke-width="2.5"/>' +
            '<line x1="378" y1="278" x2="378" y2="306" stroke="#34D399" stroke-width="2.5"/>' +
            '<text x="370" y="266" text-anchor="middle" class="svg-label-sm">KM1 AUX</text>' +
            '<circle cx="546" cy="292" r="20" fill="#172030" stroke="#34D399" stroke-width="2.2" class="svg-node-dim on-1 on-2 glow-green-1 glow-green-2"/>' +
            '<text x="546" y="297" text-anchor="middle" class="svg-label-sm">RUN</text>' +
          '</svg>'
      });
    },

    /* SLIDE 07: Forward / Reverse Starter (Phase Swap + Cross-Wired NC Interlock) */
    s07_fwdrev: function () {
      return wrapSchematic({
        title: 'FORWARD / REVERSE STARTER — L1↔L3 SWAP & CROSS-NC INTERLOCK',
        standard: 'IEC 60947',
        captions: [
          'STAGE 1/3 · FORWARD RUN — KM1 ACTIVE (L1→U, L2→V, L3→W) · KM1-NC LOCKS OUT KM2',
          'STAGE 2/3 · SAFE STOP — MOTOR DECELERATES BEFORE REVERSAL (ZERO SHORT CIRCUIT)',
          'STAGE 3/3 · REVERSE RUN — KM2 SWAPS L1↔L3 (L3→U, L2→V, L1→W) · KM2-NC LOCKS OUT KM1'
        ],
        svg:
          '<svg viewBox="0 0 640 380" fill="none">' +
            /* Left Power Phase Swap Box */
            '<text x="122" y="30" text-anchor="middle" class="svg-label-accent">PHASE SWAP (L1 ↔ L3)</text>' +
            '<rect x="34" y="48" width="176" height="92" rx="10" fill="#172030" stroke="#34D399" stroke-width="2" class="svg-node-dim on-0 glow-green-0"/>' +
            '<text x="122" y="76" text-anchor="middle" class="svg-label">KM1 (FORWARD)</text>' +
            '<text x="122" y="102" text-anchor="middle" class="svg-label-sm">L1→U · L2→V · L3→W</text>' +
            '<text x="122" y="124" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="11.5">CW ROTATION ↻</text>' +

            '<rect x="34" y="156" width="176" height="92" rx="10" fill="#172030" stroke="#38BDF8" stroke-width="2" class="svg-node-dim on-2 glow-2"/>' +
            '<text x="122" y="184" text-anchor="middle" class="svg-label">KM2 (REVERSE)</text>' +
            '<text x="122" y="210" text-anchor="middle" class="svg-label-sm">L3→U · L2→V · L1→W</text>' +
            '<text x="122" y="232" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="11.5">CCW ROTATION ↺</text>' +

            /* Motor Rotor Indicator */
            '<circle cx="122" cy="312" r="38" fill="#172030" stroke="#F59E0B" stroke-width="2.4"/>' +
            '<text x="122" y="308" text-anchor="middle" class="svg-label-accent">M 3~</text>' +
            '<text x="122" y="328" text-anchor="middle" class="svg-label-sm on-0 hide-1 hide-2">CW ↻</text>' +
            '<text x="122" y="328" text-anchor="middle" class="svg-label-sm on-1 hide-0 hide-2">STOP</text>' +
            '<text x="122" y="328" text-anchor="middle" class="svg-label-sm on-2 hide-0 hide-1">CCW ↺</text>' +

            '<line x1="234" y1="24" x2="234" y2="356" stroke="#283347" stroke-dasharray="6 6"/>' +

            /* Right Cross-Interlocked Control Ladder */
            '<text x="434" y="30" text-anchor="middle" class="svg-label-accent">CROSS-WIRED NC INTERLOCK LADDER</text>' +
            '<line x1="262" y1="54" x2="262" y2="340" stroke="#F59E0B" stroke-width="3"/>' +
            '<line x1="606" y1="54" x2="606" y2="340" stroke="#38BDF8" stroke-width="3"/>' +

            /* Rung 1: Forward KM1 (Y = 126) */
            '<path d="M262 126 H606" class="svg-wire-base"/>' +
            '<path d="M262 126 H606" class="svg-wire-live green on-0"/>' +
            '<rect x="296" y="110" width="44" height="32" rx="4" fill="#11161F"/>' +
            '<line x1="310" y1="112" x2="310" y2="140" stroke="#34D399" stroke-width="2.5"/>' +
            '<line x1="326" y1="112" x2="326" y2="140" stroke="#34D399" stroke-width="2.5"/>' +
            '<text x="318" y="98" text-anchor="middle" class="svg-label-sm">FWD PB</text>' +

            /* Interlock KM2-NC on Rung 1 */
            '<rect x="394" y="110" width="48" height="32" rx="4" fill="#11161F" stroke="#FB7185" stroke-width="1.5"/>' +
            '<line x1="410" y1="112" x2="410" y2="140" stroke="#E2E8F0" stroke-width="2.5"/>' +
            '<line x1="426" y1="112" x2="426" y2="140" stroke="#E2E8F0" stroke-width="2.5"/>' +
            '<line x1="404" y1="138" x2="432" y2="114" stroke="#FB7185" stroke-width="2.4" class="svg-node-dim on-0 on-1 hide-2"/>' +
            '<text x="418" y="98" text-anchor="middle" class="svg-label-accent">KM2-NC</text>' +

            '<circle cx="546" cy="126" r="22" fill="#172030" stroke="#34D399" stroke-width="2.4" class="svg-node-dim on-0 glow-green-0"/>' +
            '<text x="546" y="131" text-anchor="middle" class="svg-label">KM1</text>' +

            /* Interlock Crossing Visual Dashed Indicator */
            '<path d="M546 148 L418 232 M546 232 L418 148" stroke="#FB7185" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.65"/>' +
            '<text x="482" y="196" text-anchor="middle" fill="#FB7185" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">INTERLOCK</text>' +

            /* Rung 2: Reverse KM2 (Y = 258 — 132px spacing!) */
            '<path d="M262 258 H606" class="svg-wire-base"/>' +
            '<path d="M262 258 H606" class="svg-wire-live sky on-2"/>' +
            '<rect x="296" y="242" width="44" height="32" rx="4" fill="#11161F"/>' +
            '<line x1="310" y1="244" x2="310" y2="272" stroke="#38BDF8" stroke-width="2.5"/>' +
            '<line x1="326" y1="244" x2="326" y2="272" stroke="#38BDF8" stroke-width="2.5"/>' +
            '<text x="318" y="294" text-anchor="middle" class="svg-label-sm">REV PB</text>' +

            /* Interlock KM1-NC on Rung 2 */
            '<rect x="394" y="242" width="48" height="32" rx="4" fill="#11161F" stroke="#FB7185" stroke-width="1.5"/>' +
            '<line x1="410" y1="244" x2="410" y2="272" stroke="#E2E8F0" stroke-width="2.5"/>' +
            '<line x1="426" y1="244" x2="426" y2="272" stroke="#E2E8F0" stroke-width="2.5"/>' +
            '<line x1="404" y1="270" x2="432" y2="246" stroke="#FB7185" stroke-width="2.4" class="svg-node-dim on-1 on-2 hide-0"/>' +
            '<text x="418" y="294" text-anchor="middle" class="svg-label-accent">KM1-NC</text>' +

            '<circle cx="546" cy="258" r="22" fill="#172030" stroke="#38BDF8" stroke-width="2.4" class="svg-node-dim on-2 glow-2"/>' +
            '<text x="546" y="263" text-anchor="middle" class="svg-label">KM2</text>' +
          '</svg>'
      });
    },

    /* SLIDE 08: Automatic Star-Delta (Y-Δ) Starter */
    s08_stardelta: function () {
      return wrapSchematic({
        title: 'AUTOMATIC STAR-DELTA (Y-Δ) STARTER — 3-CONTACTOR SEQUENCE',
        standard: 'IEC 60947',
        cycleMs: 4000,
        captions: [
          'STAGE 1/3 · STAR START (0–7s) — KM1 + KM2 ENERGIZED · 33% STARTING CURRENT',
          'STAGE 2/3 · TIMER T1 CHANGEOVER — KM2 OPENS FIRST (50ms ARC-CLEAR INTERLOCK)',
          'STAGE 3/3 · DELTA RUN — KM1 + KM3 ENERGIZED · 100% FULL RATED TORQUE'
        ],
        svg:
          '<svg viewBox="0 0 640 380" fill="none">' +
            /* Top Rail & Neutral */
            '<line x1="46" y1="48" x2="46" y2="342" stroke="#F59E0B" stroke-width="3"/>' +
            '<line x1="594" y1="48" x2="594" y2="342" stroke="#38BDF8" stroke-width="3"/>' +
            '<text x="46" y="38" text-anchor="middle" class="svg-label-sm">L</text>' +
            '<text x="594" y="38" text-anchor="middle" class="svg-label-sm">N</text>' +

            /* Rung 1: Main Contactor KM1 + Timer T1 (Y = 98) */
            '<path d="M46 98 H594" class="svg-wire-base"/>' +
            '<path d="M46 98 H594" class="svg-wire-live on-0 on-1 on-2"/>' +
            '<rect x="116" y="82" width="82" height="32" rx="6" fill="#172030" stroke="#34D399" stroke-width="1.8"/>' +
            '<text x="157" y="103" text-anchor="middle" class="svg-label-sm">START / SEAL</text>' +
            '<circle cx="432" cy="98" r="22" fill="#172030" stroke="#F59E0B" stroke-width="2.4" class="glow-0 glow-1 glow-2"/>' +
            '<text x="432" y="103" text-anchor="middle" class="svg-label-accent">KM1</text>' +
            '<text x="432" y="68" text-anchor="middle" class="svg-label-sm">MAIN</text>' +

            '<rect x="492" y="76" width="64" height="44" rx="8" fill="#172030" stroke="#38BDF8" stroke-width="2" class="glow-0 glow-1"/>' +
            '<text x="524" y="103" text-anchor="middle" class="svg-label">T1</text>' +
            '<text x="524" y="68" text-anchor="middle" class="svg-label-sm">TIMER 7s</text>' +

            /* Rung 2: Star Contactor KM2 via T1-NC & KM3-NC (Y = 196 — 98px spacing!) */
            '<path d="M46 196 H594" class="svg-wire-base"/>' +
            '<path d="M46 196 H594" class="svg-wire-live on-0"/>' +
            '<rect x="150" y="178" width="76" height="36" rx="5" fill="#11161F" stroke="#F59E0B" stroke-width="1.5"/>' +
            '<text x="188" y="201" text-anchor="middle" class="svg-label-sm">T1-NC</text>' +
            '<rect x="284" y="178" width="84" height="36" rx="5" fill="#11161F" stroke="#FB7185" stroke-width="1.5"/>' +
            '<text x="326" y="201" text-anchor="middle" class="svg-label-sm">KM3-NC</text>' +
            '<circle cx="486" cy="196" r="24" fill="#172030" stroke="#F59E0B" stroke-width="2.5" class="svg-node-dim on-0 glow-0"/>' +
            '<text x="486" y="201" text-anchor="middle" class="svg-label-accent">KM2</text>' +
            '<text x="486" y="164" text-anchor="middle" class="svg-label-sm">STAR (Y · 33% I)</text>' +

            /* Rung 3: Delta Contactor KM3 via T1-NO & KM2-NC (Y = 294 — 98px spacing!) */
            '<path d="M46 294 H594" class="svg-wire-base"/>' +
            '<path d="M46 294 H594" class="svg-wire-live green on-2"/>' +
            '<rect x="150" y="276" width="76" height="36" rx="5" fill="#11161F" stroke="#34D399" stroke-width="1.5"/>' +
            '<text x="188" y="299" text-anchor="middle" class="svg-label-sm">T1-NO</text>' +
            '<rect x="284" y="276" width="84" height="36" rx="5" fill="#11161F" stroke="#FB7185" stroke-width="1.5"/>' +
            '<text x="326" y="299" text-anchor="middle" class="svg-label-sm">KM2-NC</text>' +
            '<circle cx="486" cy="294" r="24" fill="#172030" stroke="#34D399" stroke-width="2.5" class="svg-node-dim on-2 glow-green-2"/>' +
            '<text x="486" y="299" text-anchor="middle" class="svg-label">KM3</text>' +
            '<text x="486" y="262" text-anchor="middle" class="svg-label-sm">DELTA (Δ · 100%)</text>' +
          '</svg>'
      });
    },

    /* SLIDE 09: Electromagnetic Relay & Self-Holding Logic */
    s09_relay: function () {
      return wrapSchematic({
        title: 'ELECTROMAGNETIC RELAY & SELF-HOLDING (LATCHING) LOGIC',
        standard: 'IEC 60617',
        captions: [
          'STAGE 1/3 · COIL DE-ENERGIZED — SPRING HOLDS ARMATURE ON NC CONTACT (IDLE)',
          'STAGE 2/3 · START PB PRESSED — ELECTROMAGNET PULLS COM → NO CLOSED',
          'STAGE 3/3 · PB RELEASED — R1-NO LATCH BRANCH HOLDS COIL & LOAD CONTINUOUSLY ON'
        ],
        svg:
          '<svg viewBox="0 0 640 370" fill="none">' +
            /* Left: Electromechanical Relay Anatomy */
            '<rect x="28" y="42" width="230" height="284" rx="12" fill="#162030" stroke="#334155" stroke-width="2"/>' +
            '<text x="143" y="70" text-anchor="middle" class="svg-label-accent">RELAY INTERNAL ANATOMY</text>' +
            /* Coil */
            '<rect x="52" y="106" width="66" height="106" rx="8" fill="#1E293B" stroke="#F59E0B" stroke-width="2.2" class="svg-node-dim on-0 on-1 on-2 glow-1 glow-2"/>' +
            '<text x="85" y="164" text-anchor="middle" class="svg-label-accent">COIL</text>' +
            '<text x="85" y="232" text-anchor="middle" class="svg-label-sm">A1 / A2</text>' +
            /* Armature & Contacts */
            '<circle cx="164" cy="240" r="6" fill="#38BDF8"/>' +
            '<text x="164" y="264" text-anchor="middle" class="svg-label-sm">COM</text>' +
            '<circle cx="220" cy="126" r="6" fill="#FB7185"/>' +
            '<text x="220" y="110" text-anchor="middle" class="svg-label-sm">NC</text>' +
            '<circle cx="220" cy="194" r="6" fill="#34D399"/>' +
            '<text x="220" y="218" text-anchor="middle" class="svg-label-sm">NO</text>' +
            /* Moving Armature Blade */
            '<line x1="164" y1="240" x2="220" y2="126" stroke="#FB7185" stroke-width="3.5" stroke-linecap="round" class="svg-node-dim on-0 hide-1 hide-2"/>' +
            '<line x1="164" y1="240" x2="220" y2="194" stroke="#34D399" stroke-width="3.5" stroke-linecap="round" class="svg-node-dim on-1 on-2 hide-0"/>' +

            /* Right: Self-Holding Ladder */
            '<text x="454" y="40" text-anchor="middle" class="svg-label-accent">SELF-HOLDING LADDER (24V DC)</text>' +
            '<line x1="294" y1="58" x2="294" y2="328" stroke="#F59E0B" stroke-width="3"/>' +
            '<line x1="608" y1="58" x2="608" y2="328" stroke="#38BDF8" stroke-width="3"/>' +

            '<path d="M294 124 H608" class="svg-wire-base"/>' +
            '<path d="M294 124 H390" class="svg-wire-live on-0 on-1 on-2"/>' +
            '<path d="M390 124 H608" class="svg-wire-live on-1"/>' +
            '<path d="M482 124 H608" class="svg-wire-live on-2"/>' +

            /* STOP NC */
            '<rect x="318" y="108" width="54" height="32" rx="5" fill="#11161F" stroke="#FB7185"/>' +
            '<text x="345" y="129" text-anchor="middle" class="svg-label-sm">STOP</text>' +

            /* START NO */
            '<rect x="406" y="108" width="60" height="32" rx="5" fill="#11161F" stroke="#34D399"/>' +
            '<text x="436" y="129" text-anchor="middle" class="svg-label-sm">START</text>' +

            /* Latch R1-NO (Y = 212, 88px below!) */
            '<path d="M390 124 V212 H482 V124" class="svg-wire-base"/>' +
            '<path d="M390 124 V212 H482 V124" class="svg-wire-live green on-2"/>' +
            '<rect x="406" y="196" width="60" height="32" rx="5" fill="#11161F" stroke="#F59E0B"/>' +
            '<text x="436" y="217" text-anchor="middle" class="svg-label-sm">R1-NO</text>' +
            '<text x="436" y="248" text-anchor="middle" class="svg-label-accent">LATCH SEAL</text>' +

            /* Relay Coil R1 */
            '<circle cx="548" cy="124" r="24" fill="#172030" stroke="#F59E0B" stroke-width="2.4" class="svg-node-dim on-0 on-1 on-2 glow-1 glow-2"/>' +
            '<text x="548" y="129" text-anchor="middle" class="svg-label-accent">R1</text>' +

            /* Output Load Rung (Y = 294) */
            '<path d="M294 294 H608" class="svg-wire-base"/>' +
            '<path d="M294 294 H608" class="svg-wire-live green on-1 on-2"/>' +
            '<rect x="406" y="278" width="60" height="32" rx="5" fill="#11161F" stroke="#34D399"/>' +
            '<text x="436" y="299" text-anchor="middle" class="svg-label-sm">R1-NO</text>' +
            '<rect x="518" y="274" width="64" height="40" rx="8" fill="#172030" stroke="#34D399" stroke-width="2" class="svg-node-dim on-1 on-2 glow-green-1 glow-green-2"/>' +
            '<text x="550" y="299" text-anchor="middle" class="svg-label">LOAD</text>' +
          '</svg>'
      });
    },

    /* SLIDE 10: Multi-Relay Priority Self-Interlocking (PB1 -> R1+R2; PB3 -> R3 cuts R1+R2) */
    s10_priority: function () {
      return wrapSchematic({
        title: 'MULTI-RELAY PRIORITY INTERLOCK (PB1→R1+R2 | PB3→R3 OVERRIDE)',
        standard: 'IEC RELAY LOGIC',
        captions: [
          'STAGE 1/3 · NORMAL MODE — PB1 LATCHES R1 & R2 ON (R3-NC CLOSED)',
          'STAGE 2/3 · PRIORITY OVERRIDE — PB3 LATCHES R3, OPENING R3-NC TO CUT R1 & R2',
          'STAGE 3/3 · MASTER STOP RESET — ALL RELAYS RETURN TO SAFE STANDBY'
        ],
        svg:
          '<svg viewBox="0 0 640 380" fill="none">' +
            '<line x1="46" y1="42" x2="46" y2="344" stroke="#F59E0B" stroke-width="3"/>' +
            '<line x1="594" y1="42" x2="594" y2="344" stroke="#38BDF8" stroke-width="3"/>' +

            /* Rung 1: R1 via PB1 + R3-NC (Y = 90) */
            '<path d="M46 90 H594" class="svg-wire-base"/>' +
            '<path d="M46 90 H594" class="svg-wire-live green on-0"/>' +
            '<rect x="96" y="72" width="90" height="36" rx="6" fill="#172030" stroke="#34D399"/>' +
            '<text x="141" y="95" text-anchor="middle" class="svg-label-sm">PB1 / R1-NO</text>' +
            '<rect x="266" y="72" width="84" height="36" rx="6" fill="#172030" stroke="#FB7185" stroke-width="1.8"/>' +
            '<text x="308" y="95" text-anchor="middle" class="svg-label-accent">R3-NC</text>' +
            '<text x="308" y="60" text-anchor="middle" class="svg-label-sm">PRIORITY CUT</text>' +
            '<circle cx="514" cy="90" r="24" fill="#172030" stroke="#34D399" stroke-width="2.5" class="svg-node-dim on-0 glow-green-0"/>' +
            '<text x="514" y="95" text-anchor="middle" class="svg-label">R1</text>' +

            /* Rung 2: R2 driven by R1-NO + R3-NC (Y = 186 — 96px spacing!) */
            '<path d="M46 186 H594" class="svg-wire-base"/>' +
            '<path d="M46 186 H594" class="svg-wire-live green on-0"/>' +
            '<rect x="96" y="168" width="90" height="36" rx="6" fill="#172030" stroke="#34D399"/>' +
            '<text x="141" y="191" text-anchor="middle" class="svg-label-sm">R1-NO</text>' +
            '<rect x="266" y="168" width="84" height="36" rx="6" fill="#172030" stroke="#FB7185" stroke-width="1.8"/>' +
            '<text x="308" y="191" text-anchor="middle" class="svg-label-accent">R3-NC</text>' +
            '<circle cx="514" cy="186" r="24" fill="#172030" stroke="#34D399" stroke-width="2.5" class="svg-node-dim on-0 glow-green-0"/>' +
            '<text x="514" y="191" text-anchor="middle" class="svg-label">R2</text>' +

            /* Rung 3: Priority R3 via PB3 + R3-NO Latch (Y = 290 — 104px spacing!) */
            '<path d="M46 290 H594" class="svg-wire-base"/>' +
            '<path d="M46 290 H594" class="svg-wire-live coral on-1"/>' +
            '<rect x="96" y="272" width="114" height="36" rx="6" fill="#172030" stroke="#FB7185" stroke-width="2"/>' +
            '<text x="153" y="295" text-anchor="middle" class="svg-label-sm">PB3 / R3-NO</text>' +
            '<text x="308" y="278" text-anchor="middle" fill="#FB7185" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" class="svg-node-dim on-1">R3 OPENS R3-NC ABOVE ↑</text>' +
            '<circle cx="514" cy="290" r="24" fill="#172030" stroke="#FB7185" stroke-width="2.5" class="svg-node-dim on-1 glow-red-1"/>' +
            '<text x="514" y="295" text-anchor="middle" class="svg-label">R3</text>' +
            '<text x="514" y="332" text-anchor="middle" class="svg-label-sm">MASTER PRIORITY</text>' +
          '</svg>'
      });
    },

    /* SLIDE 11: ATS — Automatic Transfer Switch */
    s11_ats: function () {
      return wrapSchematic({
        title: 'AUTOMATIC TRANSFER SWITCH (ATS) — UTILITY GRID ↔ GENERATOR',
        standard: 'IEC 60947-6-1',
        cycleMs: 4100,
        captions: [
          'STAGE 1/4 · UTILITY GRID NORMAL — KM-GRID CLOSED, LOAD ON MAINS (KM-GEN LOCKED)',
          'STAGE 2/4 · GRID BLACKOUT — KM-GRID OPENS, GENERATOR CRANKS & 12s WARM-UP TIMER',
          'STAGE 3/4 · GENERATOR ONLINE — KM-GEN CLOSES SAFELY, INTERLOCK BLOCKS BACK-FEED',
          'STAGE 4/4 · GRID RESTORED — STABILIZATION CHECK → SAFE RE-TRANSFER TO MAINS'
        ],
        svg:
          '<svg viewBox="0 0 640 370" fill="none">' +
            /* Utility Grid Source */
            '<rect x="34" y="42" width="166" height="92" rx="12" fill="#172030" stroke="#38BDF8" stroke-width="2.2" class="svg-node-dim on-0 on-3 glow-0 glow-3"/>' +
            '<text x="117" y="76" text-anchor="middle" class="svg-label-accent">UTILITY GRID</text>' +
            '<text x="117" y="102" text-anchor="middle" class="svg-label-sm">400V · 50Hz MAINS</text>' +

            /* Standby Generator Source */
            '<rect x="34" y="226" width="166" height="92" rx="12" fill="#172030" stroke="#F59E0B" stroke-width="2.2" class="svg-node-dim on-1 on-2 glow-1 glow-2"/>' +
            '<text x="117" y="260" text-anchor="middle" class="svg-label-accent">STANDBY GEN</text>' +
            '<text x="117" y="286" text-anchor="middle" class="svg-label-sm">AUTO-START + 12s</text>' +

            /* Power Lines into Contactors */
            '<path d="M200 88 H326" class="svg-wire-base"/>' +
            '<path d="M200 88 H326" class="svg-wire-live sky on-0 on-3"/>' +
            '<path d="M200 272 H326" class="svg-wire-base"/>' +
            '<path d="M200 272 H326" class="svg-wire-live on-2"/>' +

            /* KM-GRID Contactor */
            '<rect x="256" y="60" width="96" height="56" rx="8" fill="#182233" stroke="#38BDF8" stroke-width="2" class="svg-node-dim on-0 on-3 glow-0 glow-3"/>' +
            '<text x="304" y="93" text-anchor="middle" class="svg-label">KM-GRID</text>' +

            /* Interlock Link */
            '<line x1="304" y1="116" x2="304" y2="244" stroke="#FB7185" stroke-width="2.4" stroke-dasharray="5 5"/>' +
            '<rect x="242" y="160" width="124" height="36" rx="18" fill="#2A1620" stroke="#FB7185" stroke-width="1.6"/>' +
            '<text x="304" y="183" text-anchor="middle" fill="#FDA4AF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">MECH + NC LOCK</text>' +

            /* KM-GEN Contactor */
            '<rect x="256" y="244" width="96" height="56" rx="8" fill="#182233" stroke="#F59E0B" stroke-width="2" class="svg-node-dim on-2 glow-2"/>' +
            '<text x="304" y="277" text-anchor="middle" class="svg-label">KM-GEN</text>' +

            /* Common Load Bus */
            '<path d="M352 88 H432 V180 H466" class="svg-wire-base"/>' +
            '<path d="M352 88 H432 V180 H466" class="svg-wire-live sky on-0 on-3"/>' +
            '<path d="M352 272 H432 V180 H466" class="svg-wire-base"/>' +
            '<path d="M352 272 H432 V180 H466" class="svg-wire-live on-2"/>' +

            /* Critical Building / Factory Load */
            '<rect x="466" y="122" width="144" height="116" rx="14" fill="#172030" stroke="#34D399" stroke-width="2.4" class="svg-node-dim on-0 on-2 on-3 glow-green-0 glow-green-2 glow-green-3"/>' +
            '<text x="538" y="166" text-anchor="middle" class="svg-label-accent">FACTORY</text>' +
            '<text x="538" y="188" text-anchor="middle" class="svg-label">CRITICAL LOAD</text>' +
            '<text x="538" y="216" text-anchor="middle" class="svg-label-sm on-0 on-3 hide-1 hide-2">ON MAINS</text>' +
            '<text x="538" y="216" text-anchor="middle" class="svg-label-sm on-1 hide-0 hide-2 hide-3">WARMING UP</text>' +
            '<text x="538" y="216" text-anchor="middle" class="svg-label-sm on-2 hide-0 hide-1 hide-3">ON GENSET</text>' +
          '</svg>'
      });
    },

    /* SLIDE 12: 1-PB Toggle Start/Stop & E-Stop Safety Alarm */
    s12_onepb: function () {
      return wrapSchematic({
        title: 'SINGLE PUSH BUTTON (1-PB) TOGGLE & E-STOP ALARM CIRCUIT',
        standard: 'IEC 60204-1',
        captions: [
          'STAGE 1/4 · 1ST PRESS ON PB1 — R1 ENERGIZES & LATCHES OUTPUT RELAY R2 ON',
          'STAGE 2/4 · PB1 RELEASED — R2 STAYS LATCHED ON, PREPARING R3 FOR NEXT PRESS',
          'STAGE 3/4 · 2ND PRESS ON PB1 — R3 ENERGIZES & BREAKS R2 LATCH (OUTPUT OFF)',
          'STAGE 4/4 · MUSHROOM E-STOP PRESSED — HARD POWER CUT + FLASHING FAULT ALARM'
        ],
        svg:
          '<svg viewBox="0 0 640 380" fill="none">' +
            /* Top E-Stop NC Master Cut */
            '<line x1="46" y1="44" x2="46" y2="342" stroke="#F59E0B" stroke-width="3"/>' +
            '<line x1="594" y1="44" x2="594" y2="342" stroke="#38BDF8" stroke-width="3"/>' +

            /* Rung 1: E-Stop & Single PB1 Input (Y = 92) */
            '<path d="M46 92 H594" class="svg-wire-base"/>' +
            '<path d="M46 92 H594" class="svg-wire-live on-0"/>' +
            '<rect x="86" y="74" width="90" height="36" rx="6" fill="#2A1620" stroke="#FB7185" stroke-width="2" class="glow-red-3"/>' +
            '<text x="131" y="97" text-anchor="middle" class="svg-label-sm">E-STOP NC</text>' +
            '<rect x="216" y="74" width="84" height="36" rx="6" fill="#172030" stroke="#38BDF8" stroke-width="2" class="glow-0 glow-2"/>' +
            '<text x="258" y="97" text-anchor="middle" class="svg-label-accent">1-PB NO</text>' +
            '<rect x="340" y="74" width="84" height="36" rx="6" fill="#172030" stroke="#94A3B8"/>' +
            '<text x="382" y="97" text-anchor="middle" class="svg-label-sm">R2-NC</text>' +
            '<circle cx="516" cy="92" r="22" fill="#172030" stroke="#F59E0B" stroke-width="2.2" class="svg-node-dim on-0 glow-0"/>' +
            '<text x="516" y="97" text-anchor="middle" class="svg-label">R1 SET</text>' +

            /* Rung 2: Output Latch Relay R2 (Y = 188 — 96px spacing) */
            '<path d="M46 188 H594" class="svg-wire-base"/>' +
            '<path d="M46 188 H594" class="svg-wire-live green on-0 on-1"/>' +
            '<rect x="136" y="170" width="112" height="36" rx="6" fill="#172030" stroke="#34D399"/>' +
            '<text x="192" y="193" text-anchor="middle" class="svg-label-sm">R1-NO / R2-NO</text>' +
            '<rect x="326" y="170" width="90" height="36" rx="6" fill="#172030" stroke="#FB7185"/>' +
            '<text x="371" y="193" text-anchor="middle" class="svg-label-sm">R3-NC</text>' +
            '<circle cx="516" cy="188" r="24" fill="#172030" stroke="#34D399" stroke-width="2.5" class="svg-node-dim on-0 on-1 glow-green-0 glow-green-1"/>' +
            '<text x="516" y="193" text-anchor="middle" class="svg-label">R2 OUT</text>' +

            /* Rung 3: Reset Relay R3 & E-Stop Alarm (Y = 290 — 102px spacing) */
            '<path d="M46 290 H364" class="svg-wire-base"/>' +
            '<path d="M46 290 H364" class="svg-wire-live sky on-2"/>' +
            '<rect x="108" y="272" width="118" height="36" rx="6" fill="#172030" stroke="#38BDF8"/>' +
            '<text x="167" y="295" text-anchor="middle" class="svg-label-sm">1-PB + R2-NO</text>' +
            '<circle cx="310" cy="290" r="22" fill="#172030" stroke="#38BDF8" stroke-width="2.2" class="svg-node-dim on-2 glow-2"/>' +
            '<text x="310" y="295" text-anchor="middle" class="svg-label">R3 RST</text>' +

            /* Fault Alarm Lamp Box */
            '<g class="svg-node-dim on-3 glow-red-3">' +
              '<rect x="424" y="258" width="144" height="64" rx="10" fill="#2A1620" stroke="#FB7185" stroke-width="2.2"/>' +
              '<text x="496" y="286" text-anchor="middle" fill="#FDA4AF" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" class="blink-on-3">ALARM ON</text>' +
              '<text x="496" y="308" text-anchor="middle" class="svg-label-sm">E-STOP TRIPPED</text>' +
            '</g>' +
          '</svg>'
      });
    },

    /* SLIDE 13: 14-Pin On-Delay Timer Base (H3Y-4 Pinout) */
    s13_timer14: function () {
      return wrapSchematic({
        title: '14-PIN H3Y-4 ON-DELAY TIMER SOCKET & DELAY SWITCHING',
        standard: 'H3Y-4 TIMER',
        captions: [
          'STAGE 1/3 · POWER ON (PINS 13–14) — DIAL COUNTING DOWN, COM STAYS ON NC (1–4)',
          'STAGE 2/3 · WAIT TIME FINISHED — COM FLIPS TO NO (5–8) & TURNS LOAD ON AUTOMATICALLY',
          'STAGE 3/3 · POWER SWITCHED OFF — ALL CONTACTS RESET INSTANTLY BACK TO NC'
        ],
        svg:
          '<svg viewBox="0 0 640 375" fill="none">' +
            /* 14-Pin Socket Body */
            '<rect x="34" y="38" width="322" height="298" rx="14" fill="#172030" stroke="#475569" stroke-width="2"/>' +
            '<text x="195" y="66" text-anchor="middle" class="svg-label-accent">H3Y-4 14-PIN BASE PINOUT</text>' +

            /* Row 1: NC 1-4 */
            '<text x="54" y="108" class="svg-label-sm" style="fill:#FB7185">NC</text>' +
            '<g class="svg-node-dim on-0 on-2 glow-red-0">' +
              '<rect x="92" y="88" width="46" height="32" rx="6" fill="#0F172A" stroke="#FB7185" stroke-width="1.8"/><text x="115" y="109" text-anchor="middle" class="svg-label">1</text>' +
              '<rect x="152" y="88" width="46" height="32" rx="6" fill="#0F172A" stroke="#FB7185" stroke-width="1.8"/><text x="175" y="109" text-anchor="middle" class="svg-label">2</text>' +
              '<rect x="212" y="88" width="46" height="32" rx="6" fill="#0F172A" stroke="#FB7185" stroke-width="1.8"/><text x="235" y="109" text-anchor="middle" class="svg-label">3</text>' +
              '<rect x="272" y="88" width="46" height="32" rx="6" fill="#0F172A" stroke="#FB7185" stroke-width="1.8"/><text x="295" y="109" text-anchor="middle" class="svg-label">4</text>' +
            '</g>' +

            /* Row 2: NO 5-8 */
            '<text x="54" y="168" class="svg-label-sm" style="fill:#34D399">NO</text>' +
            '<g class="svg-node-dim on-1 glow-green-1">' +
              '<rect x="92" y="148" width="46" height="32" rx="6" fill="#0F172A" stroke="#34D399" stroke-width="1.8"/><text x="115" y="169" text-anchor="middle" class="svg-label">5</text>' +
              '<rect x="152" y="148" width="46" height="32" rx="6" fill="#0F172A" stroke="#34D399" stroke-width="1.8"/><text x="175" y="169" text-anchor="middle" class="svg-label">6</text>' +
              '<rect x="212" y="148" width="46" height="32" rx="6" fill="#0F172A" stroke="#34D399" stroke-width="1.8"/><text x="235" y="169" text-anchor="middle" class="svg-label">7</text>' +
              '<rect x="272" y="148" width="46" height="32" rx="6" fill="#0F172A" stroke="#34D399" stroke-width="1.8"/><text x="295" y="169" text-anchor="middle" class="svg-label">8</text>' +
            '</g>' +

            /* Row 3: COM 9-12 */
            '<text x="48" y="228" class="svg-label-sm" style="fill:#38BDF8">COM</text>' +
            '<rect x="92" y="208" width="46" height="32" rx="6" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/><text x="115" y="229" text-anchor="middle" class="svg-label">9</text>' +
            '<rect x="152" y="208" width="46" height="32" rx="6" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/><text x="175" y="229" text-anchor="middle" class="svg-label">10</text>' +
            '<rect x="212" y="208" width="46" height="32" rx="6" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/><text x="235" y="229" text-anchor="middle" class="svg-label">11</text>' +
            '<rect x="272" y="208" width="46" height="32" rx="6" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/><text x="295" y="229" text-anchor="middle" class="svg-label">12</text>' +

            /* Row 4: Coil 13-14 */
            '<text x="48" y="294" class="svg-label-sm" style="fill:#F59E0B">COIL</text>' +
            '<g class="svg-node-dim on-0 on-1 glow-0 glow-1">' +
              '<rect x="108" y="274" width="66" height="34" rx="6" fill="#0F172A" stroke="#F59E0B" stroke-width="2.2"/><text x="141" y="296" text-anchor="middle" class="svg-label-accent">13 (-)</text>' +
              '<rect x="236" y="274" width="66" height="34" rx="6" fill="#0F172A" stroke="#F59E0B" stroke-width="2.2"/><text x="269" y="296" text-anchor="middle" class="svg-label-accent">14 (+)</text>' +
            '</g>' +

            /* Right: On-Delay Timing Chart */
            '<rect x="382" y="38" width="224" height="298" rx="14" fill="#161E2C" stroke="#2C3A52" stroke-width="1.8"/>' +
            '<text x="494" y="68" text-anchor="middle" class="svg-label-accent">HOW DELAY WORKS</text>' +

            '<text x="400" y="108" class="svg-label-sm">POWER (13-14)</text>' +
            '<path d="M400 144 H424 V116 H564 V144 H588" stroke="#F59E0B" stroke-width="2.8" fill="none"/>' +

            '<text x="400" y="196" class="svg-label-sm" style="fill:#34D399">OUTPUT (9 → 5)</text>' +
            '<path d="M400 234 H486 V206 H564 V234 H588" stroke="#34D399" stroke-width="2.8" fill="none"/>' +
            '<line x1="424" y1="114" x2="424" y2="254" stroke="#94A3B8" stroke-dasharray="4 4"/>' +
            '<line x1="486" y1="114" x2="486" y2="254" stroke="#34D399" stroke-dasharray="4 4"/>' +
            '<text x="455" y="256" text-anchor="middle" class="svg-label-accent">WAIT</text>' +

            '<rect x="402" y="278" width="184" height="40" rx="8" fill="#0F172A" stroke="#334155"/>' +
            '<text x="494" y="303" text-anchor="middle" class="svg-label on-0 hide-1 hide-2">COUNTING... NC</text>' +
            '<text x="494" y="303" text-anchor="middle" class="svg-label on-1 hide-0 hide-2" style="fill:#34D399">TIME UP · ON!</text>' +
            '<text x="494" y="303" text-anchor="middle" class="svg-label on-2 hide-0 hide-1">RESET · STANDBY</text>' +
          '</svg>'
      });
    },

    /* SLIDE 14: 8-Pin Digital Counter + 3-Wire NPN Sensor + Traffic Sequencer */
    s14_counter_traffic: function () {
      return wrapSchematic({
        title: '8-PIN DIGITAL COUNTER + 3-WIRE NPN SENSOR & TRAFFIC SEQUENCE',
        standard: 'NPN SINKING · 12V',
        captions: [
          'CYCLE 1/3 · SENSOR PULSE #1 (CV = 01/03) · TRAFFIC TIMER T1: RED LIGHT ACTIVE',
          'CYCLE 2/3 · SENSOR PULSE #2 (CV = 02/03) · TRAFFIC TIMER T2: YELLOW LIGHT ACTIVE',
          'CYCLE 3/3 · SENSOR PULSE #3 (CV = 03/03 = PRESET!) · COUNTER RELAY TRIPS + GREEN ACTIVE'
        ],
        svg:
          '<svg viewBox="0 0 640 370" fill="none">' +
            /* Left: 3-Wire NPN Proximity Sensor */
            '<rect x="30" y="64" width="154" height="170" rx="12" fill="#172030" stroke="#38BDF8" stroke-width="2"/>' +
            '<text x="107" y="92" text-anchor="middle" class="svg-label-accent">NPN SENSOR</text>' +
            '<text x="107" y="114" text-anchor="middle" class="svg-label-sm">3-WIRE INDUCTIVE</text>' +
            '<text x="107" y="150" text-anchor="middle" fill="#D97706" font-family="JetBrains Mono, monospace" font-size="11.5">BRN: +12V DC</text>' +
            '<text x="107" y="176" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="11.5">BLU: 0V GND</text>' +
            '<text x="107" y="202" text-anchor="middle" fill="#E2E8F0" font-family="JetBrains Mono, monospace" font-size="11.5">BLK: NPN OUT</text>' +

            /* Wires Sensor -> 8-Pin Counter */
            '<path d="M184 146 H244" stroke="#D97706" stroke-width="2.5"/>' +
            '<path d="M184 172 H244" stroke="#38BDF8" stroke-width="2.5"/>' +
            '<path d="M184 198 H244" class="svg-wire-live green always"/>' +

            /* Center: 8-Pin Digital Counter */
            '<rect x="244" y="48" width="194" height="266" rx="12" fill="#172030" stroke="#F59E0B" stroke-width="2.2"/>' +
            '<text x="341" y="76" text-anchor="middle" class="svg-label-accent">8-PIN COUNTER</text>' +
            '<rect x="268" y="92" width="146" height="58" rx="8" fill="#090E16" stroke="#34D399" stroke-width="1.8"/>' +
            '<text x="341" y="131" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="30" font-weight="700" class="on-0 hide-1 hide-2">01 / 03</text>' +
            '<text x="341" y="131" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="30" font-weight="700" class="on-1 hide-0 hide-2">02 / 03</text>' +
            '<text x="341" y="131" text-anchor="middle" fill="#F59E0B" font-family="JetBrains Mono, monospace" font-size="30" font-weight="700" class="on-2 hide-0 hide-1">03 / 03</text>' +
            '<text x="341" y="176" text-anchor="middle" class="svg-label-sm">PWR: PIN 2 &amp; 7</text>' +
            '<text x="341" y="198" text-anchor="middle" class="svg-label-sm">NPN IN: PIN 4</text>' +
            '<rect x="268" y="220" width="146" height="36" rx="6" fill="#0F172A" stroke="#34D399" class="svg-node-dim on-2 glow-green-2"/>' +
            '<text x="341" y="243" text-anchor="middle" class="svg-label-sm">OUT RELAY (8-6)</text>' +
            '<text x="341" y="294" text-anchor="middle" class="svg-label-sm">PRESET PV = 03</text>' +

            /* Right: Cascaded Timer Traffic Light Column */
            '<rect x="478" y="48" width="128" height="266" rx="18" fill="#161E2C" stroke="#475569" stroke-width="2"/>' +
            '<text x="542" y="76" text-anchor="middle" class="svg-label-accent">TRAFFIC</text>' +
            '<circle cx="542" cy="124" r="24" fill="#FB7185" class="svg-node-dim on-0 glow-red-0"/>' +
            '<text x="542" y="129" text-anchor="middle" fill="#11161F" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">T1</text>' +
            '<circle cx="542" cy="192" r="24" fill="#F59E0B" class="svg-node-dim on-1 glow-1"/>' +
            '<text x="542" y="197" text-anchor="middle" fill="#11161F" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">T2</text>' +
            '<circle cx="542" cy="260" r="24" fill="#34D399" class="svg-node-dim on-2 glow-green-2"/>' +
            '<text x="542" y="265" text-anchor="middle" fill="#11161F" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">T3</text>' +
          '</svg>'
      });
    },

    /* SLIDE 15: VFD Internal Power Stages + Speed Wave */
    s15_vfd_stages: function () {
      return wrapSchematic({
        title: 'INSIDE A VFD — HOW IT CREATES ADJUSTABLE MOTOR SPEED',
        standard: 'VFD FLOW',
        captions: [
          'MODE 1/2 · HALF SPEED — SMOOTH LOW-SPEED WAVE KEEPS MOTOR COOL & STRONG',
          'MODE 2/2 · FULL SPEED — FAST SMOOTH WAVE DRIVES MOTOR AT FULL RATED SPEED'
        ],
        svg:
          '<svg viewBox="0 0 640 375" fill="none">' +
            /* 3 Internal Stages */
            '<rect x="30" y="48" width="134" height="122" rx="12" fill="#172030" stroke="#F59E0B" stroke-width="2"/>' +
            '<text x="97" y="76" text-anchor="middle" class="svg-label-accent">1. RECTIFIER</text>' +
            '<text x="97" y="108" text-anchor="middle" class="svg-label-sm">Diode Bridge</text>' +
            '<text x="97" y="130" text-anchor="middle" class="svg-label-sm">Wall AC → DC</text>' +
            '<text x="97" y="152" text-anchor="middle" class="svg-label-sm">Fixed Input</text>' +

            '<path d="M164 109 H206" class="svg-wire-live always"/>' +

            '<rect x="206" y="48" width="136" height="122" rx="12" fill="#172030" stroke="#38BDF8" stroke-width="2"/>' +
            '<text x="274" y="76" text-anchor="middle" class="svg-label-accent">2. DC BUS</text>' +
            '<line x1="252" y1="104" x2="296" y2="104" stroke="#38BDF8" stroke-width="3"/>' +
            '<line x1="252" y1="118" x2="296" y2="118" stroke="#38BDF8" stroke-width="3"/>' +
            '<text x="274" y="144" text-anchor="middle" class="svg-label">STEADY DC</text>' +
            '<text x="274" y="160" text-anchor="middle" class="svg-label-sm">Smooth Reserve</text>' +

            '<path d="M342 109 H384" class="svg-wire-live sky always"/>' +

            '<rect x="384" y="48" width="144" height="122" rx="12" fill="#172030" stroke="#34D399" stroke-width="2"/>' +
            '<text x="456" y="76" text-anchor="middle" class="svg-label-accent">3. INVERTER</text>' +
            '<text x="456" y="108" text-anchor="middle" class="svg-label-sm">6 IGBT Switches</text>' +
            '<text x="456" y="130" text-anchor="middle" class="svg-label-sm">DC → Var AC</text>' +
            '<text x="456" y="152" text-anchor="middle" class="svg-label" style="fill:#34D399">COOL TORQUE</text>' +

            '<path d="M528 109 H556" class="svg-wire-live green always"/>' +
            '<circle cx="586" cy="109" r="30" fill="#172030" stroke="#34D399" stroke-width="2.4"/>' +
            '<text x="586" y="114" text-anchor="middle" class="svg-label">M 3~</text>' +

            /* Bottom Live Speed Wave Window */
            '<rect x="30" y="202" width="580" height="142" rx="12" fill="#0B1019" stroke="#283347" stroke-width="1.8"/>' +
            '<line x1="48" y1="274" x2="592" y2="274" stroke="#334155" stroke-dasharray="4 4"/>' +
            '<text x="50" y="226" class="svg-label-accent on-0 hide-1">OUTPUT: SLOW SPEED MODE (SMOOTH GENTLE SPIN)</text>' +
            '<text x="50" y="226" class="svg-label-accent on-1 hide-0">OUTPUT: FULL SPEED MODE (SMOOTH MAXIMUM SPIN)</text>' +

            /* Slow Wave (Stage 0) */
            '<path d="M54 274 Q188 214 322 274 T590 274" stroke="#F59E0B" stroke-width="3" fill="none" class="svg-node-dim on-0 hide-1"/>' +
            '<path d="M54 274 Q188 214 322 274 T590 274" class="svg-wire-live slow on-0 hide-1"/>' +

            /* Full Wave (Stage 1) */
            '<path d="M54 274 Q121 210 188 274 T322 274 T456 274 T590 274" stroke="#34D399" stroke-width="3" fill="none" class="svg-node-dim on-1 hide-0"/>' +
            '<path d="M54 274 Q121 210 188 274 T322 274 T456 274 T590 274" class="svg-wire-live green on-1 hide-0"/>' +
          '</svg>'
      });
    },

    /* SLIDE 16: VFD Soft Start vs Old Hard Start & Energy Savings */
    s16_vfd_curve: function () {
      return wrapSchematic({
        title: 'VFD SOFT-START RAMP & REAL-WORLD POWER SAVINGS',
        standard: 'ENERGY SAVER',
        captions: [
          'VIEW 1/2 · SOFT START — SMOOTH GLIDE UP & DOWN ELIMINATES OLD HARD POWER JOLTS',
          'VIEW 2/2 · HUGE SAVINGS — RUNNING SLIGHTLY SLOWER WITH VFD CUTS ELECTRICITY NEARLY IN HALF'
        ],
        svg:
          '<svg viewBox="0 0 640 370" fill="none">' +
            /* Axes */
            '<line x1="74" y1="54" x2="74" y2="302" stroke="#94A3B8" stroke-width="2"/>' +
            '<line x1="74" y1="302" x2="584" y2="302" stroke="#94A3B8" stroke-width="2"/>' +
            '<text x="34" y="64" class="svg-label-sm">HIGH</text>' +
            '<text x="38" y="182" class="svg-label-sm">MID</text>' +
            '<text x="44" y="306" class="svg-label-sm">OFF</text>' +
            '<text x="546" y="330" text-anchor="middle" class="svg-label-sm">TIME / SPEED →</text>' +

            /* Stage 0: Soft-Start Ramp vs Old Hard Spike */
            '<g class="svg-node-dim on-0 hide-1">' +
              '<text x="330" y="42" text-anchor="middle" class="svg-label-accent">OLD HARD START SPIKE VS SMOOTH VFD RAMP</text>' +
              '<path d="M74 302 L106 72 L144 210 L560 210" stroke="#FB7185" stroke-width="2.5" stroke-dasharray="6 4"/>' +
              '<text x="166" y="88" fill="#FDA4AF" font-family="JetBrains Mono, monospace" font-size="11.5">OLD HARD START JOLT</text>' +
              '<path d="M74 302 L264 118 H464 L560 302" stroke="#34D399" stroke-width="3.5"/>' +
              '<path d="M74 302 L264 118 H464 L560 302" class="svg-wire-live green always"/>' +
              '<text x="364" y="102" text-anchor="middle" class="svg-label" style="fill:#34D399">VFD GENTLE START &amp; STOP</text>' +
              '<text x="180" y="258" text-anchor="middle" class="svg-label-sm">Smooth Up</text>' +
              '<text x="526" y="258" text-anchor="middle" class="svg-label-sm">Smooth Stop</text>' +
            '</g>' +

            /* Stage 1: Power Savings Visual */
            '<g class="svg-node-dim on-1 hide-0">' +
              '<text x="330" y="42" text-anchor="middle" class="svg-label-accent">OLD DAMPER THROTTLE VS SMART VFD SPEED CONTROL</text>' +
              '<path d="M74 210 Q320 130 560 66" stroke="#FB7185" stroke-width="2.5" stroke-dasharray="6 4"/>' +
              '<text x="278" y="128" fill="#FDA4AF" font-family="JetBrains Mono, monospace" font-size="11.5">OLD WAY: FULL SPEED WASTED</text>' +
              '<path d="M74 302 C250 300 410 245 560 66" stroke="#34D399" stroke-width="3.8"/>' +
              '<path d="M74 302 C250 300 410 245 560 66" class="svg-wire-live green always"/>' +
              '<line x1="464" y1="66" x2="464" y2="302" stroke="#F59E0B" stroke-dasharray="4 4"/>' +
              '<circle cx="464" cy="180" r="8" fill="#F59E0B"/>' +
              '<rect x="270" y="196" width="186" height="62" rx="9" fill="#172030" stroke="#34D399" stroke-width="1.8"/>' +
              '<text x="363" y="222" text-anchor="middle" class="svg-label-accent">SLIGHTLY SLOWER</text>' +
              '<text x="363" y="244" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">SAVES 30%–50% BILL!</text>' +
            '</g>' +
          '</svg>'
      });
    },

    /* SLIDE 17: Siemens S7-1200 3-Step Millisecond PLC Scan Cycle */
    s17_plc_scan: function () {
      return wrapSchematic({
        title: 'SIEMENS S7-1200 CONTINUOUS MILLISECOND SCAN CYCLE',
        standard: 'IEC 61131-3',
        captions: [
          'STEP 1/3 · INPUT SCAN — READS SENSORS & BUTTONS INTO PROCESS IMAGE TABLE (%I)',
          'STEP 2/3 · PROGRAM EXECUTION — SOLVES OB1 LADDER LOGIC NETWORKS TOP TO BOTTOM',
          'STEP 3/3 · OUTPUT UPDATE — ENERGIZES PHYSICAL COILS, VALVES & LAMPS (%Q · ~2ms)'
        ],
        svg:
          '<svg viewBox="0 0 640 375" fill="none">' +
            /* Outer Ring Path */
            '<circle cx="320" cy="192" r="118" stroke="#2C3A52" stroke-width="8"/>' +
            '<circle cx="320" cy="192" r="118" class="svg-wire-live green always"/>' +

            /* Center CPU Core */
            '<circle cx="320" cy="192" r="54" fill="#172030" stroke="#38BDF8" stroke-width="2.4"/>' +
            '<text x="320" y="186" text-anchor="middle" class="svg-label-accent">S7-1200</text>' +
            '<text x="320" y="206" text-anchor="middle" class="svg-label-sm">1–10 ms</text>' +

            /* Step 1 Node (Top) */
            '<g class="svg-node-dim on-0 glow-0">' +
              '<rect x="216" y="24" width="208" height="68" rx="12" fill="#172030" stroke="#F59E0B" stroke-width="2.4"/>' +
              '<text x="320" y="52" text-anchor="middle" class="svg-label-accent">1. INPUT SCAN (%I)</text>' +
              '<text x="320" y="74" text-anchor="middle" class="svg-label-sm">Push Buttons &amp; Sensors</text>' +
            '</g>' +

            /* Step 2 Node (Bottom Right) */
            '<g class="svg-node-dim on-1 glow-1">' +
              '<rect x="404" y="252" width="208" height="74" rx="12" fill="#172030" stroke="#38BDF8" stroke-width="2.4"/>' +
              '<text x="508" y="282" text-anchor="middle" class="svg-label-accent">2. LADDER LOGIC</text>' +
              '<text x="508" y="304" text-anchor="middle" class="svg-label-sm">OB1 Networks + %DB / %M</text>' +
            '</g>' +

            /* Step 3 Node (Bottom Left) */
            '<g class="svg-node-dim on-2 glow-green-2">' +
              '<rect x="28" y="252" width="208" height="74" rx="12" fill="#172030" stroke="#34D399" stroke-width="2.4"/>' +
              '<text x="132" y="282" text-anchor="middle" class="svg-label-accent">3. OUTPUT (%Q)</text>' +
              '<text x="132" y="304" text-anchor="middle" class="svg-label-sm">Contactors, VFDs, Lamps</text>' +
            '</g>' +
          '</svg>'
      });
    },

    /* SLIDE 18: S7-1200 Conveyor Box Counter (4-Network Ladder + CTU %DB1 + 1Hz Lamp) */
    s18_plc_conveyor: function () {
      return wrapSchematic({
        title: 'S7-1200 CONVEYOR BOX COUNTER — CTU %DB1 & 1Hz BATCH LAMP',
        standard: 'TIA PORTAL LAD',
        captions: [
          'STAGE 1/3 · CONVEYOR RUNNING (%Q0.0 ON) — BOX #8 PASSING PHOTO-SENSOR %I0.2',
          'STAGE 2/3 · BOX #10 DETECTED — CTU %DB1 REACHES CV = PV (10/10), %DB1.Q GOES HIGH',
          'STAGE 3/3 · BATCH FULL — CONVEYOR %Q0.0 STOPS & 1Hz CLOCK %M0.5 FLASHES LAMP %Q0.1'
        ],
        svg:
          '<svg viewBox="0 0 640 385" fill="none">' +
            /* Top Mini Conveyor Visual */
            '<rect x="30" y="24" width="580" height="84" rx="10" fill="#161E2C" stroke="#2C3A52"/>' +
            '<rect x="52" y="76" width="440" height="16" rx="8" fill="#334155"/>' +
            '<line x1="62" y1="84" x2="480" y2="84" class="svg-wire-live green on-0 on-1"/>' +
            /* Moving Boxes */
            '<rect x="130" y="44" width="38" height="32" rx="4" fill="#D97706" stroke="#FDE68A" class="svg-node-dim on-0"/>' +
            '<rect x="284" y="44" width="38" height="32" rx="4" fill="#D97706" stroke="#FDE68A" class="svg-node-dim on-1 glow-1"/>' +
            '<rect x="412" y="44" width="38" height="32" rx="4" fill="#D97706" stroke="#FDE68A" class="svg-node-dim on-2"/>' +
            /* Photoelectric Sensor Beam */
            '<rect x="292" y="28" width="22" height="10" rx="2" fill="#38BDF8"/>' +
            '<line x1="303" y1="38" x2="303" y2="76" stroke="#FB7185" stroke-width="2" stroke-dasharray="3 3"/>' +
            '<text x="356" y="39" class="svg-label-sm">%I0.2 SENSOR</text>' +
            /* Batch Full 1Hz Lamp */
            '<circle cx="554" cy="64" r="22" fill="#172030" stroke="#F59E0B" stroke-width="2.2" class="svg-node-dim on-2 glow-2"/>' +
            '<g class="svg-node-dim on-2 hide-0 hide-1"><circle cx="554" cy="64" r="13" fill="#F59E0B" class="blink-on-2"/></g>' +
            '<text x="554" y="99" text-anchor="middle" class="svg-label-sm">%Q0.1 1Hz</text>' +

            /* 4-Network Ladder Rail */
            '<line x1="46" y1="126" x2="46" y2="366" stroke="#F59E0B" stroke-width="3"/>' +
            '<line x1="594" y1="126" x2="594" y2="366" stroke="#38BDF8" stroke-width="3"/>' +

            /* NW1: Conveyor Motor %Q0.0 (Y = 160) */
            '<text x="58" y="142" class="svg-label-sm">NW1: MOTOR</text>' +
            '<path d="M46 164 H594" class="svg-wire-base"/>' +
            '<path d="M46 164 H594" class="svg-wire-live green on-0 on-1"/>' +
            '<rect x="148" y="148" width="84" height="30" rx="4" fill="#11161F" stroke="#34D399"/>' +
            '<text x="190" y="168" text-anchor="middle" class="svg-label-sm">%I0.0 / Q0.0</text>' +
            '<rect x="296" y="148" width="82" height="30" rx="4" fill="#11161F" stroke="#FB7185"/>' +
            '<text x="337" y="168" text-anchor="middle" class="svg-label-sm">/%DB1.Q</text>' +
            '<circle cx="520" cy="164" r="18" fill="#172030" stroke="#34D399" stroke-width="2" class="svg-node-dim on-0 on-1 glow-green-0 glow-green-1"/>' +
            '<text x="520" y="169" text-anchor="middle" class="svg-label-sm">%Q0.0</text>' +

            /* NW2: CTU %DB1 Counter Block (Y = 244 — 84px below NW1!) */
            '<text x="58" y="216" class="svg-label-sm">NW2: COUNTER</text>' +
            '<path d="M46 244 H360" class="svg-wire-base"/>' +
            '<path d="M46 244 H360" class="svg-wire-live on-1"/>' +
            '<rect x="148" y="228" width="84" height="30" rx="4" fill="#11161F" stroke="#38BDF8"/>' +
            '<text x="190" y="248" text-anchor="middle" class="svg-label-sm">%I0.2 (P)</text>' +
            '<rect x="360" y="210" width="186" height="72" rx="8" fill="#172030" stroke="#F59E0B" stroke-width="2" class="glow-1 glow-2"/>' +
            '<text x="453" y="232" text-anchor="middle" class="svg-label-accent">CTU · %DB1</text>' +
            '<text x="453" y="254" text-anchor="middle" class="svg-label-sm">PV = 10</text>' +
            '<text x="453" y="272" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="11.5" class="on-0 hide-1 hide-2">CV = 08</text>' +
            '<text x="453" y="272" text-anchor="middle" fill="#F59E0B" font-family="JetBrains Mono, monospace" font-size="11.5" class="on-1 on-2 hide-0">CV = 10 (Q=1)</text>' +

            /* NW3: 1Hz Batch Full Lamp %Q0.1 (Y = 334 — 90px below NW2!) */
            '<text x="58" y="312" class="svg-label-sm">NW3: 1Hz LAMP</text>' +
            '<path d="M46 334 H594" class="svg-wire-base"/>' +
            '<path d="M46 334 H594" class="svg-wire-live on-2"/>' +
            '<rect x="148" y="318" width="84" height="30" rx="4" fill="#11161F" stroke="#F59E0B"/>' +
            '<text x="190" y="338" text-anchor="middle" class="svg-label-sm">%DB1.Q</text>' +
            '<rect x="296" y="318" width="96" height="30" rx="4" fill="#11161F" stroke="#38BDF8"/>' +
            '<text x="344" y="338" text-anchor="middle" class="svg-label-sm">%M0.5 (1Hz)</text>' +
            '<circle cx="520" cy="334" r="18" fill="#172030" stroke="#F59E0B" stroke-width="2" class="svg-node-dim on-2 glow-2"/>' +
            '<text x="520" y="339" text-anchor="middle" class="svg-label-sm">%Q0.1</text>' +
          '</svg>'
      });
    },

    /* SLIDE 19: PLC Water Tank Hysteresis Control (20%-85%) + Traffic TON */
    s19_plc_tank: function () {
      return wrapSchematic({
        title: 'S7-1200 WATER TANK HYSTERESIS LEVEL CONTROL (20%–85%)',
        standard: 'HYSTERESIS LAD',
        captions: [
          'STAGE 1/3 · LEVEL ≤ 20% — LOW SENSOR %I0.4 LATCHES PUMP %Q0.3 ON',
          'STAGE 2/3 · FILLING (55% DEADBAND) — PUMP STAYS LATCHED VIA %Q0.3 SEAL (NO CHATTER)',
          'STAGE 3/3 · LEVEL ≥ 85% — HIGH SENSOR %I0.5 CUTS PUMP OFF · TANK DRAINS SAFELY'
        ],
        svg:
          '<svg viewBox="0 0 640 375" fill="none">' +
            /* Left: Industrial Water Tank */
            '<rect x="44" y="54" width="174" height="236" rx="12" fill="#0F172A" stroke="#64748B" stroke-width="2.5"/>' +
            /* Water Level Fills */
            '<rect x="48" y="236" width="166" height="50" rx="6" fill="rgba(56,189,248,0.45)" class="svg-node-dim on-0 hide-1 hide-2"/>' +
            '<rect x="48" y="156" width="166" height="130" rx="6" fill="rgba(56,189,248,0.52)" class="svg-node-dim on-1 hide-0 hide-2"/>' +
            '<rect x="48" y="88" width="166" height="198" rx="6" fill="rgba(52,211,153,0.52)" class="svg-node-dim on-2 hide-0 hide-1"/>' +

            /* Level Markers */
            '<line x1="36" y1="90" x2="232" y2="90" stroke="#FB7185" stroke-width="2" stroke-dasharray="5 4"/>' +
            '<text x="131" y="82" text-anchor="middle" fill="#FDA4AF" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700">HIGH 85% (%I0.5)</text>' +

            '<line x1="36" y1="236" x2="232" y2="236" stroke="#F59E0B" stroke-width="2" stroke-dasharray="5 4"/>' +
            '<text x="131" y="228" text-anchor="middle" class="svg-label-accent">LOW 20% (%I0.4)</text>' +

            /* Pump Inlet Pipe */
            '<path d="M131 322 V290" class="svg-wire-base"/>' +
            '<path d="M131 322 V290" class="svg-wire-live green on-0 on-1"/>' +
            '<rect x="64" y="314" width="134" height="36" rx="8" fill="#172030" stroke="#34D399" stroke-width="2" class="svg-node-dim on-0 on-1 glow-green-0 glow-green-1"/>' +
            '<text x="131" y="337" text-anchor="middle" class="svg-label">PUMP %Q0.3</text>' +

            /* Right: Hysteresis Latching Ladder + TON Traffic Strip */
            '<text x="444" y="46" text-anchor="middle" class="svg-label-accent">HYSTERESIS LATCH LADDER</text>' +
            '<line x1="274" y1="62" x2="274" y2="232" stroke="#F59E0B" stroke-width="3"/>' +
            '<line x1="608" y1="62" x2="608" y2="232" stroke="#38BDF8" stroke-width="3"/>' +

            '<path d="M274 112 H608" class="svg-wire-base"/>' +
            '<path d="M274 112 H608" class="svg-wire-live green on-0"/>' +
            '<path d="M402 112 H608" class="svg-wire-live green on-1"/>' +
            '<path d="M274 112 V186 H402 V112" class="svg-wire-base"/>' +
            '<path d="M274 112 V186 H402 V112" class="svg-wire-live green on-1"/>' +

            '<rect x="302" y="96" width="84" height="32" rx="5" fill="#11161F" stroke="#F59E0B"/>' +
            '<text x="344" y="117" text-anchor="middle" class="svg-label-sm">LOW %I0.4</text>' +

            '<rect x="302" y="170" width="84" height="32" rx="5" fill="#11161F" stroke="#34D399"/>' +
            '<text x="344" y="191" text-anchor="middle" class="svg-label-sm">SEAL %Q0.3</text>' +

            '<rect x="424" y="96" width="84" height="32" rx="5" fill="#11161F" stroke="#FB7185"/>' +
            '<text x="466" y="117" text-anchor="middle" class="svg-label-sm">/HIGH I0.5</text>' +

            '<circle cx="554" cy="112" r="22" fill="#172030" stroke="#34D399" stroke-width="2.2" class="svg-node-dim on-0 on-1 glow-green-0 glow-green-1"/>' +
            '<text x="554" y="117" text-anchor="middle" class="svg-label-sm">%Q0.3</text>' +

            /* Bottom Traffic TON Strip */
            '<rect x="274" y="256" width="334" height="92" rx="12" fill="#161E2C" stroke="#2C3A52"/>' +
            '<text x="441" y="282" text-anchor="middle" class="svg-label-accent">TRAFFIC SEQUENCER (IEC TON TIMERS)</text>' +
            '<circle cx="336" cy="318" r="16" fill="#FB7185" class="svg-node-dim on-0 glow-red-0"/>' +
            '<text x="378" y="323" class="svg-label-sm">→</text>' +
            '<circle cx="441" cy="318" r="16" fill="#F59E0B" class="svg-node-dim on-1 glow-1"/>' +
            '<text x="484" y="323" class="svg-label-sm">→</text>' +
            '<circle cx="546" cy="318" r="16" fill="#34D399" class="svg-node-dim on-2 glow-green-2"/>' +
          '</svg>'
      });
    },

    /* SLIDE 20: HMI SCADA PROFINET Data Flow */
    s20_hmi_scada: function () {
      return wrapSchematic({
        title: 'PROFINET FIELD → S7-1200 PLC → KTP700 HMI SCADA LOOP',
        standard: 'PROFINET / TCP',
        captions: [
          'STEP 1/3 · FIELD SENSORS SEND LEVEL, SPEED & FAULT DATA TO S7-1200 (%I)',
          'STEP 2/3 · KTP700 HMI UPDATES LIVE GAUGES, ALARMS & PRODUCTION COUNTERS',
          'STEP 3/3 · OPERATOR SETPOINTS FLOW BACK VIA PROFINET TO DRIVE VFD & MOTORS'
        ],
        svg:
          '<svg viewBox="0 0 640 360" fill="none">' +
            /* Node 1: Field Devices */
            '<rect x="28" y="88" width="154" height="176" rx="14" fill="#172030" stroke="#F59E0B" stroke-width="2" class="svg-node-dim on-0 on-2 glow-0"/>' +
            '<text x="105" y="122" text-anchor="middle" class="svg-label-accent">FIELD LAYER</text>' +
            '<text x="105" y="154" text-anchor="middle" class="svg-label-sm">• Proximity Sensors</text>' +
            '<text x="105" y="180" text-anchor="middle" class="svg-label-sm">• Float Switches</text>' +
            '<text x="105" y="206" text-anchor="middle" class="svg-label-sm">• 3Φ Motors + VFD</text>' +
            '<text x="105" y="232" text-anchor="middle" class="svg-label-sm">• ATS Contactors</text>' +

            /* Link 1 */
            '<path d="M182 154 H244" class="svg-wire-live on-0"/>' +
            '<path d="M244 202 H182" class="svg-wire-live green rev on-2"/>' +
            '<text x="213" y="142" text-anchor="middle" class="svg-label-sm">24V I/O</text>' +

            /* Node 2: S7-1200 PLC */
            '<rect x="244" y="72" width="152" height="208" rx="14" fill="#172030" stroke="#38BDF8" stroke-width="2.4" class="glow-0 glow-1 glow-2"/>' +
            '<text x="320" y="108" text-anchor="middle" class="svg-label-accent">S7-1200 PLC</text>' +
            '<rect x="266" y="128" width="108" height="44" rx="7" fill="#0F172A" stroke="#38BDF8"/>' +
            '<text x="320" y="155" text-anchor="middle" class="svg-label-sm">CPU 1214C</text>' +
            '<text x="320" y="204" text-anchor="middle" class="svg-label-sm">LADDER + %DB</text>' +
            '<text x="320" y="230" text-anchor="middle" class="svg-label-sm">PROFINET PORT</text>' +
            '<text x="320" y="256" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="11">RUN · 100Mbps</text>' +

            /* Link 2 */
            '<path d="M396 154 H458" class="svg-wire-live sky on-1"/>' +
            '<path d="M458 202 H396" class="svg-wire-live green rev on-2"/>' +
            '<text x="427" y="142" text-anchor="middle" class="svg-label-sm">PROFINET</text>' +

            /* Node 3: HMI / SCADA */
            '<rect x="458" y="88" width="154" height="176" rx="14" fill="#172030" stroke="#34D399" stroke-width="2.2" class="svg-node-dim on-1 on-2 glow-green-1"/>' +
            '<text x="535" y="122" text-anchor="middle" class="svg-label-accent">KTP700 HMI</text>' +
            '<rect x="478" y="140" width="114" height="58" rx="6" fill="#0B1019" stroke="#34D399"/>' +
            '<text x="535" y="164" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">42.5 Hz · OK</text>' +
            '<text x="535" y="185" text-anchor="middle" class="svg-label-sm">TANK: 68%</text>' +
            '<text x="535" y="226" text-anchor="middle" class="svg-label-sm">Alarms · Trends</text>' +
            '<text x="535" y="246" text-anchor="middle" class="svg-label-sm">Touch Controls</text>' +
          '</svg>'
      });
    },

    /* SLIDE 21: Future Project Architecture Flowchart */
    s21_future_arch: function () {
      return wrapSchematic({
        title: 'SMART SOLAR-GRID HYBRID ATS + IoT PLC & VFD ARCHITECTURE',
        standard: 'FUTURE PROJECT',
        captions: [
          'FLOW 1/3 · MULTI-SOURCE SENSING — SOLAR PV, UTILITY GRID & GENSET MONITORED BY ATS',
          'FLOW 2/3 · INTELLIGENT CONTROL — S7-1200 PLC OPTIMIZES VFD SPEED & LOAD SHEDDING',
          'FLOW 3/3 · CLOUD TELEMETRY — ESP32/MQTT STREAMING LIVE kWh & ALERTS TO MOBILE APP'
        ],
        svg:
          '<svg viewBox="0 0 640 375" fill="none">' +
            /* Column 1: 3 Energy Sources */
            '<rect x="24" y="42" width="132" height="74" rx="10" fill="#172030" stroke="#F59E0B" stroke-width="2" class="glow-0"/>' +
            '<text x="90" y="74" text-anchor="middle" class="svg-label-accent">SOLAR PV</text>' +
            '<text x="90" y="96" text-anchor="middle" class="svg-label-sm">Priority #1</text>' +

            '<rect x="24" y="148" width="132" height="74" rx="10" fill="#172030" stroke="#38BDF8" stroke-width="2"/>' +
            '<text x="90" y="180" text-anchor="middle" class="svg-label">UTILITY GRID</text>' +
            '<text x="90" y="202" text-anchor="middle" class="svg-label-sm">Priority #2</text>' +

            '<rect x="24" y="254" width="132" height="74" rx="10" fill="#172030" stroke="#FB7185" stroke-width="2"/>' +
            '<text x="90" y="286" text-anchor="middle" class="svg-label">GENERATOR</text>' +
            '<text x="90" y="308" text-anchor="middle" class="svg-label-sm">Priority #3</text>' +

            /* Wires Sources -> Hybrid ATS */
            '<path d="M156 79 H192 V185 H214 M156 185 H214 M156 291 H192 V185" class="svg-wire-base"/>' +
            '<path d="M156 79 H192 V185 H214" class="svg-wire-live on-0 on-1 on-2"/>' +
            '<path d="M156 185 H214" class="svg-wire-live sky on-0"/>' +

            /* Column 2: Motorized Hybrid ATS */
            '<rect x="214" y="114" width="126" height="142" rx="12" fill="#182233" stroke="#34D399" stroke-width="2.2" class="glow-0 glow-1"/>' +
            '<text x="277" y="154" text-anchor="middle" class="svg-label-accent">HYBRID</text>' +
            '<text x="277" y="176" text-anchor="middle" class="svg-label">SMART ATS</text>' +
            '<text x="277" y="206" text-anchor="middle" class="svg-label-sm">Zero-Glitch</text>' +
            '<text x="277" y="226" text-anchor="middle" class="svg-label-sm">Interlocked</text>' +

            /* Wire ATS -> PLC/VFD Core */
            '<path d="M340 185 H384" class="svg-wire-live green on-1 on-2"/>' +

            /* Column 3: PLC + VFD + IoT */
            '<rect x="384" y="48" width="230" height="114" rx="12" fill="#172030" stroke="#38BDF8" stroke-width="2" class="glow-1"/>' +
            '<text x="499" y="80" text-anchor="middle" class="svg-label-accent">S7-1200 + VFD CORE</text>' +
            '<text x="499" y="106" text-anchor="middle" class="svg-label-sm">Auto Frequency Ramp (25–50Hz)</text>' +
            '<text x="499" y="130" text-anchor="middle" class="svg-label-sm">35–45% Pump/Fan Energy Cut</text>' +

            '<path d="M499 162 V214" class="svg-wire-live on-2"/>' +

            '<rect x="384" y="214" width="230" height="114" rx="12" fill="#172030" stroke="#F59E0B" stroke-width="2" class="glow-2"/>' +
            '<text x="499" y="246" text-anchor="middle" class="svg-label-accent">HMI + IoT CLOUD</text>' +
            '<text x="499" y="272" text-anchor="middle" class="svg-label-sm">ESP32 / MQTT Live Dashboard</text>' +
            '<text x="499" y="296" text-anchor="middle" class="svg-label-sm">SMS Fault &amp; kWh Analytics</text>' +
          '</svg>'
      });
    },

    /* SLIDE 22: Auto-Looping Smart Quality-Sorting & Packaging Line Showcase */
    s22_future_showcase: function () {
      return wrapSchematic({
        title: 'LIVE AUTO-LOOPING QUALITY-SORTING & PACKAGING LINE',
        standard: 'PLC + VFD LINE',
        cycleMs: 4200,
        captions: [
          'STATE 1/3 · GOOD PRODUCT SCAN — VFD BELT GLIDES SMOOTHLY · ITEM PASSES TO GOOD CARTON',
          'STATE 2/3 · DEFECT DETECTED — S7-1200 FIRES PNEUMATIC PUSHER INTO REJECT BIN AUTOMATICALLY',
          'STATE 3/3 · BATCH COMPLETE (10/10) — VFD SOFT-STOPS, READY BEACON FLASHES & HMI LOGS STATS'
        ],
        svg:
          '<svg viewBox="0 0 640 345" fill="none">' +
            /* Top Control Layer: VFD -> S7-1200 PLC -> KTP700 HMI */
            '<rect x="28" y="22" width="156" height="66" rx="10" fill="#172030" stroke="#34D399" stroke-width="2" class="glow-green-0 glow-green-1"/>' +
            '<text x="106" y="48" text-anchor="middle" class="svg-label-accent">VFD DRIVE</text>' +
            '<text x="106" y="70" text-anchor="middle" class="svg-label-sm on-0 on-1 hide-2">SMOOTH BELT RUN</text>' +
            '<text x="106" y="70" text-anchor="middle" class="svg-label-sm on-2 hide-0 hide-1">SOFT RAMP STOP</text>' +

            '<path d="M184 55 H238" class="svg-wire-live green always"/>' +

            '<rect x="238" y="22" width="164" height="66" rx="10" fill="#172030" stroke="#38BDF8" stroke-width="2.4" class="glow-0 glow-1 glow-2"/>' +
            '<text x="320" y="48" text-anchor="middle" class="svg-label-accent">S7-1200 PLC</text>' +
            '<text x="320" y="70" text-anchor="middle" class="svg-label-sm">INSPECT · SORT · COUNT</text>' +

            '<path d="M402 55 H456" class="svg-wire-live sky always"/>' +

            '<rect x="456" y="22" width="156" height="66" rx="10" fill="#172030" stroke="#F59E0B" stroke-width="2" class="glow-2"/>' +
            '<text x="534" y="48" text-anchor="middle" class="svg-label-accent">KTP700 HMI</text>' +
            '<text x="534" y="70" text-anchor="middle" class="svg-label-sm on-0 hide-1 hide-2">GOOD: 09 · BAD: 01</text>' +
            '<text x="534" y="70" text-anchor="middle" class="svg-label-sm on-1 hide-0 hide-2" style="fill:#FDA4AF">REJECT +1 LOGGED</text>' +
            '<text x="534" y="70" text-anchor="middle" class="svg-label-sm on-2 hide-0 hide-1" style="fill:#34D399">BATCH 10/10 READY</text>' +

            /* Vertical Control Links from PLC to Sensor & Pusher */
            '<path d="M276 88 V130" class="svg-wire-live sky on-0 on-1"/>' +
            '<path d="M372 88 V130" class="svg-wire-live coral on-1"/>' +

            /* Inspection Sensor Head */
            '<rect x="234" y="130" width="84" height="26" rx="6" fill="#1E293B" stroke="#38BDF8" stroke-width="1.8" class="glow-0 glow-1"/>' +
            '<text x="276" y="147" text-anchor="middle" class="svg-label-sm">OPTICAL EYE</text>' +
            '<line x1="276" y1="156" x2="276" y2="206" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4 3" class="svg-node-dim on-0"/>' +
            '<line x1="276" y1="156" x2="276" y2="206" stroke="#FB7185" stroke-width="2.5" stroke-dasharray="4 3" class="svg-node-dim on-1 hide-0 hide-2"/>' +

            /* Pneumatic Reject Pusher Unit */
            '<rect x="334" y="130" width="86" height="26" rx="6" fill="#2A1620" stroke="#FB7185" stroke-width="1.8" class="svg-node-dim on-1 glow-red-1"/>' +
            '<text x="377" y="147" text-anchor="middle" class="svg-label-sm">PUSHER ARM</text>' +
            /* Pusher Rod Extended on Stage 1 */
            '<line x1="377" y1="156" x2="377" y2="236" stroke="#FB7185" stroke-width="5" stroke-linecap="round" class="svg-node-dim on-1 hide-0 hide-2"/>' +
            '<rect x="363" y="232" width="28" height="8" rx="3" fill="#FDA4AF" class="svg-node-dim on-1 hide-0 hide-2"/>' +

            /* Main Conveyor Belt */
            '<rect x="34" y="206" width="446" height="24" rx="12" fill="#253247" stroke="#475569" stroke-width="1.8"/>' +
            '<line x1="48" y1="218" x2="464" y2="218" class="svg-wire-live green on-0 on-1"/>' +
            '<circle cx="52" cy="218" r="7" fill="#94A3B8"/>' +
            '<circle cx="462" cy="218" r="7" fill="#94A3B8"/>' +
            '<text x="96" y="250" text-anchor="middle" class="svg-label-sm">VFD MOTOR BELT</text>' +

            /* Products on Belt per Stage */
            /* Stage 0: Good Green Boxes gliding cleanly */
            '<g class="svg-node-dim on-0 hide-1 hide-2">' +
              '<rect x="116" y="172" width="38" height="34" rx="5" fill="#10B981" stroke="#A7F3D0" stroke-width="1.8"/>' +
              '<text x="135" y="193" text-anchor="middle" fill="#07120F" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">OK</text>' +
              '<rect x="257" y="172" width="38" height="34" rx="5" fill="#10B981" stroke="#A7F3D0" stroke-width="1.8"/>' +
              '<text x="276" y="193" text-anchor="middle" fill="#07120F" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">OK</text>' +
            '</g>' +

            /* Stage 1: Red Defective Box pushed down into Reject Bin */
            '<g class="svg-node-dim on-1 hide-0 hide-2">' +
              '<rect x="116" y="172" width="38" height="34" rx="5" fill="#10B981" stroke="#A7F3D0" stroke-width="1.8"/>' +
              '<text x="135" y="193" text-anchor="middle" fill="#07120F" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">OK</text>' +
              '<rect x="358" y="244" width="38" height="30" rx="5" fill="#FB7185" stroke="#FECDD3" stroke-width="1.8"/>' +
              '<text x="377" y="263" text-anchor="middle" fill="#11161F" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">BAD</text>' +
            '</g>' +

            /* Stage 2: Belt Paused, Carton Full */
            '<g class="svg-node-dim on-2 hide-0 hide-1">' +
              '<rect x="176" y="172" width="38" height="34" rx="5" fill="#10B981" stroke="#A7F3D0" stroke-width="1.8"/>' +
              '<text x="195" y="193" text-anchor="middle" fill="#07120F" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">WAIT</text>' +
            '</g>' +

            /* Reject Bin (Bottom Center) */
            '<rect x="314" y="280" width="126" height="48" rx="9" fill="#2A1620" stroke="#FB7185" stroke-width="2" class="svg-node-dim on-1 glow-red-1"/>' +
            '<text x="377" y="309" text-anchor="middle" class="svg-label" style="fill:#FDA4AF">REJECT BIN</text>' +

            /* Good Packaging Carton (Right Side) + Batch Ready Beacon */
            '<rect x="498" y="174" width="114" height="92" rx="12" fill="#172030" stroke="#34D399" stroke-width="2.2" class="glow-green-0 glow-green-2"/>' +
            '<text x="555" y="204" text-anchor="middle" class="svg-label-accent">PACK BOX</text>' +
            '<text x="555" y="228" text-anchor="middle" class="svg-label-sm on-0 on-1 hide-2">FILLING 9/10</text>' +
            '<text x="555" y="228" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" class="on-2 hide-0 hide-1">FULL 10/10!</text>' +
            '<text x="555" y="250" text-anchor="middle" class="svg-label-sm">GOOD LANE</text>' +

            /* Batch Ready Flashing Beacon */
            '<circle cx="555" cy="136" r="20" fill="#172030" stroke="#F59E0B" stroke-width="2" class="svg-node-dim on-2 glow-2"/>' +
            '<g class="svg-node-dim on-2 hide-0 hide-1"><circle cx="555" cy="136" r="12" fill="#F59E0B" class="blink-on-2"/></g>' +
            '<text x="555" y="108" text-anchor="middle" class="svg-label-sm">READY LAMP</text>' +
          '</svg>'
      });
    }
  };

  window.AUTO_DECK.Diagrams = {
    instituteLogoSVG: instituteLogoSVG,
    memberPortraitSVG: memberPortraitSVG,
    hardwareFallbackSVG: hardwareFallbackSVG,
    render: function (id) {
      return DIAGRAMS[id] ? DIAGRAMS[id]() : '';
    }
  };
})();

