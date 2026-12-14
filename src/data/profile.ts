export interface DesignerStat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  note: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  phase: string;
  title: string;
  context: string;
  summary: string;
  highlights: string[];
}

export interface ProfileData {
  brandName: string;
  monogram: string;
  designerName: string;
  roleTitle: string;
  location: string;
  availability: string;
  portraitUrl: string;
  headline: string;
  introduction: string;
  background: string;
  philosophy: string;
  creativeProcessSummary: string;
  personalStatement: string;
  demoNotice: string;
  email: string;
  /**
   * Optional Formspree / Web3Forms / custom API endpoint.
   * Leave empty string '' to prevent simulated fake submissions and clearly guide setup or open mail client.
   */
  contactEndpoint: string;
}

/**
 * CENTRALIZED EDITABLE DESIGNER PROFILE
 * Replace these demo values with your real biographical details, contact endpoint, and stats.
 */
export const PROFILE_DATA: ProfileData = {
  brandName: 'BEYOND THE SCREEN',
  monogram: 'PG//01',
  designerName: 'Pritam Gupta',
  roleTitle: 'Game Designer | World Builder | Interactive Storyteller',
  location: 'Remote / Worldwide',
  availability: 'Open to Game Design Roles & Creative Collaborations',
  portraitUrl: '/images/designer-portrait.jpg',
  headline: 'THE MIND BEHIND THE WORLDS',
  introduction:
    'I design interactive systems, atmospheric worlds, and narrative-driven gameplay loops where every mechanic communicates meaning without breaking player immersion.',
  background:
    '[Editable Demo Bio] Focusing on systems-driven level architecture, environmental storytelling, and tactile HUD interfaces. My practice bridges rapid playable prototyping with high-atmosphere art direction.',
  philosophy:
    'A memorable game world is not scenery—it is a set of rules, spatial tensions, and quiet discoveries that reward curiosity. Mechanics should reinforce emotion, and every UI element should feel diegetic to the universe.',
  creativeProcessSummary:
    'From greybox spatial studies and paper-prototyped combat economies to responsive Unreal/Unity vertical slices, I iterate directly with playable builds to validate feel before polish.',
  personalStatement:
    '"Players rarely remember a cutscene line for line—they remember the moment a system surprised them and made them feel truly present inside another reality."',
  demoNotice:
    'Portfolio showcase includes editable template biography, stats, and playable concept case studies marked as replaceable demo content.',
  email: 'hello@beyondthescreen.studio',
  contactEndpoint: '',
};

/**
 * EDITABLE STATISTICS (Demo Placeholder Values — Replace with verified personal figures)
 */
export const DESIGNER_STATS: DesignerStat[] = [
  {
    id: 'games-designed',
    label: 'Concept Worlds Built',
    value: 6,
    suffix: '',
    note: 'Editable demo count',
  },
  {
    id: 'years-experience',
    label: 'Years Exploring Craft',
    value: 4,
    suffix: '+',
    note: 'Editable demo count',
  },
  {
    id: 'projects-completed',
    label: 'Prototypes & Slices',
    value: 14,
    suffix: '',
    note: 'Editable demo count',
  },
  {
    id: 'technologies-mastered',
    label: 'Core Engines & Tools',
    value: 12,
    suffix: '',
    note: 'Editable demo count',
  },
];

/**
 * EDITABLE JOURNEY TIMELINE (Replaceable Demo Milestones)
 */
export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    id: 'origin',
    period: 'PHASE 01 // ORIGIN',
    phase: 'Beginning of Journey',
    title: 'Deconstructing Worlds & Rule Systems',
    context: 'Independent Study & Modding [Demo Milestone]',
    summary:
      'Started by reverse-engineering level pacing, camera framing, and encounter loops in narrative action titles and sketching spatial dungeon maps on grid notebooks.',
    highlights: [
      'Analyzed spatial sightlines and player guidance through lighting',
      'Built custom sandbox encounters and puzzle sequences',
      'Established personal design-document templates',
    ],
  },
  {
    id: 'first-project',
    period: 'PHASE 02 // FIRST BUILD',
    phase: 'First Playable Game Project',
    title: 'Solaris Drift — Movement-First Prototype',
    context: 'Solo Prototype [Demo Milestone]',
    summary:
      'Designed and shipped a compact exploration prototype focused on momentum gliding, environmental wind cues, and minimal zero-text HUD feedback.',
    highlights: [
      'Prototyped core traversal loop and camera spring physics',
      'Iterated through structured playtest sessions on pacing',
      'Crafted diegetic audio/visual landmark navigation',
    ],
  },
  {
    id: 'milestones',
    period: 'PHASE 03 // SYSTEMS & WORLDS',
    phase: 'Major Creative Milestones',
    title: 'Multi-Genre Vertical Slices & Combat Loops',
    context: 'Systems & Narrative Focus [Demo Milestone]',
    summary:
      'Expanded into horror tension pacing, tactical grid economies, and branching narrative state machines across Unreal Engine, Unity, and Godot.',
    highlights: [
      'Authored modular enemy behavior & risk-reward resource loops',
      'Designed unified diegetic HUD systems in Figma and engine UI',
      'Led greybox-to-lit environment vertical slice pipelines',
    ],
  },
  {
    id: 'current',
    period: 'PHASE 04 // PRESENT',
    phase: 'Current Work',
    title: 'Beyond The Screen — Interactive Direction',
    context: 'Active R&D & Portfolio Showcase',
    summary:
      'Exploring atmospheric sci-fi world-building, experimental web-playable mechanics, and next-gen spatial interfaces that blur cinema and play.',
    highlights: [
      'Developing playable vertical slices & systems documentation',
      'Combining 3D web tech with tactile game-inspired UX',
      'Seeking collaborative studio & indie design challenges',
    ],
  },
];
