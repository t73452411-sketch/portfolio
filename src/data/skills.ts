export interface SkillItem {
  id: string;
  name: string;
  tag: string;
  focus: string;
  deliverable: string;
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  accent: 'lime' | 'blue';
  description: string;
  items: SkillItem[];
}

/**
 * CENTRALIZED EDITABLE SKILLS ARSENAL
 * No arbitrary percentage bars—uses structured domain focus & deliverable mapping.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'game-design',
    code: 'SYS // 01',
    title: 'GAME DESIGN',
    accent: 'lime',
    description:
      'Core architectural discipline focused on player agency, systemic depth, spatial storytelling, and emotional pacing.',
    items: [
      {
        id: 'mechanics',
        name: 'Game mechanics',
        tag: 'CORE LOOP',
        focus: 'Input feel, risk-reward tension, emergent interactions',
        deliverable: 'Mechanic specs & state diagrams',
      },
      {
        id: 'level-design',
        name: 'Level design',
        tag: 'SPATIAL FLOW',
        focus: 'Sightlines, pacing beats, gating & landmark navigation',
        deliverable: 'Top-down maps & 3D greyboxes',
      },
      {
        id: 'balancing',
        name: 'Game balancing',
        tag: 'ECONOMY',
        focus: 'Progression curves, resource scarcity, encounter tuning',
        deliverable: 'Telemetry sheets & economy models',
      },
      {
        id: 'narrative',
        name: 'Narrative design',
        tag: 'LORE & ARC',
        focus: 'Environmental storytelling, branching dialogue, tone',
        deliverable: 'World bibles & narrative flowcharts',
      },
      {
        id: 'psychology',
        name: 'Player psychology',
        tag: 'COGNITION',
        focus: 'Onboarding, flow state, curiosity hooks & payoff',
        deliverable: 'Playtest observation rubrics',
      },
      {
        id: 'prototyping',
        name: 'Gameplay prototyping',
        tag: 'ITERATION',
        focus: 'Rapid playable proofs-of-concept before production cost',
        deliverable: 'Playable vertical slices',
      },
    ],
  },
  {
    id: 'game-engines',
    code: 'ENG // 02',
    title: 'GAME ENGINES',
    accent: 'blue',
    description:
      'Real-time production environments used to assemble whiteboxes, trigger logic, lighting moods, and playable builds.',
    items: [
      {
        id: 'unreal',
        name: 'Unreal Engine',
        tag: 'AAA PIPELINE',
        focus: 'Blueprints, Lumen lighting, Sequencer & level streaming',
        deliverable: 'Atmospheric 3D vertical slices',
      },
      {
        id: 'unity',
        name: 'Unity',
        tag: 'VERSATILE',
        focus: 'C# gameplay systems, Cinemachine, URP/HDRP scenes',
        deliverable: 'Rapid prototypes & UI systems',
      },
      {
        id: 'godot',
        name: 'Godot',
        tag: 'LIGHTWEIGHT',
        focus: 'Node architecture, 2D/3D indie loops, fast iteration',
        deliverable: 'Compact experimental games',
      },
    ],
  },
  {
    id: 'creative-tools',
    code: 'ART // 03',
    title: 'CREATIVE TOOLS',
    accent: 'lime',
    description:
      'Visual prototyping, spatial sketching, diegetic HUD wireframing, and look-development tools.',
    items: [
      {
        id: 'blender',
        name: 'Blender',
        tag: '3D ASSETS',
        focus: 'Hard-surface blockouts, modular kits, lighting studies',
        deliverable: 'Greybox kits & concept renders',
      },
      {
        id: 'figma',
        name: 'Figma',
        tag: 'HUD & UX',
        focus: 'Diegetic menus, inventory flows, interactive wireframes',
        deliverable: 'Clickable UI/HUD prototypes',
      },
      {
        id: 'photoshop',
        name: 'Photoshop',
        tag: 'CONCEPT ART',
        focus: 'Mood paint-overs, key art, color script compositing',
        deliverable: 'Visual pitch boards & paintover frames',
      },
      {
        id: 'illustrator',
        name: 'Illustrator',
        tag: 'VECTOR HUD',
        focus: 'Faction insignias, crisp reticle iconography, map legends',
        deliverable: 'Scalable UI vector packs',
      },
    ],
  },
  {
    id: 'technical',
    code: 'DEV // 04',
    title: 'TECHNICAL',
    accent: 'blue',
    description:
      'Hands-on implementation literacy enabling independent prototyping and clear communication with engineering teams.',
    items: [
      {
        id: 'csharp',
        name: 'C#',
        tag: 'GAMEPLAY CODE',
        focus: 'Component scripts, state machines, event buses in Unity',
        deliverable: 'Modular gameplay controllers',
      },
      {
        id: 'cpp',
        name: 'C++',
        tag: 'SYSTEMS',
        focus: 'Core Unreal gameplay classes, performance-aware logic',
        deliverable: 'Custom actor & ability foundations',
      },
      {
        id: 'python',
        name: 'Python',
        tag: 'TOOLING',
        focus: 'Balancing simulations, pipeline scripts, data parsing',
        deliverable: 'Monte Carlo combat & drop sims',
      },
      {
        id: '3d-modelling',
        name: '3D modelling',
        tag: 'GEOMETRY',
        focus: 'Scale-accurate props, architectural modularity, UVs',
        deliverable: 'Engine-ready blockout meshes',
      },
      {
        id: 'ui-prototyping',
        name: 'UI prototyping',
        tag: 'INTERACTION',
        focus: 'Motion choreography, micro-feedback, controller ergonomics',
        deliverable: 'Interactive web & engine HUDs',
      },
    ],
  },
];
