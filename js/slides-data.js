/* ==========================================================================
   DIRECT 22-SLIDE PRACTICAL PRESENTATION DATA (ZERO MATH — PURE HOW-IT-WORKS)
   Focus: How things worked BEFORE (Old Way) -> What I Learned & How It Works
   ========================================================================== */

(function () {
  window.AUTO_DECK = window.AUTO_DECK || {};

  /* ------------------------------------------------------------------------
     1. EDITABLE INSTITUTE & PRESENTATION DETAILS
     ------------------------------------------------------------------------ */
  var DECK_CONFIG = {
    instituteName: 'Polytechnic Institute', // <-- EDIT: Enter your Polytechnic Institute Name
    instituteLogo: 'assets/logo.png',
    department: 'Department of Electrical Technology',
    programTitle: 'Electrical & Industrial Automation',
    programSubtitle: 'My 3-Month Industrial Attachment Practical Showcase — What I Learned, How Older Systems Worked Before, and How Modern Automation Works Today',
    sessionTag: '3-Month Industrial Attachment',

    sections: [
      {
        id: 1,
        code: '01',
        ribbon: '01 Wiring',
        title: 'Domestic Wiring & Workshop Safety',
        range: 'Slides 02–05',
        summary: 'Safe dead-testing, proper home wiring, human shock protection, and two-way stairs control.'
      },
      {
        id: 2,
        code: '02',
        ribbon: '02 Motors',
        title: '3-Phase Industrial Motor Control',
        range: 'Slides 06–09',
        summary: 'Motor terminal wiring, safe push-button DOL start, Forward/Reverse, and smooth Star-Delta.'
      },
      {
        id: 3,
        code: '03',
        ribbon: '03 Relays',
        title: 'Relay Logic, Interlocks & ATS Power',
        range: 'Slides 10–13',
        summary: 'Self-holding memory relays, priority override, automatic Grid↔Generator changeover, and 1-button toggle.'
      },
      {
        id: 4,
        code: '04',
        ribbon: '04 VFDs',
        title: 'Timers, Counters & VFD Speed Drives',
        range: 'Slides 14–17',
        summary: 'Automatic time delays, sensor product counting, and smooth VFD motor speed & power saving.'
      },
      {
        id: 5,
        code: '05',
        ribbon: '05 PLC',
        title: 'Siemens S7-1200 PLC & Touch HMI',
        range: 'Slides 18–21',
        summary: 'Replacing giant relay cabinets with smart PLC conveyor, water tank, traffic, and touchscreen control.'
      }
    ]
  };

  /* ------------------------------------------------------------------------
     2. 20 PRACTICAL TECHNICAL SLIDES (Slides 02–21 in Deck)
     Structure on every slide:
       Card 1: Before (How It Worked Before / Problem)
       Card 2: How It Works Now (What I Learned & Practiced)
       Right/Left: Auto-Animated Practical Visual Diagram
       Bottom: Simple Everyday Real-World Example
     ------------------------------------------------------------------------ */
  var TECHNICAL_SLIDES = [
    /* ===================== SECTION 1 (SLIDES 02–05) ===================== */
    {
      slideNo: 1,
      memberId: 1,
      sectionLabel: 'Section 01 · Wiring & Safety',
      title: 'Workshop Safety: Checking Zero Power Before Touching Wires',
      subtitle: 'How electrical maintenance used to carry hidden risks — and the safe 4-step habit I practiced every day.',
      leftBlocks: [
        {
          title: 'How Work Was Done Before (The Old Risk)',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Guessing by Switch Position:</strong> Technicians only flipped a switch OFF and trusted nobody else would turn it back ON.',
            '<strong>Hidden Live Wires:</strong> Faulty switches or mixed circuits could leave a wire live even when the panel looked off.'
          ]
        },
        {
          title: 'How We Work Safely Now (What I Practiced)',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>Step 1 — Switch Off & Lock (LOTO):</strong> Turn off the main breaker and put a personal padlock + danger tag on it.',
            '<strong>Step 2 — Verify Zero Voltage:</strong> Test the wires with a digital multimeter to be 100% sure power is dead.',
            '<strong>Step 3 — Wear Insulated PPE:</strong> Always use insulated gloves, rubber safety boots, and insulated screwdrivers.'
          ]
        }
      ],
      diagramId: 's01_safety',
      realWorld: 'Just like locking a bathroom door from the inside so nobody accidentally opens it, a LOTO padlock locks the main breaker OFF while you repair a panel safely.'
    },
    {
      slideNo: 2,
      memberId: 1,
      sectionLabel: 'Section 01 · Wiring & Safety',
      title: 'Home 230V Parallel Wiring, Wire Colors & Right Cable Size',
      subtitle: 'Why modern rooms stay bright when one bulb burns out, and how color-coded wires make repairs fast and safe.',
      leftBlocks: [
        {
          title: 'Before: Confusing Single-Color & Undersized Wires',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Same-Color Chaos:</strong> Older houses used one wire color everywhere, making it dangerous to tell which wire was Live.',
            '<strong>Overheated Cables:</strong> Running heavy loads like AC on thin lighting wires melted insulation and caused fires.'
          ]
        },
        {
          title: 'How Proper Home Wiring Works Today',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'table',
          headers: ['Wire', 'Color Code', 'Practical Job in Home'],
          rows: [
            ['Live (L)', '<span class="swatch" style="background:#9A3412"></span>Brown / Red', 'Brings power through switches to each load'],
            ['Neutral (N)', '<span class="swatch" style="background:#0284C7"></span>Blue / Black', 'Completes the return loop quietly'],
            ['Earth (PE)', '<span class="swatch" style="background:#16A34A"></span>Green–Yellow', 'Sends leakage safely into the ground'],
            ['Parallel Rail', 'Light · Fan · AC', 'Each load runs on its own switch & right wire thickness']
          ]
        }
      ],
      diagramId: 's02_parallel',
      realWorld: 'In a bedroom wired in parallel, switching off the tube light keeps the fan and phone charger running normally — and thick cable keeps the AC plug cool all summer.'
    },
    {
      slideNo: 3,
      memberId: 1,
      sectionLabel: 'Section 01 · Wiring & Safety',
      title: 'MCB vs RCCB: Stopping Fires AND Saving Human Lives',
      subtitle: 'Replacing old melted fuse wires with instant resettable breakers that guard both appliances and people.',
      leftBlocks: [
        {
          title: 'Before: Ceramic Porcelain Fuse Cutouts',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Manual Re-wiring in the Dark:</strong> When a fault happened, the fuse wire burned out and someone had to twist in a new copper strand.',
            '<strong>Zero Human Shock Protection:</strong> Thick substitute wire would not blow during a mild body shock — putting lives at risk.'
          ]
        },
        {
          title: 'How MCB + RCCB Protect Together Now',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'table',
          headers: ['Breaker', 'Who It Protects', 'How It Acts Instantly'],
          rows: [
            ['<strong>MCB</strong>', 'Wires & Appliances', 'Flips OFF during heavy overload or short-circuit sparks; resets with one click'],
            ['<strong>RCCB</strong>', '<strong>Human Life</strong>', 'Watches outgoing & returning flow — trips in a blink if tiny leakage escapes to earth'],
            ['<strong>Earthing</strong>', 'Metal Bodies', 'Gives fault leakage a fast path to ground so RCCB cuts power before anyone gets shocked']
          ]
        }
      ],
      diagramId: 's03_rccb',
      realWorld: 'If a wet washing machine leaks electricity onto its metal body, the MCB may not trip yet — but the RCCB senses the tiny leak immediately and kills power in a fraction of a second.'
    },
    {
      slideNo: 4,
      memberId: 1,
      sectionLabel: 'Section 01 · Wiring & Safety',
      title: 'Two-Way Staircase Switching (Control One Light From Two Floors)',
      subtitle: 'Using two 3-terminal switches connected by twin traveler wires so either floor can turn the light ON or OFF.',
      leftBlocks: [
        {
          title: 'Before: Single One-Way Switch Limitation',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Walking Back in the Dark:</strong> With a regular switch downstairs, you had to leave the stair light burning all night or walk back down to turn it off.'
          ]
        },
        {
          title: 'How Two-Way SPDT Switching Works',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>Two Parallel Traveler Wires:</strong> Two wires link the downstairs switch directly to the upstairs switch like twin railway tracks.',
            '<strong>Same Track = Light ON:</strong> Whenever both switch levers point to the same wire (both Up or both Down), electricity reaches the lamp.',
            '<strong>Opposite Track = Light OFF:</strong> Flipping either switch breaks the track and turns the lamp off immediately.'
          ]
        }
      ],
      diagramId: 's04_twoway',
      realWorld: 'At night you flip the ground-floor switch to light the stairs, walk upstairs, and tap the top-floor switch to turn the exact same bulb off comfortably.'
    },

    /* ===================== SECTION 2 (SLIDES 06–09) ===================== */
    {
      slideNo: 5,
      memberId: 2,
      sectionLabel: 'Section 02 · 3-Phase Motors',
      title: 'Inside a 3-Phase Motor Box, Magnetic Contactor & OLR',
      subtitle: 'How heavy factory motors connect in Star or Delta, and why we switch them remotely with a contactor instead of bare hands.',
      leftBlocks: [
        {
          title: 'Before: Heavy Manual Knife Switches',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Dangerous Arc Flashes:</strong> Workers pulled bulky iron main switches right next to the motor, causing big sparks and burned blades.',
            '<strong>Motors Burned Easily:</strong> If a belt jammed, nothing automatically cut power before the copper coils smoked.'
          ]
        },
        {
          title: 'How Modern Motor Switchgear Works',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>6-Terminal Box (Star / Delta):</strong> Connecting the brass plates horizontally makes a soft-start <strong>Star</strong> link; connecting vertically gives full-power <strong>Delta</strong>.',
            '<strong>Magnetic Contactor (KM):</strong> A gentle push-button signal pulls heavy internal contacts closed safely from a control panel.',
            '<strong>Overload Relay (OLR):</strong> Senses heat when the motor strains and trips the control wire automatically to save the motor.'
          ]
        }
      ],
      diagramId: 's05_stardelta_box',
      realWorld: 'Just like pressing a tiny start button on a car dashboard lets a heavy relay crank the engine, a contactor lets a safe push button switch a giant factory pump.'
    },
    {
      slideNo: 6,
      memberId: 2,
      sectionLabel: 'Section 02 · 3-Phase Motors',
      title: 'Direct-On-Line (DOL) Motor Starter & Self-Holding Seal',
      subtitle: 'How a momentary green push button keeps a factory motor running steadily — and stays safely OFF after a blackout.',
      leftBlocks: [
        {
          title: 'Before: Toggle Switches Restarted Dangerously',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Surprise Blackout Restart:</strong> If electricity went out while a worker held a lathe or cutter, a mechanical toggle stayed ON — violently spinning the blade when power came back!'
          ]
        },
        {
          title: 'How My DOL Starter Project Works',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>Press Green START:</strong> Energizes contactor coil <span class="mono-code">KM1</span>, starting the motor and closing side contact <span class="mono-code">13–14</span>.',
            '<strong>Release Finger — Motor Keeps Running:</strong> Side contact <span class="mono-code">13–14</span> acts like a holding latch keeping power flowing to the coil.',
            '<strong>Blackout or Red STOP Safety:</strong> If power drops or STOP/OLR opens, the latch releases — the motor will NEVER restart until someone presses START again.'
          ]
        }
      ],
      diagramId: 's06_dol',
      realWorld: 'Every workshop drill press, water pump, and saw machine under 5 HP uses a DOL starter so one tap starts it cleanly and power outages never cause surprise injuries.'
    },
    {
      slideNo: 7,
      memberId: 2,
      sectionLabel: 'Section 02 · 3-Phase Motors',
      title: 'Forward / Reverse Motor Starter with Safety Interlock',
      subtitle: 'Spinning one industrial motor both clockwise and counter-clockwise while making accidental short-circuits impossible.',
      leftBlocks: [
        {
          title: 'Before: Manual Drum Reversers & Short-Circuit Risk',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Costly Operator Mistakes:</strong> Without interlocking, trying to engage Forward and Reverse together collided two live phases — exploding breakers and damaging machines.'
          ]
        },
        {
          title: 'How Forward / Reverse Interlocking Works',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>Two Contactors (KM1 & KM2):</strong> <span class="mono-code">KM1</span> feeds normal wire order for Forward; <span class="mono-code">KM2</span> swaps two outer wires (<span class="mono-code">L1 ↔ L3</span>) to spin in Reverse.',
            '<strong>Cross-Wired Safety Lock:</strong> While <span class="mono-code">KM1</span> is ON, its side NC switch physically cuts <span class="mono-code">KM2</span>’s control line — pressing Reverse does nothing until you press STOP first.'
          ]
        }
      ],
      diagramId: 's07_fwdrev',
      realWorld: 'Factory overhead cranes, cargo lifts, and motorized warehouse rolling shutters use this exact interlocked starter to move Up/Down or Open/Close with zero short-circuit danger.'
    },
    {
      slideNo: 8,
      memberId: 2,
      sectionLabel: 'Section 02 · 3-Phase Motors',
      title: 'Automatic Star-Delta Starter: Gentle Start to Full Power',
      subtitle: 'Starting big heavy motors softly in Star mode first, then automatically switching into full-power Delta after a few seconds.',
      leftBlocks: [
        {
          title: 'Before: Starting Big Motors Directly Dimmed the Factory',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Huge Startup Jolt:</strong> Switching a large compressor or mill motor directly ON pulled a massive power surge, dimming building lights and tripping main breakers.',
            '<strong>Manual Handle Guesswork:</strong> Older hand-lever Star-Delta boxes depended on workers guessing when to yank the handle over.'
          ]
        },
        {
          title: 'How Automatic Star-Delta Works (3 Smooth Steps)',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>1. Gentle Star Start:</strong> Pressing START closes <span class="mono-code">KM1 + KM2</span> so the motor accelerates gently with only one-third of the starting surge.',
            '<strong>2. Timer Countdown:</strong> An automatic timer (<span class="mono-code">T1</span>) waits 5–7 seconds while the motor builds speed.',
            '<strong>3. Auto Shift to Full Delta:</strong> Timer opens Star (<span class="mono-code">KM2</span>) first, then snaps Delta (<span class="mono-code">KM3</span>) closed for 100% full working power.'
          ]
        }
      ],
      diagramId: 's08_stardelta',
      realWorld: 'Just like a heavy truck starts smoothly in 1st gear before shifting into top gear on the highway, Star-Delta starts big compressors gently and shifts into full-power Delta automatically.'
    },

    /* ===================== SECTION 3 (SLIDES 10–13) ===================== */
    {
      slideNo: 9,
      memberId: 3,
      sectionLabel: 'Section 03 · Relays & ATS',
      title: 'Control Relays & Self-Holding Memory Circuits',
      subtitle: 'How a small plug-in electromagnetic switch safely separates delicate sensors from heavy loads and remembers ON/OFF states.',
      leftBlocks: [
        {
          title: 'Before: Fragile Switches Burned Under Heavy Loads',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Direct Load Damage:</strong> Connecting a tiny sensor or float switch directly to a big fan or valve burned the delicate switch contacts quickly.'
          ]
        },
        {
          title: 'How a Control Relay & Latch Works',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>Electromagnet Inside:</strong> Sending a tiny safe signal to the coil (<span class="mono-code">A1–A2</span>) pulls an internal metal arm from <span class="mono-code">NC</span> over to <span class="mono-code">NO</span>.',
            '<strong>Complete Safety Isolation:</strong> Control side and heavy load side never touch electrically.',
            '<strong>Self-Holding Latch:</strong> Looping one <span class="mono-code">NO</span> contact back across START keeps the relay locked ON even after you lift your finger.'
          ]
        }
      ],
      diagramId: 's09_relay',
      realWorld: 'Think of a relay as an electrically safe remote finger: a light touch or small sensor signal gently activates a strong relay that switches heavy factory lights, sirens, or pumps.'
    },
    {
      slideNo: 10,
      memberId: 3,
      sectionLabel: 'Section 03 · Relays & ATS',
      title: 'Multi-Relay Priority Interlock (Emergency Override Logic)',
      subtitle: 'Designing hardwired control where a Master Priority button immediately shuts down normal machines and locks them out.',
      leftBlocks: [
        {
          title: 'Before: Running Conflicting Machines Together',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Manual Multi-Button Shutdown:</strong> During a jam or emergency wash-down, operators had to rush to stop Motor 1 and Motor 2 separately before starting the override system.'
          ]
        },
        {
          title: 'How Priority Self-Interlocking Works',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>Normal Production (PB1):</strong> Pressing <span class="mono-code">PB1</span> latches Relay <span class="mono-code">R1</span> and <span class="mono-code">R2</span> together so both regular machines run smoothly.',
            '<strong>Instant Master Override (PB3):</strong> Pressing Priority <span class="mono-code">PB3</span> latches <span class="mono-code">R3</span>, whose <span class="mono-code">R3-NC</span> contact immediately cuts power to <span class="mono-code">R1</span> and <span class="mono-code">R2</span>.',
            '<strong>Safe Lockout:</strong> Normal machines cannot restart until the priority task finishes and is reset.'
          ]
        }
      ],
      diagramId: 's10_priority',
      realWorld: 'In a bottling factory, the conveyor (R1) and filler (R2) run together normally — but hitting Emergency Exhaust or Wash Mode (PB3 → R3) instantly stops both lines automatically.'
    },
    {
      slideNo: 11,
      memberId: 3,
      sectionLabel: 'Section 03 · Relays & ATS',
      title: 'ATS — Automatic Transfer Switch (Utility Grid ↔ Generator)',
      subtitle: 'Eliminating manual changeover handles so buildings switch smoothly to backup generator power all by themselves.',
      leftBlocks: [
        {
          title: 'Before: Running Downstairs to Pull a Manual Changeover',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Long Dark Delays:</strong> When electricity failed at night, someone had to walk to the generator room, pull down the heavy changeover lever, start the engine, and pull it back up.',
            '<strong>Back-Feed Hazard:</strong> Wrong manual switching could accidentally feed generator power back into utility street lines.'
          ]
        },
        {
          title: 'How an Automatic ATS Panel Works',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>1. Watches Mains 24/7:</strong> A voltage sensor detects a blackout immediately and opens the Grid contactor.',
            '<strong>2. Auto-Starts & Warms Up:</strong> Cranks the generator and waits 10–15 seconds so the engine runs steadily before connecting building loads.',
            '<strong>3. Zero-Collision Interlock:</strong> Mechanical + electrical locks ensure Grid and Generator can NEVER connect at the same time.'
          ]
        }
      ],
      diagramId: 's11_ats',
      realWorld: 'When the power goes out in a hospital ICU or garment factory, the ATS starts the diesel generator, waits for steady speed, and brings every light and machine back on automatically.'
    },
    {
      slideNo: 12,
      memberId: 3,
      sectionLabel: 'Section 03 · Relays & ATS',
      title: 'One-Button Start/Stop Toggle & E-Stop Safety Alarm',
      subtitle: 'Controlling ON and OFF from a single push button using relay flip-flop logic — backed up by an instant red Mushroom E-Stop.',
      leftBlocks: [
        {
          title: 'Before: Cluttered Multi-Button Panels & Silent Faults',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Extra Switches & Wiring:</strong> Compact operator stations needed separate Start and Stop buttons for every single function.',
            '<strong>Unclear Emergency Halts:</strong> Without an alarm beacon, supervisors could not immediately see which station hit Emergency Stop.'
          ]
        },
        {
          title: 'How 1-Button Toggle & E-Stop Work Together',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>1st Press → Turns ON:</strong> Three small relays (<span class="mono-code">R1, R2, R3</span>) latch the output ON on the first tap.',
            '<strong>2nd Press → Turns OFF:</strong> Pressing the exact same button a second time triggers the reset relay and shuts it cleanly OFF.',
            '<strong>Red Mushroom E-Stop:</strong> Slapping E-Stop breaks the master wire instantly and flashes the Fault Alarm until twisted to reset.'
          ]
        }
      ],
      diagramId: 's12_onepb',
      realWorld: 'Just like your laptop or TV power button turns the device ON with one click and OFF with the next click — while the big red E-Stop acts like an emergency brake in a factory.'
    },

    /* ===================== SECTION 4 (SLIDES 14–17) ===================== */
    {
      slideNo: 13,
      memberId: 4,
      sectionLabel: 'Section 04 · Timers & VFDs',
      title: '14-Pin On-Delay Timer (H3Y-4): Automated Wait & Switch',
      subtitle: 'How a plug-in dial timer waits a chosen number of seconds before switching machines ON automatically.',
      leftBlocks: [
        {
          title: 'Before: Operators Watching Clocks & Waiting by Hand',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Human Timing Errors:</strong> Workers had to stand by the panel counting seconds before starting a second conveyor, fan, or oven heater.'
          ]
        },
        {
          title: 'How the 14-Pin H3Y-4 Timer Works',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'table',
          headers: ['Socket Pins', 'Terminal Role', 'What Happens'],
          rows: [
            ['<span class="mono-code">13 &amp; 14</span>', 'Timer Power Coil', 'Starts the countdown dial the moment power arrives'],
            ['<span class="mono-code">9, 10, 11, 12</span>', 'Common (COM)', '4 switch inputs shared by NC and NO outputs'],
            ['<span class="mono-code">1 – 4</span>', 'Normally Closed', 'Stays connected while the timer is counting down'],
            ['<span class="mono-code">5 – 8</span>', 'Normally Open', 'Snaps ON automatically when the dial time finishes!']
          ]
        }
      ],
      diagramId: 's13_timer14',
      realWorld: 'In a wood workshop or bakery, a 14-pin timer starts the dust blower first, waits 10 seconds automatically, and then powers on the main cutting saw so everything runs in sequence.'
    },
    {
      slideNo: 14,
      memberId: 4,
      sectionLabel: 'Section 04 · Timers & VFDs',
      title: 'Auto Traffic Sequence & Digital Counter with NPN Sensor',
      subtitle: 'Looping Red → Yellow → Green lights using linked timers, and counting fast-moving factory items without touching them.',
      leftBlocks: [
        {
          title: 'Before: Hand-Counting Boxes & Manual Signals',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Slow & Error-Prone:</strong> Humans standing beside fast packaging belts easily miscounted bottles or missed batch targets.'
          ]
        },
        {
          title: 'How Cascaded Timers & Sensor Counters Work',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>Traffic Sequencer Loop:</strong> Timer <span class="mono-code">T1</span> lights Red → hands off to <span class="mono-code">T2</span> Yellow → hands off to <span class="mono-code">T3</span> Green → auto-resets back to Red forever.',
            '<strong>Non-Contact NPN Sensor:</strong> Wired with 3 color leads (<span class="mono-code">Brown +V</span>, <span class="mono-code">Blue 0V</span>, <span class="mono-code">Black Signal</span>), it spots every metal part or cap zooming past.',
            '<strong>8-Pin Digital Counter:</strong> Counts each sensor pulse on a glowing display and trips its relay the instant the batch target is reached!'
          ]
        }
      ],
      diagramId: 's14_counter_traffic',
      realWorld: 'On a beverage bottling line, an NPN sensor spots 100+ bottle caps every minute — the moment the digital counter hits 24, it signals the pusher arm to seal the finished crate.'
    },
    {
      slideNo: 15,
      memberId: 4,
      sectionLabel: 'Section 04 · Timers & VFDs',
      title: 'Inside a VFD: How It Controls Motor Speed Smoothly',
      subtitle: 'How a Variable Frequency Drive reshapes fixed wall power into adjustable smooth speed for any 3-phase motor.',
      leftBlocks: [
        {
          title: 'Before: Fixed Full-Speed Motors & Clunky Pulleys',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Only Full Speed or Full Stop:</strong> Standard AC motors spun at one fixed high speed — changing speed meant stopping the machine to swap heavy mechanical belts or gearboxes.'
          ]
        },
        {
          title: 'How a VFD Changes Speed Inside (3 Simple Stages)',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>1. Rectifier (AC → DC):</strong> Converts fixed 50Hz incoming wall power into DC power.',
            '<strong>2. DC Bus Filter:</strong> Capacitors smooth that DC power into a calm, steady energy reservoir.',
            '<strong>3. Smart IGBT Inverter (DC → Adjustable AC):</strong> Rapid electronic switches rebuild clean AC at any speed you pick — automatically adjusting voltage alongside frequency so the motor stays strong and cool!'
          ]
        }
      ],
      diagramId: 's15_vfd_stages',
      realWorld: 'A VFD works like a smart accelerator pedal for a factory motor: turn one knob or press up/down to go from gentle crawl to full speed smoothly without ever touching a gear or belt.'
    },
    {
      slideNo: 16,
      memberId: 4,
      sectionLabel: 'Section 04 · Timers & VFDs',
      title: 'VFD Soft Start, Gentle Stop & Huge Electricity Savings',
      subtitle: 'Why modern factories replace mechanical air dampers and valves with VFDs to slash power bills and mechanical wear.',
      leftBlocks: [
        {
          title: 'Before: Full-Throttle Waste & Harsh Jerks',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Wasting Power Like Driving With the Brake On:</strong> Factories ran big fans and water pumps at 100% speed non-stop and choked pipes with valves — wasting huge electricity.',
            '<strong>Broken Belts & Pipe Hammer:</strong> Sudden hard starts jerked belts, cracked gears, and slammed water pipes.'
          ]
        },
        {
          title: 'How VFD Soft Ramp & Smart Speed Save Energy',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>Gentle Acceleration & Braking:</strong> Smoothly glides from 0 to target speed over a few seconds — zero power spike, zero belt snap.',
            '<strong>Match Speed to Actual Need:</strong> Slowing a cooling fan or pump slightly when demand drops cuts electricity consumption by <strong>30% to nearly 50%</strong>!',
            '<strong>Built-in Electronic Guard:</strong> Automatically stops and displays error codes if a phase fails or motor jams.'
          ]
        }
      ],
      diagramId: 's16_vfd_curve',
      realWorld: 'At night when a factory needs slightly less cooling air, slowing the big exhaust fan slightly with a VFD instead of blocking a metal shutter cuts its electricity bill almost in half.'
    },

    /* ===================== SECTION 5 (SLIDES 18–21) ===================== */
    {
      slideNo: 17,
      memberId: 5,
      sectionLabel: 'Section 05 · S7-1200 PLC',
      title: 'What is a Siemens S7-1200 PLC & How It Thinks So Fast',
      subtitle: 'Replacing room-sized walls of wired relays and timers with one compact industrial computer programmed on a laptop.',
      leftBlocks: [
        {
          title: 'Before: Giant Cabinets Full of Hardwired Relays',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Tangled Wire Mazes:</strong> One automated machine needed dozens of relays, timers, and hundreds of wires — if one step changed, electricians spent days rewiring the cabinet.'
          ]
        },
        {
          title: 'How the Siemens S7-1200 PLC Works (3-Step Loop)',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>1. Read Inputs (%I):</strong> Checks every push button, float switch, and sensor connected to the panel.',
            '<strong>2. Run Ladder Program:</strong> Solves the visual Ladder Logic written in TIA Portal software in milliseconds.',
            '<strong>3. Drive Outputs (%Q):</strong> Switches motors, valves, and indicator lamps instantly — repeating hundreds of times every single second!'
          ]
        }
      ],
      diagramId: 's17_plc_scan',
      realWorld: 'Instead of rewiring 50 physical relays every time a factory changes a bottle size or delay time, an engineer simply updates a few Ladder blocks on a laptop in 2 minutes.'
    },
    {
      slideNo: 18,
      memberId: 5,
      sectionLabel: 'Section 05 · S7-1200 PLC',
      title: 'PLC Project 1: Automated Conveyor Box Counter (S7-1200)',
      subtitle: 'My TIA Portal 4-network Ladder project that runs a conveyor belt, counts 10 boxes automatically, stops, and flashes a ready lamp.',
      leftBlocks: [
        {
          title: 'Before: Manual Counting & Separate Hardware Counters',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Extra Panel Devices & Wiring:</strong> You needed separate start relays, an external counter box, a flasher relay, and lots of interconnecting wires.'
          ]
        },
        {
          title: 'How My S7-1200 Conveyor Program Works',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>Network 1 — Run Belt:</strong> Pressing START runs conveyor motor <span class="mono-code">%Q0.0</span> steadily.',
            '<strong>Network 2 — Spot & Count:</strong> Each box crossing photoelectric sensor <span class="mono-code">%I0.2</span> adds 1 inside software counter <span class="mono-code">CTU %DB1</span> up to 10.',
            '<strong>Network 3 — Auto Stop & Blink:</strong> On box #10, the belt halts automatically and lamp <span class="mono-code">%Q0.1</span> blinks steadily to call the packer.',
            '<strong>Network 4 — One-Tap Reset:</strong> Pressing Reset clears the count and starts the next carton.'
          ]
        }
      ],
      diagramId: 's18_plc_conveyor',
      realWorld: 'On a biscuit or medicine packing belt, the S7-1200 counts 10 packs automatically, stops the conveyor cleanly, and blinks a beacon so the worker seals the box with zero miscounts.'
    },
    {
      slideNo: 19,
      memberId: 5,
      sectionLabel: 'Section 05 · S7-1200 PLC',
      title: 'PLC Project 2: Smart Water Tank Control & Traffic Sequencer',
      subtitle: 'Keeping overhead water tanks filled automatically without rapid pump clicking, plus software-timed traffic lights.',
      leftBlocks: [
        {
          title: 'Before: Overflowing Tanks & Rapid Pump Chattering',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Forgotten Pumps & Wasted Water:</strong> Manual roof pumps overflowed daily or ran dry and burned out.',
            '<strong>Single-Switch Clicking:</strong> One basic float switch bobbing on water waves clicked the pump ON and OFF over and over, burning the contactor.'
          ]
        },
        {
          title: 'How My PLC Tank & Traffic Programs Work',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>Smart Low-to-High Filling:</strong> When water drops to the <strong>Low (20%)</strong> sensor, the PLC latches pump <span class="mono-code">%Q0.3</span> ON and keeps it running smoothly until it hits the <strong>High (85%)</strong> sensor — zero chattering!',
            '<strong>Built-in Traffic Timers:</strong> Inside the same PLC, 3 software timers smoothly cycle Red → Yellow → Green lights with zero physical timers needed.'
          ]
        }
      ],
      diagramId: 's19_plc_tank',
      realWorld: 'An apartment building or factory water tank stays between 20% and 85% automatically all week — never overflowing, never running dry, and protecting the pump motor from constant rapid restarts.'
    },
    {
      slideNo: 20,
      memberId: 5,
      sectionLabel: 'Section 05 · HMI & Takeaways',
      title: 'Touchscreen HMI Control & My 3-Month Attachment Journey',
      subtitle: 'Connecting the Siemens S7-1200 PLC to a KTP700 industrial touchscreen so operators control an entire floor from one glass panel.',
      leftBlocks: [
        {
          title: 'Before: Walking Across the Factory to Check Panels',
          tag: 'Before',
          type: 'bullets',
          items: [
            '<strong>Blind Troubleshooting:</strong> Operators had to walk machine to machine checking tiny pilot lamps and opening noisy electrical cabinets just to see tank levels or faults.'
          ]
        },
        {
          title: 'How KTP700 Touch HMI Works & What I Mastered',
          tag: 'How It Works',
          tagStyle: 'olive',
          type: 'bullets',
          bulletStyle: 'olive',
          items: [
            '<strong>One-Cable PROFINET Link:</strong> Live tank levels, VFD speed, counters, and alarms show up graphically on the KTP700 touchscreen — tap Start/Stop right on glass.',
            '<strong>Full Attachment Growth:</strong> In 3 months I went from safe domestic wiring and motor starters all the way to relay ATS panels, VFD drives, and live Siemens S7-1200 PLC + HMI automation.'
          ]
        }
      ],
      diagramId: 's20_hmi_scada',
      realWorld: 'Just like a smartphone dashboard controls smart home devices from one screen, a KTP700 HMI lets a plant engineer monitor and operate dozens of factory pumps and belts safely from one control desk.'
    }
  ];

  /* ------------------------------------------------------------------------
     3. FINAL SLIDE 22 — UNIQUE FUTURE PROJECT & THANK YOU Q&A
     ------------------------------------------------------------------------ */
  var FUTURE_SLIDE = {
    slideNo: 22,
    sectionLabel: 'Unique Future Project · Finale',
    title: 'Future Project: Smart Quality-Sorting & Packaging Line (PLC + VFD)',
    subtitle: 'Before, workers checked bottles and boxes by eye for hours and missed defects. My automated S7-1200 PLC + VFD line inspects, rejects bad items, and counts full batches hands-free.',
    highlights: [
      '<strong>Smooth VFD Conveyor:</strong> Soft-starts and controls belt speed cleanly so glass bottles or cartons never tip over.',
      '<strong>Auto Defect Rejector:</strong> Optical & height sensors spot damaged or uncapped items — the S7-1200 PLC fires a pneumatic pusher arm to kick bad pieces out without stopping production.',
      '<strong>Smart Batch & Touch HMI:</strong> Counts good products into cartons, flashes Ready when full, and shows live Good vs Rejected stats on the KTP700 HMI screen.'
    ],
    diagramId: 's22_future_showcase',
    kpiModes: [
      {
        eyebrow: 'STATE 01 · CONTINUOUS FLOW',
        name: 'Good Product Scanning',
        metrics: [
          { val: 'PASS', lbl: 'Sensor Check OK', tone: 'olive' },
          { val: 'SMOOTH', lbl: 'VFD Belt Speed', tone: 'terracotta' },
          { val: 'AUTO', lbl: 'Hands-Free Sort', tone: 'olive' },
          { val: 'RUN', lbl: 'S7-1200 Active', tone: 'terracotta' }
        ]
      },
      {
        eyebrow: 'STATE 02 · FAULT SPOTTED',
        name: 'Auto Defect Rejection',
        metrics: [
          { val: 'DEFECT', lbl: 'Bad Item Caught', tone: 'terracotta' },
          { val: 'PUSH!', lbl: 'Pneumatic Arm', tone: 'olive' },
          { val: 'ZERO', lbl: 'Line Downtime', tone: 'olive' },
          { val: 'LOGGED', lbl: 'HMI Reject Count', tone: 'terracotta' }
        ]
      },
      {
        eyebrow: 'STATE 03 · CARTON FULL',
        name: 'Batch Complete & HMI Sync',
        metrics: [
          { val: '10 / 10', lbl: 'Good Box Filled', tone: 'olive' },
          { val: 'SOFT', lbl: 'VFD Ramp Stop', tone: 'terracotta' },
          { val: 'READY', lbl: 'Beacon Flashing', tone: 'olive' },
          { val: 'LIVE', lbl: 'KTP700 Report', tone: 'terracotta' }
        ]
      }
    ]
  };

  window.AUTO_DECK.Data = {
    config: DECK_CONFIG,
    technicalSlides: TECHNICAL_SLIDES,
    futureSlide: FUTURE_SLIDE
  };
})();
