// PICRAFT — shared product data
// Used by product.html to render a full detail page for whichever
// drone's "Know more" link was clicked (?id=<slug>).

window.PICRAFT_PRODUCTS = {

  "skyhawk-x": {
    name: "SKYHAWK-X",
    role: "Strategic ISR",
    status: "IN DEVELOPMENT",
    platform: "SKYHAWK-X",
    dimLabel: "6.1 m span",
    description: "SKYHAWK-X is a fixed-wing strategic ISR platform built for sustained, high-altitude observation over wide operational areas, carrying dual EO/IR payloads for day-night coverage.",
    overview: [
      "SKYHAWK-X is Picraft's long-endurance strategic ISR platform, engineered for missions where an aircraft must stay on station for a full day and return a continuous intelligence picture across a wide area of operations.",
      "The airframe pairs a high-aspect-ratio wing with an efficient propulsion package, trading raw speed for the fuel economy and glide performance that sustained surveillance demands. A dual EO/IR sensor turret gives operators clear imagery through day, night and low-light conditions."
    ],
    features: [
      "Dual EO/IR gimballed sensor turret for day-night coverage",
      "High-aspect-ratio wing tuned for 24-hour endurance",
      "Encrypted command-and-control datalink out to 60 km LOS",
      "Autonomous waypoint navigation with loiter patterns",
      "Modular payload bay for mission-specific sensors",
      "Runway or catapult launch options"
    ],
    useCases: [
      { title: "Border surveillance", text: "Persistent watch over long, remote frontier stretches with continuous imagery relay." },
      { title: "Maritime patrol", text: "Wide-area ocean monitoring for vessel detection and tracking across shipping lanes." },
      { title: "Disaster response", text: "Rapid aerial assessment of affected regions to guide relief and recovery efforts." }
    ],
    stats: [
      { value: "24 HRS", label: "Endurance" },
      { value: "300 KM", label: "Radius" },
      { value: "EO / IR", label: "Sensors" }
    ],
    specs: [
      { label: "Wingspan", value: "6.1 m" },
      { label: "MTOW", value: "38 kg" },
      { label: "Service ceiling", value: "5,200 m" },
      { label: "Datalink", value: "Encrypted C2, 60 km LOS" },
      { label: "Cruise speed", value: "110 km/h" },
      { label: "Powerplant", value: "Electric-hybrid" }
    ],
    svg: `<svg viewBox="0 0 220 130" class="drone-svg" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
        <path class="silhouette" d="M30 65 L70 60 L150 38 L196 50 L196 56 L150 50 L92 62 L150 78 L196 62 L196 68 L150 62 L70 70 Z"/>
        <path class="silhouette" d="M95 60 L105 26 L113 26 L120 60 Z"/>
        <path class="silhouette" d="M30 65 L20 58 L20 72 Z"/>
        <line class="dim" x1="20" y1="92" x2="196" y2="92"/>
        <line class="dim" x1="20" y1="86" x2="20" y2="98"/>
        <line class="dim" x1="196" y1="86" x2="196" y2="98"/>
      </g>
    </svg>`
  },

  "raven-mk-ii": {
    name: "RAVEN MK-II",
    role: "Tactical surveillance",
    status: "IN DEVELOPMENT",
    platform: "RAVEN MK-II",
    dimLabel: "quad rotor",
    description: "RAVEN MK-II is a quad-rotor tactical surveillance platform with synthetic aperture radar, designed for rapid deployment in contested terrain and low-visibility conditions.",
    overview: [
      "RAVEN MK-II is a rugged quad-rotor built for small units that need eyes on a target fast, in terrain where fixed-wing aircraft can't operate. It fits in a backpack-scale case and is airborne in under three minutes.",
      "Its synthetic aperture radar sees through cloud, smoke and darkness, making it dependable in the exact conditions that blind ordinary cameras. Onboard processing turns raw returns into a clear ground picture without needing a datalink back to base."
    ],
    features: [
      "All-weather synthetic aperture radar (SAR)",
      "Under three-minute setup and launch",
      "Compact, man-portable transport case",
      "Onboard edge processing for offline operation",
      "Low acoustic and visual signature",
      "Precision hover and station-keeping"
    ],
    useCases: [
      { title: "Urban reconnaissance", text: "Close-in observation over built-up areas where line of sight is limited." },
      { title: "Convoy overwatch", text: "Moving escort surveillance ahead of and around ground units in transit." },
      { title: "Search operations", text: "Rapid area sweeps in low visibility to locate people or vehicles." }
    ],
    stats: [
      { value: "18 HRS", label: "Endurance" },
      { value: "250 KM", label: "Radius" },
      { value: "SAR", label: "Radar" }
    ],
    specs: [
      { label: "Rotor span", value: "1.4 m" },
      { label: "MTOW", value: "11 kg" },
      { label: "Deploy time", value: "< 3 min" },
      { label: "Radar mode", value: "All-weather SAR" },
      { label: "Max altitude", value: "4,000 m" },
      { label: "Transport", value: "Man-portable case" }
    ],
    svg: `<svg viewBox="0 0 220 130" class="drone-svg" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
        <line class="silhouette" x1="40" y1="65" x2="180" y2="65"/>
        <line class="silhouette" x1="110" y1="35" x2="110" y2="95"/>
        <path class="silhouette" d="M104 65 L116 57 L128 65 L116 73 Z"/>
        <circle class="rotor" cx="45" cy="40" r="13"/>
        <circle class="rotor" cx="175" cy="40" r="13"/>
        <circle class="rotor" cx="45" cy="90" r="13"/>
        <circle class="rotor" cx="175" cy="90" r="13"/>
        <line class="silhouette" x1="45" y1="40" x2="40" y2="65"/>
        <line class="silhouette" x1="175" y1="40" x2="180" y2="65"/>
        <line class="silhouette" x1="45" y1="90" x2="40" y2="65"/>
        <line class="silhouette" x1="175" y1="90" x2="180" y2="65"/>
      </g>
    </svg>`
  },

  "phantom-isr": {
    name: "PHANTOM ISR",
    role: "Long-range ISR",
    status: "IN DEVELOPMENT",
    platform: "PHANTOM ISR",
    dimLabel: "8.4 m span / satcom",
    description: "PHANTOM ISR extends mission range beyond line-of-sight using satellite relay, built for long-endurance reconnaissance over remote or maritime terrain.",
    overview: [
      "PHANTOM ISR is Picraft's longest-reaching platform, designed to operate far beyond the horizon of any ground station. A satellite relay keeps operators connected no matter how deep into remote or maritime terrain the mission goes.",
      "With a 30-hour endurance and a large modular payload bay, PHANTOM ISR can carry mixed sensor suites for a single long sortie, cutting the number of aircraft and launches a mission needs."
    ],
    features: [
      "Beyond-line-of-sight satcom relay",
      "30-hour continuous endurance",
      "Large modular multi-sensor payload bay",
      "High service ceiling above weather",
      "Redundant flight-control systems",
      "Automated take-off and recovery"
    ],
    useCases: [
      { title: "Deep reconnaissance", text: "Intelligence gathering far beyond the range of line-of-sight platforms." },
      { title: "Ocean surveillance", text: "Sustained watch over open sea lanes and exclusive economic zones." },
      { title: "Infrastructure watch", text: "Long-duration monitoring of pipelines, borders and remote installations." }
    ],
    stats: [
      { value: "30 HRS", label: "Endurance" },
      { value: "500 KM", label: "Radius" },
      { value: "SATCOM", label: "Datalink" }
    ],
    specs: [
      { label: "Wingspan", value: "8.4 m" },
      { label: "MTOW", value: "62 kg" },
      { label: "Link", value: "BLOS satcom relay" },
      { label: "Service ceiling", value: "6,800 m" },
      { label: "Cruise speed", value: "130 km/h" },
      { label: "Payload bay", value: "Modular, multi-sensor" }
    ],
    svg: `<svg viewBox="0 0 220 130" class="drone-svg" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
        <path class="silhouette" d="M15 65 L75 62 L165 48 L205 58 L205 64 L165 60 L100 65 L165 70 L205 66 L205 72 L165 82 L75 68 Z"/>
        <path class="silhouette" d="M40 65 L20 50 L20 80 Z"/>
        <line class="dim" x1="20" y1="100" x2="205" y2="100"/>
        <line class="dim" x1="20" y1="94" x2="20" y2="106"/>
        <line class="dim" x1="205" y1="94" x2="205" y2="106"/>
        <circle cx="190" cy="62" r="3" fill="currentColor" stroke="none"/>
      </g>
    </svg>`
  },

  "sentinel-vtol": {
    name: "SENTINEL VTOL",
    role: "Vertical surveillance",
    status: "IN DEVELOPMENT",
    platform: "SENTINEL VTOL",
    dimLabel: "vertical launch",
    description: "SENTINEL VTOL launches and recovers vertically with no runway, holding station over a fixed point with onboard AI tracking for persistent area watch.",
    overview: [
      "SENTINEL VTOL removes the runway from the equation. It lifts off and lands vertically from any small clearing, ship deck or rooftop, then transitions to efficient forward flight for the mission itself.",
      "Once on station it holds a fixed point precisely and lets its onboard AI lock onto and follow multiple moving targets at once, freeing operators to make decisions instead of flying the aircraft."
    ],
    features: [
      "Vertical take-off and landing, no runway needed",
      "Precise station-keeping over a fixed point",
      "Onboard AI multi-target tracking",
      "Transition to efficient forward flight",
      "Ship-deck and rooftop capable",
      "Automatic return-to-home on link loss"
    ],
    useCases: [
      { title: "Site security", text: "Persistent overwatch of a fixed installation, base or event perimeter." },
      { title: "Ship-based ops", text: "Launch and recovery from vessels without any deck infrastructure." },
      { title: "Crowd monitoring", text: "Stable overhead tracking of movement across a defined area." }
    ],
    stats: [
      { value: "12 HRS", label: "Endurance" },
      { value: "VTOL", label: "Launch" },
      { value: "AI", label: "Tracking" }
    ],
    specs: [
      { label: "Launch", value: "Vertical, no runway" },
      { label: "MTOW", value: "16 kg" },
      { label: "Hold accuracy", value: "± 0.5 m" },
      { label: "Tracking", value: "Onboard AI, multi-target" },
      { label: "Transition", value: "VTOL to forward flight" },
      { label: "Recovery", value: "Auto return-to-home" }
    ],
    svg: `<svg viewBox="0 0 220 130" class="drone-svg" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
        <path class="silhouette" d="M100 30 L120 30 L120 90 L138 110 L110 110 L110 95 L82 95 L82 110 L100 110 L82 90 L100 30 Z"/>
        <line class="silhouette" x1="75" y1="50" x2="145" y2="50"/>
        <circle class="rotor" cx="80" cy="50" r="9"/>
        <circle class="rotor" cx="140" cy="50" r="9"/>
        <line class="dim" x1="60" y1="115" x2="160" y2="115"/>
        <line class="dim" x1="60" y1="109" x2="60" y2="121"/>
        <line class="dim" x1="160" y1="109" x2="160" y2="121"/>
      </g>
    </svg>`
  },

  "orbiter-s": {
    name: "ORBITER-S",
    role: "Maritime monitoring",
    status: "IN DEVELOPMENT",
    platform: "ORBITER-S",
    dimLabel: "AESA radar pod",
    description: "ORBITER-S carries an AESA radar pod tuned for maritime surface search, tracking vessels across wide ocean sectors in all weather conditions.",
    overview: [
      "ORBITER-S is purpose-built for the sea. Its AESA radar pod is tuned for surface search, picking out vessels against wave clutter and holding tracks across wide ocean sectors regardless of weather.",
      "Rated to operate in demanding sea states, ORBITER-S is designed for the long, monotonous patrol legs that maritime domain awareness depends on, feeding a steady track picture back to command."
    ],
    features: [
      "AESA surface-search radar pod",
      "Vessel detection and tracking in wave clutter",
      "All-weather, high sea-state operation",
      "Wide-sector automated search patterns",
      "Continuous track data relay",
      "Salt-corrosion-resistant airframe"
    ],
    useCases: [
      { title: "Coastal patrol", text: "Routine monitoring of territorial waters and approaches for unknown vessels." },
      { title: "Anti-smuggling", text: "Detection of small, low-profile craft attempting to avoid detection." },
      { title: "Fisheries watch", text: "Enforcement support across exclusive economic zones and protected waters." }
    ],
    stats: [
      { value: "22 HRS", label: "Endurance" },
      { value: "360 KM", label: "Radius" },
      { value: "AESA", label: "Radar" }
    ],
    specs: [
      { label: "Wingspan", value: "5.6 m" },
      { label: "MTOW", value: "29 kg" },
      { label: "Radar", value: "AESA surface search" },
      { label: "Sea state", value: "Operable to SS5" },
      { label: "Cruise speed", value: "120 km/h" },
      { label: "Airframe", value: "Corrosion-resistant" }
    ],
    svg: `<svg viewBox="0 0 220 130" class="drone-svg" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
        <path class="silhouette" d="M55 65 L90 62 L150 55 L180 60 L180 65 L150 62 L115 65 L150 68 L180 70 L180 75 L150 70 L90 68 Z"/>
        <path class="silhouette" d="M55 65 L45 58 L45 72 Z"/>
        <ellipse class="silhouette" cx="170" cy="40" rx="22" ry="9" transform="rotate(-8 170 40)"/>
        <line class="dim" x1="45" y1="95" x2="180" y2="95"/>
        <line class="dim" x1="45" y1="89" x2="45" y2="101"/>
        <line class="dim" x1="180" y1="89" x2="180" y2="101"/>
      </g>
    </svg>`
  },

  "strike-eye": {
    name: "STRIKE-EYE",
    role: "Rapid observation",
    status: "IN DEVELOPMENT",
    platform: "STRIKE-EYE",
    dimLabel: "live telemetry",
    description: "STRIKE-EYE is a compact rapid-response quad platform, in the air within minutes of deployment with a live telemetry feed for immediate situational awareness.",
    overview: [
      "STRIKE-EYE is the smallest and fastest-to-deploy platform in the fleet, built for the first critical minutes of a developing situation when a team simply needs to see what's ahead.",
      "It's out of the case and airborne in under 90 seconds, streaming a low-latency live feed straight to a handheld controller so decisions can be made on the spot with almost no delay."
    ],
    features: [
      "Sub-90-second deploy to airborne",
      "Live low-latency video feed",
      "Pocket-scale, single-operator transport",
      "Simple handheld controller",
      "Quick-swap battery packs",
      "Rugged, crash-tolerant frame"
    ],
    useCases: [
      { title: "First response", text: "Immediate overhead view of an unfolding incident before teams move in." },
      { title: "Room and building clearing", text: "Quick exterior and approach checks around a structure of interest." },
      { title: "Tactical scouting", text: "Short-range look-ahead for small teams on the move." }
    ],
    stats: [
      { value: "08 HRS", label: "Endurance" },
      { value: "160 KM", label: "Radius" },
      { value: "LIVE", label: "Telemetry" }
    ],
    specs: [
      { label: "Rotor span", value: "0.9 m" },
      { label: "MTOW", value: "4.5 kg" },
      { label: "Deploy time", value: "< 90 sec" },
      { label: "Feed latency", value: "< 150 ms" },
      { label: "Control", value: "Handheld unit" },
      { label: "Battery", value: "Quick-swap packs" }
    ],
    svg: `<svg viewBox="0 0 220 130" class="drone-svg" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
        <line class="silhouette" x1="70" y1="65" x2="150" y2="65"/>
        <line class="silhouette" x1="110" y1="45" x2="110" y2="85"/>
        <circle cx="110" cy="65" r="6" fill="currentColor" stroke="none"/>
        <circle class="rotor" cx="72" cy="45" r="10"/>
        <circle class="rotor" cx="148" cy="45" r="10"/>
        <circle class="rotor" cx="72" cy="85" r="10"/>
        <circle class="rotor" cx="148" cy="85" r="10"/>
        <line class="silhouette" x1="72" y1="45" x2="70" y2="65"/>
        <line class="silhouette" x1="148" y1="45" x2="150" y2="65"/>
        <line class="silhouette" x1="72" y1="85" x2="70" y2="65"/>
        <line class="silhouette" x1="148" y1="85" x2="150" y2="65"/>
        <path class="dim" d="M105 100 a30 30 0 1 1 30 -10" />
      </g>
    </svg>`
  }

};