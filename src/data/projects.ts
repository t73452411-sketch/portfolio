export type ProjectCategory =
  | 'Action / Adventure'
  | 'RPG'
  | 'Horror'
  | 'Strategy'
  | 'Indie'
  | 'Experimental';

export interface ProjectGalleryMedia {
  id: string;
  type: 'image' | 'motion-reel';
  title: string;
  caption: string;
  imageUrl: string;
  aspect?: string;
}

export interface GameProject {
  slug: string;
  code: string;
  title: string;
  category: ProjectCategory;
  genre: string;
  role: string;
  status: string;
  isDemoContent: boolean;
  shortDescription: string;
  technologies: string[];
  year: string;
  coverImage: string;
  accentColor: 'lime' | 'blue';
  // 15 Project Detail Sections
  cinematicIntro: {
    tagline: string;
    logline: string;
    pillars: string[];
  };
  overview: {
    summary: string;
    platform: string;
    perspective: string;
    targetDuration: string;
    teamScope: string;
  };
  storyAndConcept: {
    premise: string;
    worldLore: string;
    narrativeTheme: string;
  };
  gameplayMechanics: {
    title: string;
    description: string;
    playerVerb: string;
  }[];
  coreGameLoop: {
    phases: {
      step: string;
      label: string;
      detail: string;
    }[];
    loopSummary: string;
  };
  characterDesign: {
    protagonist: string;
    silhouetteNotes: string;
    abilityTieIn: string;
  };
  environmentDesign: {
    biomeSummary: string;
    lightingDirection: string;
    landmarkStrategy: string;
  };
  levelDesign: {
    spatialStructure: string;
    pacingArc: string;
    sightlineNotes: string;
  };
  uiUxDesign: {
    philosophy: string;
    diegeticElements: string[];
    accessibilityFeatures: string[];
  };
  developmentProcess: {
    phases: {
      stage: string;
      focus: string;
    }[];
  };
  challengesAndSolutions: {
    challenge: string;
    solution: string;
  }[];
  gallery: ProjectGalleryMedia[];
  lessonsLearned: string[];
}

export const PROJECT_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Action / Adventure',
  'RPG',
  'Horror',
  'Strategy',
  'Indie',
  'Experimental',
];

/**
 * CENTRALIZED EDITABLE PROJECTS DATA
 * All projects below are structured as replaceable demo concept case studies.
 */
export const PROJECTS_DATA: GameProject[] = [
  {
    slug: 'aethelgard-horizon',
    code: 'PRJ // 01',
    title: 'AETHELGARD HORIZON',
    category: 'Action / Adventure',
    genre: 'Atmospheric Sci-Fi Action Adventure',
    role: 'Lead Game & Level Designer',
    status: 'Concept Vertical Slice [Demo]',
    isDemoContent: true,
    shortDescription:
      'Traverse fractured brutalist megaliths and harness gravitational tether physics across a silent, storm-wracked exoplanet.',
    technologies: ['Unreal Engine 5', 'Blueprints', 'Blender', 'Figma'],
    year: '2026',
    coverImage: '/images/project-aethelgard.jpg',
    accentColor: 'lime',
    cinematicIntro: {
      tagline: 'GRAVITY IS A LANGUAGE SPOKEN IN RUINS.',
      logline:
        'Stranded above an ancient orbital graveyard, an expedition cartographer bends localized gravity wells to cross impossible chasms and awaken dormant monoliths.',
      pillars: ['Kinetic Traversal', 'Scale & Solitude', 'Diegetic Telemetry'],
    },
    overview: {
      summary:
        '[Replaceable Demo Case Study] Aethelgard Horizon is a third-person traversal and environmental puzzle-combat concept built around momentum chaining and architectural scale.',
      platform: 'PC / Current-Gen Console Concept',
      perspective: 'Third-Person Dynamic Over-Shoulder',
      targetDuration: '25-Minute Vertical Slice',
      teamScope: 'Solo Design & Prototype Direction',
    },
    storyAndConcept: {
      premise:
        'Following a signal anomaly in the Outer Rim, courier-architect Veyra descends into Sector 04—an abandoned megastructure designed to harvest planetary magnetospheres.',
      worldLore:
        'Every tower acts as an acoustic tuning fork. Centuries without maintenance have turned traversal routes into shifting vertical labyrinths.',
      narrativeTheme:
        'Isolation transformed into curiosity: understanding a lost civilization through the ergonomics of the spaces they left behind.',
    },
    gameplayMechanics: [
      {
        title: 'Kinetic Vector Tether',
        description:
          'Anchor to conductive pylons mid-air to convert vertical fall velocity into horizontal arc momentum.',
        playerVerb: 'ANCHOR / SLING',
      },
      {
        title: 'Pulse Resonance Scan',
        description:
          'Emit a directional sonar wave that briefly highlights climbable ledges, unstable walkways, and hidden lore glyphs.',
        playerVerb: 'SCAN / REVEAL',
      },
      {
        title: 'Polarity Stance Shift',
        description:
          'Toggle exosuit charge between Repel (high jump / shield deflect) and Attract (wall-cling / heavy slam).',
        playerVerb: 'SHIFT / IMPACT',
      },
    ],
    coreGameLoop: {
      loopSummary:
        'Players survey colossal vistas, chart a physical route using environmental cues, execute chained traversal/combat encounters, and restore regional relay towers that physically reshape the horizon.',
      phases: [
        { step: '01', label: 'OBSERVE', detail: 'Read distant monolith beacons and wind currents from high vantage points.' },
        { step: '02', label: 'TRAVERSE', detail: 'Chain tether swings, wall runs, and polarity shifts across gaps.' },
        { step: '03', label: 'DISRUPT', detail: 'Outmaneuver autonomous sentinel drones using environmental hazards.' },
        { step: '04', label: 'STABILIZE', detail: 'Power relay spires to unlock new traversal shortcuts across the valley.' },
      ],
    },
    characterDesign: {
      protagonist:
        'Veyra wears a matte charcoal EVA shell accented by high-visibility lime tether emitters on the shoulders and spine.',
      silhouetteNotes:
        'Asymmetrical cape-harness reacts to wind speed and tether tension, giving players immediate peripheral feedback on velocity without reading numbers.',
      abilityTieIn:
        'Spine-mounted capacitor cells illuminate sequentially as suit charge builds, replacing traditional floating stamina bars.',
    },
    environmentDesign: {
      biomeSummary:
        'Basalt cliffs pierced by monumental concrete-and-titanium obelisks veiled in low volumetric fog.',
      lightingDirection:
        'Cool slate twilight contrasted by piercing electric lime beacon shafts guiding player orientation from 500 meters away.',
      landmarkStrategy:
        'Three tiered citadel spires remain visible from 80% of the map so players always maintain an intuitive mental compass.',
    },
    levelDesign: {
      spatialStructure:
        'Hub-and-spoke valley funneling into vertical interior shafts with multiple skill-expressive bypass routes.',
      pacingArc:
        'Alternates 90 seconds of serene contemplative climbing with 30-second high-velocity chasm crossings.',
      sightlineNotes:
        'Camera subtly pulls back 15% on cliff approaches to frame scale before tightening during interior precision jumps.',
    },
    uiUxDesign: {
      philosophy:
        'Zero permanent HUD clutter. Telemetry appears only during active scanning or suit state transitions.',
      diegeticElements: [
        'Backpack charge gauge integrated directly onto character armor',
        'Tether arc preview projected as thin laser geometry in world space',
        'Minimalist coordinate strip during sonar pings',
      ],
      accessibilityFeatures: [
        'Tether timing window slider & auto-snap assist',
        'High-contrast ledge outline toggle',
        'Camera shake reduction & motion-blur disable',
      ],
    },
    developmentProcess: {
      phases: [
        { stage: 'Paper & Sightline Mapping', focus: 'Sketched valley elevation profiles and landmark visibility cones.' },
        { stage: 'Greybox Movement Lab', focus: 'Tuned jump arcs, coyote time, and tether release angles in UE5.' },
        { stage: 'Atmosphere & Lighting Pass', focus: 'Built volumetric fog corridors and lime emissive guidance cues.' },
        { stage: 'Playtest Tuning', focus: 'Adjusted camera lead distance to reduce blind-landing frustration.' },
      ],
    },
    challengesAndSolutions: [
      {
        challenge: 'Players lost orientation during fast mid-air tether camera swings.',
        solution:
          'Implemented soft horizon-lock damping and subtle directional particle streaks that point toward the next anchor node.',
      },
      {
        challenge: 'Monumental scale made gaps look deceptively short or impossibly long.',
        solution:
          'Placed standardized human-scale guardrail struts along ledges and calibrated tether reticle color shifts at exact grab range.',
      },
    ],
    gallery: [
      {
        id: 'aeth-1',
        type: 'image',
        title: 'Monolith Valley Keyframe',
        caption: 'Primary vista establishing landmark hierarchy and atmospheric depth.',
        imageUrl: '/images/project-aethelgard.jpg',
      },
      {
        id: 'aeth-2',
        type: 'image',
        title: 'Level Blockout Topology',
        caption: 'Top-down sightline vectors and vertical traversal node chart.',
        imageUrl: '/images/bts-level-map.svg',
      },
      {
        id: 'aeth-3',
        type: 'motion-reel',
        title: 'Corridor Lighting & Fog Study',
        caption: 'Volumetric shaft lighting test transitioning from greybox to mood pass.',
        imageUrl: '/images/bts-environment-study.svg',
      },
    ],
    lessonsLearned: [
      'Traversal mechanics feel twice as rewarding when level landmarks act as subtle movement prompts.',
      'Diegetic armor feedback reduces HUD glance fatigue during rapid platforming sequences.',
      'Testing jump physics in flat greyboxes early prevents expensive level re-scaling later.',
    ],
  },
  {
    slug: 'echoes-of-the-hollow',
    code: 'PRJ // 02',
    title: 'ECHOES OF THE HOLLOW',
    category: 'Horror',
    genre: 'Subterranean Survival Horror',
    role: 'Systems & Encounter Designer',
    status: 'Playable Prototype [Demo]',
    isDemoContent: true,
    shortDescription:
      'Navigate flooded deep-crust research decks where sound carries lethal consequences and light is a finite currency.',
    technologies: ['Unreal Engine 5', 'C++', 'Wwise Concept', 'Photoshop'],
    year: '2025',
    coverImage: '/images/project-echoes-hollow.jpg',
    accentColor: 'blue',
    cinematicIntro: {
      tagline: 'EVERY FOOTSTEP REVEALS YOUR COORDINATES.',
      logline:
        'A lone acoustic technician descends into a sealed trench facility after seismic shifts rupture containment—armed only with a directional sound-masking emitter.',
      pillars: ['Acoustic Stealth', 'Scarcity Tension', 'Claustrophobic Pacing'],
    },
    overview: {
      summary:
        '[Replaceable Demo Case Study] Echoes of the Hollow explores non-combat horror tension built around real-time decibel propagation and spatial audio deception.',
      platform: 'PC',
      perspective: 'First-Person Visor Perspective',
      targetDuration: '15-Minute Demo Wing',
      teamScope: 'Solo Prototype',
    },
    storyAndConcept: {
      premise:
        'Station Pelagic-9 went dark 72 hours ago. Instead of distress calls, surface receivers picked up rhythmic clicking echoing through the hull.',
      worldLore:
        'Bioluminescent deep-sea flora colonized the flooded lower sectors, reacting sensitively to electrical currents and vocal frequencies.',
      narrativeTheme:
        'Vulnerability and patience—listening becomes both your primary weapon and your greatest risk.',
    },
    gameplayMechanics: [
      {
        title: 'Acoustic Decoy & Masking',
        description:
          'Sync your movement with ambient machinery thumps or fire a timed sonar chime to misdirect blind stalkers.',
        playerVerb: 'LISTEN / MASK',
      },
      {
        title: 'Shared Battery Economy',
        description:
          'Flashlight intensity, visor sonar, and door overrides draw from the exact same emergency cell pool.',
        playerVerb: 'ALLOCATE / SURVIVE',
      },
      {
        title: 'Breath & Heartbeat Control',
        description:
          'Sprinting spikes visor condensation and audio output; pausing inside lockers stabilizes pulse rate.',
        playerVerb: 'STILL / RECOVER',
      },
    ],
    coreGameLoop: {
      loopSummary:
        'Read environmental noise thresholds, route through dark maintenance ducts, scavenge battery cells, and unlock bulkhead seals while managing panic.',
      phases: [
        { step: '01', label: 'SCOUT', detail: 'Peek around flooded bulkheads and measure ambient machinery cadence.' },
        { step: '02', label: 'COMMIT', detail: 'Move during loud steam vents or risk crossing open water silently.' },
        { step: '03', label: 'ADAPT', detail: 'Trigger distraction lures when stalker patrols converge on choke points.' },
        { step: '04', label: 'SEAL', detail: 'Power bulkhead consoles to secure a temporary save sanctuary.' },
      ],
    },
    characterDesign: {
      protagonist:
        'Diving-rig specialist outfitted in a heavy pressurized suit with subtle wrist telemetry and visor condensation shaders.',
      silhouetteNotes:
        'Stalker creatures feature elongated auditory frills that flare open when detecting player decibels, providing clear visual telegraphing.',
      abilityTieIn:
        'Audio visualizer wave sits subtly along the lower visor rim rather than an abstract mini-map.',
    },
    environmentDesign: {
      biomeSummary:
        'Brutalist submerged concrete labs overtaken by cold bioluminescent tendrils and ankle-deep murky water.',
      lightingDirection:
        '90% pitch occlusion punctuated by flickering electric-blue emergency strobes and organic spore glows.',
      landmarkStrategy:
        'Color-coded bulkhead piping guides players back toward central airlocks even in near-total darkness.',
    },
    levelDesign: {
      spatialStructure:
        'Interconnected loop corridors with lockable security shutters allowing dynamic route rerouting.',
      pacingArc:
        'Long stretches of oppressive quiet punctuated by sudden power-rerouting alarm sequences.',
      sightlineNotes:
        'Grated floors and glass observation booths create asymmetric tension—seeing threats before they can reach you.',
    },
    uiUxDesign: {
      philosophy:
        'Diegetic visor interface where battery drain subtly dims peripheral HUD glyphs.',
      diegeticElements: [
        'Decibel waveform integrated on wrist scanner',
        'Fogged visor breath effect tied to stamina',
        'Physical keycard slot indicators on locked doors',
      ],
      accessibilityFeatures: [
        'Directional visual sound radar for deaf/hard-of-hearing players',
        'Adjustable flashlight minimum ambient floor',
        'Toggle hold-to-crouch',
      ],
    },
    developmentProcess: {
      phases: [
        { stage: 'Sound Propagation Prototype', focus: 'Built raycast occlusion tests for footsteps across materials.' },
        { stage: 'Corridor Loop Blocking', focus: 'Designed 3-way escape loops to avoid unfair dead ends.' },
        { stage: 'Creature State Machine', focus: 'Implemented Investigate / Hunt / Search cooldown behaviors.' },
        { stage: 'Contrast & Readability Pass', focus: 'Added cold blue rim lighting so silhouettes remain legible.' },
      ],
    },
    challengesAndSolutions: [
      {
        challenge: 'Pure darkness caused players to walk into walls and feel cheated.',
        solution:
          'Introduced faint bioluminescent moss along baseboards and subtle acoustic echo feedback.',
      },
      {
        challenge: 'Players hoarded battery cells and never used active abilities.',
        solution:
          'Designed recharge stations at major milestones so spending power during tense chases felt strategic rather than punishing.',
      },
    ],
    gallery: [
      {
        id: 'echo-1',
        type: 'image',
        title: 'Flooded Containment Wing',
        caption: 'Bioluminescent spore clusters illuminating flooded concrete corridors.',
        imageUrl: '/images/project-echoes-hollow.jpg',
      },
      {
        id: 'echo-2',
        type: 'image',
        title: 'Environment Mood Study',
        caption: 'Volumetric light shafts and silhouette readability pass.',
        imageUrl: '/images/bts-environment-study.svg',
      },
    ],
    lessonsLearned: [
      'In horror, giving the player a readable threat cue is scarier than unpredictable instant failure.',
      'Visual accessibility overlays can enhance tension for all players when styled diegetically.',
    ],
  },
  {
    slug: 'chronos-protocol',
    code: 'PRJ // 03',
    title: 'CHRONOS PROTOCOL',
    category: 'Strategy',
    genre: 'Tactical Time-Branching Strategy',
    role: 'Combat & Systems Architect',
    status: 'Systems Prototype [Demo]',
    isDemoContent: true,
    shortDescription:
      'Command autonomous cyber-squads across fractured orbital sectors where every turn leaves a replayable temporal echo.',
    technologies: ['Unity', 'C#', 'Python', 'Figma'],
    year: '2026',
    coverImage: '/images/project-chronos-protocol.svg',
    accentColor: 'blue',
    cinematicIntro: {
      tagline: 'OUTTHINK THE TIMELINE BEFORE IT COLLAPSES.',
      logline:
        'In a hyper-dense megacity under orbital lockdown, tactical commanders deploy asynchronous squad ghosts that cooperate with their own past turns.',
      pillars: ['Temporal Determinism', 'Zero-RNG Clarity', 'Squad Synergy'],
    },
    overview: {
      summary:
        '[Replaceable Demo Case Study] Chronos Protocol reimagines turn-based tactics with deterministic hit calculations and parallel timeline projection.',
      platform: 'PC / Tablet',
      perspective: 'Elevated Isometric Holographic Diorama',
      targetDuration: '3-Encounter Tactical Skirmish',
      teamScope: 'Systems & UI Design Lead',
    },
    storyAndConcept: {
      premise:
        'Rogue defense AIs severed Sector 09 from global relays. Your strike unit uses localized chronal buffers to preview and rewrite five-second engagement windows.',
      worldLore:
        'Each rooftop battle takes place atop suspended data monoliths pulsing with city telemetry.',
      narrativeTheme:
        'Precision over brute force—turning a 1-vs-4 disadvantage into choreography.',
    },
    gameplayMechanics: [
      {
        title: 'Echo Action Recording',
        description:
          'Units can lock a turn action as an Echo, letting a second squadmate flank around the exact firing lane next cycle.',
        playerVerb: 'RECORD / SYNC',
      },
      {
        title: 'Deterministic Preview Arcs',
        description:
          'No hidden dice rolls: line-of-sight, armor shred, and knockback trajectories show exact outcomes before committing.',
        playerVerb: 'CALCULATE / COMMIT',
      },
      {
        title: 'Grid Elevation Control',
        description:
          'High-ground tiles amplify suppression range while exposed bridges can be severed mid-turn.',
        playerVerb: 'ELEVATE / SEVER',
      },
    ],
    coreGameLoop: {
      loopSummary:
        'Inspect deterministic enemy intent telegraphs, sequence squad combos across time echoes, execute synchronized strikes, and salvage modular upgrades.',
      phases: [
        { step: '01', label: 'READ INTENT', detail: 'Inspect enemy targeting lasers and next-turn hazard zones.' },
        { step: '02', label: 'SEQUENCE', detail: 'Chain displacement abilities to push foes into crossfire.' },
        { step: '03', label: 'EXECUTE', detail: 'Watch the simultaneous 5-second timeline play out cinematically.' },
        { step: '04', label: 'RECALIBRATE', detail: 'Reallocate energy cores across squad loadouts between waves.' },
      ],
    },
    characterDesign: {
      protagonist:
        'Four specialized operator chassis distinguished by crisp geometric silhouettes and color-coded tactical visors.',
      silhouetteNotes:
        'Heavy Breacher, Recon Sniper, Chrono-Sapper, and Shield Anchor each read cleanly even from distant isometric zoom.',
      abilityTieIn:
        'Holographic trail projections preview ghost positions during timeline planning.',
    },
    environmentDesign: {
      biomeSummary:
        'Sleek obsidian megacity rooftops wired with electric-blue tactical topography grids and neon containment barriers.',
      lightingDirection:
        'High-contrast dark ground plane ensuring bright lime and blue unit threat lines pop effortlessly.',
      landmarkStrategy:
        'Destructible relay pylons act as focal combat objectives in every arena.',
    },
    levelDesign: {
      spatialStructure:
        'Compact 10x10 to 14x14 tactical boards engineered for 3-turn dynamic puzzle resolution.',
      pacingArc:
        'Each encounter introduces one new environmental hazard rule before combining mechanics in climax waves.',
      sightlineNotes:
        'Grid elevation tiers step cleanly at 2-meter increments for instant cover comprehension.',
    },
    uiUxDesign: {
      philosophy:
        'Tactical clarity inspired by military telemetry HUDs—zero clutter, crisp monospace damage previews.',
      diegeticElements: [
        'Projected floor grid lines shifting color on elevation change',
        'Timeline scrubber along bottom viewport edge',
        'Crisp targeting reticles directly anchored to enemy chassis',
      ],
      accessibilityFeatures: [
        'Colorblind-safe symbol differentiation on friendly/enemy intents',
        'Full keyboard & mouse grid navigation',
        'Undo-last-step support during planning phase',
      ],
    },
    developmentProcess: {
      phases: [
        { stage: 'Python Combat Simulator', focus: 'Simulated 10,000 encounter permutations to balance action economy.' },
        { stage: 'Figma HUD Matrix', focus: 'Designed high-legibility command cards and timeline scrubbers.' },
        { stage: 'Unity Grid Engine', focus: 'Built deterministic command pattern supporting full step rewind.' },
        { stage: 'Visual Polish', focus: 'Added camera tilt transitions on synchronized finisher moves.' },
      ],
    },
    challengesAndSolutions: [
      {
        challenge: 'Time-echo mechanics overwhelmed new players in turn one.',
        solution:
          'Deferred the Echo mechanic until Encounter 02 after mastering basic knockback combos in Encounter 01.',
      },
      {
        challenge: 'Overlapping targeting lines created visual spaghetti.',
        solution:
          'Highlighted only hovered-unit arcs at 100% opacity while dimming inactive trajectories to 20%.',
      },
    ],
    gallery: [
      {
        id: 'chronos-1',
        type: 'image',
        title: 'Orbital Command Diorama',
        caption: 'Isometric tactical grid visual target with holographic contours.',
        imageUrl: '/images/project-chronos-protocol.svg',
      },
      {
        id: 'chronos-2',
        type: 'image',
        title: 'Encounter Topology Blueprint',
        caption: 'Sightline and cover density layout map.',
        imageUrl: '/images/bts-level-map.svg',
      },
    ],
    lessonsLearned: [
      'Deterministic tactics thrive when failure feels clearly caused by player choices rather than RNG.',
      'Information hierarchy (hover-focus dimming) solves 80% of strategy UI clutter.',
    ],
  },
  {
    slug: 'solaris-drift',
    code: 'PRJ // 04',
    title: 'SOLARIS DRIFT',
    category: 'Indie',
    genre: 'Stylized Exploration Adventure',
    role: 'Creator & World Designer',
    status: 'Completed Concept Slice [Demo]',
    isDemoContent: true,
    shortDescription:
      'Sail across obsidian salt flats on a solar-powered skiff, uncovering resonant shrines and silent desert folklore.',
    technologies: ['Godot', 'Blender', 'Illustrator', 'Figma'],
    year: '2024',
    coverImage: '/images/project-solaris-drift.jpg',
    accentColor: 'lime',
    cinematicIntro: {
      tagline: 'FOLLOW THE WIND WHERE MAPS END.',
      logline:
        'A meditative indie journey across vast twilight dunes where wind mastery replaces combat and the horizon tells the story.',
      pillars: ['Flow-State Momentum', 'Wordless Lore', 'Painterly Minimalism'],
    },
    overview: {
      summary:
        '[Replaceable Demo Case Study] Solaris Drift centers on pure kinesthetic joy—tuning glider sail tension against dynamic desert gusts.',
      platform: 'PC / Steam Deck Concept',
      perspective: 'Wide Cinematic Third-Person Follow',
      targetDuration: '20-Minute Atmospheric Journey',
      teamScope: 'Solo Creator',
    },
    storyAndConcept: {
      premise:
        'Every decade the Sun Basin cools enough to cross. You carry a single glass seed toward the distant Observatory before the tide returns.',
      worldLore:
        'Ancient wind-harps carved into basalt arches hum harmonic chords as your glider slices past.',
      narrativeTheme:
        'Stillness, momentum, and letting go of urgency.',
    },
    gameplayMechanics: [
      {
        title: 'Dynamic Sail Trim',
        description:
          'Angle solar wings into crosswinds to accelerate cleanly or open flaps to carve tight canyon turns.',
        playerVerb: 'TRIM / CARVE',
      },
      {
        title: 'Thermal Updraft Riding',
        description:
          'Spot shimmering heat plumes rising from geothermal vents to launch over shattered aqueducts.',
        playerVerb: 'SOAR / GLIDE',
      },
    ],
    coreGameLoop: {
      loopSummary:
        'Catch crosswinds across wide expanses, ride thermals over ruin gates, chime harmonic monoliths, and unlock new wind currents.',
      phases: [
        { step: '01', label: 'DEPART', detail: 'Read cloud-streak wind direction from camp ridges.' },
        { step: '02', label: 'MOMENTUM', detail: 'Chain dune slopes and sail boosts for effortless speed.' },
        { step: '03', label: 'DISCOVER', detail: 'Decipher visual murals inside sunken wind temples.' },
      ],
    },
    characterDesign: {
      protagonist:
        'Cloaked desert courier whose scarf trails smoothly to double as an instant wind-direction indicator.',
      silhouetteNotes:
        'Minimalist triangular silhouette keeps focus on posture and glider wing lean.',
      abilityTieIn:
        'Solar sail fabric shifts from deep slate to warm lime-gold when catching peak thermal lift.',
    },
    environmentDesign: {
      biomeSummary:
        'Sweeping dark basalt dunes, mirror-like salt lakes, and monumental weathered stone arches.',
      lightingDirection:
        'Deep twilight indigo shadows contrasted by crisp horizon rim light.',
      landmarkStrategy:
        'Distant astronomical ring looms across every biome as an unmistakable north star.',
    },
    levelDesign: {
      spatialStructure:
        'Open desert basin punctuated by tight canyon obstacle gauntlets.',
      pacingArc:
        'Wide liberating glides alternating with intimate ruin exploration on foot.',
      sightlineNotes:
        'Sand crests gently frame distant shrines right at the apex of each climb.',
    },
    uiUxDesign: {
      philosophy:
        'Completely textless during gameplay—only audio pitch and scarf physics communicate speed.',
      diegeticElements: [
        'Sail shimmer indicating peak charge',
        'Scarf physics showing real-time wind vectors',
      ],
      accessibilityFeatures: [
        'Auto-cruise assist mode',
        'Gentle camera horizon stabilization',
      ],
    },
    developmentProcess: {
      phases: [
        { stage: 'Vehicle Feel Sandbox', focus: 'Iterated glider drag and turn curves in Godot.' },
        { stage: 'Landmark Placement', focus: 'Positioned colossal arches to frame natural travel lines.' },
      ],
    },
    challengesAndSolutions: [
      {
        challenge: 'Vast open dunes initially felt empty and slow.',
        solution:
          'Added subtle speed dust ribbons, ground-proximity FOV widening, and rhythmic wind-harp audio triggers.',
      },
    ],
    gallery: [
      {
        id: 'solaris-1',
        type: 'image',
        title: 'Twilight Dune Departure',
        caption: 'Glider silhouette and distant astronomical landmark composition.',
        imageUrl: '/images/project-solaris-drift.jpg',
      },
    ],
    lessonsLearned: [
      'Speed perception comes 70% from camera FOV, audio pitch, and ground texture cues rather than raw velocity numbers.',
    ],
  },
  {
    slug: 'neural-bloom',
    code: 'PRJ // 05',
    title: 'NEURAL BLOOM',
    category: 'Experimental',
    genre: 'Interactive Spatial Memory Experience',
    role: 'Experimental Designer & Prototyper',
    status: 'Interactive R&D Lab [Demo]',
    isDemoContent: true,
    shortDescription:
      'Step inside living memory architectures suspended in void space—rewiring perception rules to solve non-Euclidean puzzles.',
    technologies: ['Three.js', 'Godot', 'Python', 'Figma'],
    year: '2026',
    coverImage: '/images/project-neural-bloom.jpg',
    accentColor: 'blue',
    cinematicIntro: {
      tagline: 'ARCHITECTURE REMEMBERS WHAT WORDS FORGET.',
      logline:
        'An experimental first-person puzzle space where rotating your perspective literally connects disconnected floating rooms.',
      pillars: ['Perspective Illusions', 'Generative Audio', 'Surreal Minimalism'],
    },
    overview: {
      summary:
        '[Replaceable Demo Case Study] Neural Bloom investigates how camera framing and non-Euclidean portals can express psychological memory recall.',
      platform: 'WebGL / PC',
      perspective: 'First-Person Surreal Space',
      targetDuration: '12-Minute Interactive Anthology',
      teamScope: 'Solo Experimental Build',
    },
    storyAndConcept: {
      premise:
        'Navigate a fragmented digital archive reconstructing a vanished architect’s final blueprint from suspended room shards.',
      worldLore:
        'Glowing synaptic filaments bridge architectural fragments whenever two thematic motifs align visually.',
      narrativeTheme:
        'Memory is associative, not chronological.',
    },
    gameplayMechanics: [
      {
        title: 'Synaptic Alignment',
        description:
          'Stand at vantage nodes so two distant floating ruins visually overlap, welding them into a walkable bridge.',
        playerVerb: 'ALIGN / BRIDGE',
      },
      {
        title: 'Resonance Tuning',
        description:
          'Adjust harmonic frequencies of memory nodes to reveal hidden staircases and temporal echoes.',
        playerVerb: 'TUNE / UNFOLD',
      },
    ],
    coreGameLoop: {
      loopSummary:
        'Explore floating room islands, locate alignment vantage rings, snap impossible geometry together, and unlock deeper memory strata.',
      phases: [
        { step: '01', label: 'WANDER', detail: 'Observe fragmented architectural silhouettes in the void.' },
        { step: '02', label: 'FRAME', detail: 'Align floating filaments from specific geometric viewpoints.' },
        { step: '03', label: 'CROSS', detail: 'Walk across newly formed impossible pathways.' },
      ],
    },
    characterDesign: {
      protagonist:
        'Disembodied observer represented only by subtle shadow footsteps and fingertip light trails.',
      silhouetteNotes: 'Clean minimalist architectural forms replace literal avatars.',
      abilityTieIn: 'Focal crosshair subtly morphs into a geometric compass near alignment sweet spots.',
    },
    environmentDesign: {
      biomeSummary:
        'Infinite obsidian void illuminated by luminous blue-and-lime filament threads and suspended brutalist stairs.',
      lightingDirection: 'Emissive wireframe accents against deep #08090D darkness.',
      landmarkStrategy: 'Central rotating memory core anchors spatial orientation at all times.',
    },
    levelDesign: {
      spatialStructure: 'Clustered floating islands connected through perspective-locked portals.',
      pacingArc: 'Gentle onboarding illusion leading to multi-layered recursive rooms.',
      sightlineNotes: 'Every island intentionally exposes one puzzle hint from across the void.',
    },
    uiUxDesign: {
      philosophy: 'Ultra-minimal typographic coordinates floating gently in 3D space.',
      diegeticElements: ['Reticle geometry morphing on alignment', 'Ambient audio chord resolution on solve'],
      accessibilityFeatures: ['Generous alignment snap tolerance', 'No time limits or failure states'],
    },
    developmentProcess: {
      phases: [
        { stage: 'Shader & Portal Tests', focus: 'Prototyped perspective projection math in WebGL/Three.js.' },
        { stage: 'Audio-Visual Sync', focus: 'Mapped procedural chords to filament connection events.' },
      ],
    },
    challengesAndSolutions: [
      {
        challenge: 'Pixel-exact perspective alignment felt finicky and frustrating.',
        solution:
          'Added subtle magnetic reticle pull and harmonic pitch escalation as the player approaches the right angle.',
      },
    ],
    gallery: [
      {
        id: 'neural-1',
        type: 'image',
        title: 'Synaptic Void Architecture',
        caption: 'Suspended memory rooms linked by glowing telemetry filaments.',
        imageUrl: '/images/project-neural-bloom.jpg',
      },
    ],
    lessonsLearned: [
      'Experimental puzzle games succeed when the "aha!" moment feels generous rather than pixel-pedantic.',
    ],
  },
  {
    slug: 'valkyrie-of-ashes',
    code: 'PRJ // 06',
    title: 'VALKYRIE OF ASHES',
    category: 'RPG',
    genre: 'Dark Mythic Action RPG',
    role: 'Combat & Narrative Systems Designer',
    status: 'Design Bible & Combat Slice [Demo]',
    isDemoContent: true,
    shortDescription:
      'Forge oaths with shattered citadel guardians in an ash-choked RPG where every dialogue choice alters your combat stance.',
    technologies: ['Unreal Engine 5', 'C++', 'Blender', 'Photoshop'],
    year: '2025',
    coverImage: '/images/project-valkyrie-ashes.jpg',
    accentColor: 'lime',
    cinematicIntro: {
      tagline: 'YOUR CONVICTIONS SHAPE YOUR BLADE.',
      logline:
        'An atmospheric dark RPG uniting deliberate stamina-based melee combat with a dynamic moral-oath skill tree.',
      pillars: ['Stance-Driven Combat', 'Moral Consequences', 'Mythic World Decay'],
    },
    overview: {
      summary:
        '[Replaceable Demo Case Study] Valkyrie of Ashes links narrative dialogue directly to mechanical combat stances, ensuring story choices carry weight in every duel.',
      platform: 'PC / Console',
      perspective: 'Third-Person Locked-Camera Action RPG',
      targetDuration: '30-Minute Citadel Bridge Slice',
      teamScope: 'Combat & Narrative Systems Concept',
    },
    storyAndConcept: {
      premise:
        'An ancient sky-citadel fell during a forgotten war of vows. As an Ash-Bearer, you inherit the memories—and curses—of defeated wardens.',
      worldLore:
        'Runes carved into broken basalt bridges glow brighter when the player honors or breaks specific faction oaths.',
      narrativeTheme:
        'Power always demands an ethical trade-off.',
    },
    gameplayMechanics: [
      {
        title: 'Oath-Bound Combat Stances',
        description:
          'Swearing vows to citadel spirits unlocks distinct weapon parries, dash timings, and elemental finishers.',
        playerVerb: 'VOW / PARRY',
      },
      {
        title: 'Posture & Ember Economy',
        description:
          'Aggressive deflects build Ember charge, letting players choose between burst healing or devastating stance breaks.',
        playerVerb: 'DEFLECT / UNLEASH',
      },
    ],
    coreGameLoop: {
      loopSummary:
        'Explore ruined bridge sectors, converse with lingering warden spirits, adapt combat stances to boss patterns, and reshape faction allegiance.',
      phases: [
        { step: '01', label: 'APPROACH', detail: 'Read environmental clues foreshadowing the sector warden’s fighting style.' },
        { step: '02', label: 'COMMUNE', detail: 'Navigate branching oath dialogues with lingering citadel spirits.' },
        { step: '03', label: 'DUEL', detail: 'Master rhythmic parries, spacing, and Ember risk management.' },
        { step: '04', label: 'REFORGE', detail: 'Bind acquired runes to evolve hybrid weapon stances.' },
      ],
    },
    characterDesign: {
      protagonist:
        'Weathered ash-cloak knight carrying a segmented rune blade whose etched veins shift color per active oath.',
      silhouetteNotes:
        'Tall broken citadel statues frame the protagonist to emphasize mythic scale.',
      abilityTieIn:
        'Weapon glow intensity tracks current Ember charge cleanly during boss duels.',
    },
    environmentDesign: {
      biomeSummary:
        'Shattered obsidian viaducts suspended over ash chasms, flanked by colossal weathered monolith statues.',
      lightingDirection:
        'Smoky twilight overcast pierced by cool cyan rune emissions and ember sparks.',
      landmarkStrategy:
        'The fractured Citadel Crown stands centered at the end of the Great Bridge.',
    },
    levelDesign: {
      spatialStructure:
        'Interlocking bridge spans with lower catacomb shortcuts looping back to central bonfires.',
      pacingArc:
        'Methodical enemy scouting leading to intense multi-phase boss choreography.',
      sightlineNotes:
        'Long bridge corridors let players study patrolling knights long before aggro range.',
    },
    uiUxDesign: {
      philosophy:
        'Classic dark-editorial RPG clarity with razor-thin geometric frames and subtle serif/grotesk hierarchy.',
      diegeticElements: ['Blade rune saturation', 'Ash particle density shifting near boss arenas'],
      accessibilityFeatures: ['Parry timing window assist', 'HUD scale options', 'Subtitled audio cues'],
    },
    developmentProcess: {
      phases: [
        { stage: 'Frame-Data Spreadsheet', focus: 'Mapped startup, active, and recovery frames for 3 weapon classes.' },
        { stage: 'Character Turnarounds', focus: 'Sketched armor silhouettes and oath-weapon visual states.' },
      ],
    },
    challengesAndSolutions: [
      {
        challenge: 'Linking narrative choices to combat risked locking players into weak builds.',
        solution:
          'Balanced every oath stance as a lateral playstyle shift (speed vs poise vs range) rather than raw power upgrades.',
      },
    ],
    gallery: [
      {
        id: 'valk-1',
        type: 'image',
        title: 'Citadel Bridge Approach',
        caption: 'Ruined viaduct key art establishing scale and mythic atmosphere.',
        imageUrl: '/images/project-valkyrie-ashes.jpg',
      },
      {
        id: 'valk-2',
        type: 'image',
        title: 'Character Silhouette Sheet',
        caption: 'Pre-production armor proportions and weapon turnaround.',
        imageUrl: '/images/bts-character-sheet.svg',
      },
    ],
    lessonsLearned: [
      'Narrative RPG systems shine brightest when story decisions visibly alter how the player moves and fights.',
    ],
  },
];
