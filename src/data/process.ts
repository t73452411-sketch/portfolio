export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  inputs: string[];
  outputs: string[];
  keyQuestion: string;
  nodeMetrics: { label: string; value: string }[];
}

export const DESIGN_PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'RESEARCH',
    subtitle: 'Understanding the audience, genre and market.',
    description:
      'Every world begins with clarity. I dissect genre conventions, study player motivations, analyze camera/control expectations, and identify emotional whitespace worth exploring.',
    inputs: ['Genre benchmarks', 'Player fantasy profile', 'Platform constraints'],
    outputs: ['Creative pillars', 'Reference moodboard', 'Opportunity brief'],
    keyQuestion: 'What emotional experience are players craving that current titles miss?',
    nodeMetrics: [
      { label: 'PHASE FOCUS', value: 'Discovery' },
      { label: 'ARTIFACT', value: 'Pillar Doc' },
      { label: 'VALIDATION', value: 'Audience Fit' },
    ],
  },
  {
    step: '02',
    title: 'CONCEPT DEVELOPMENT',
    subtitle: 'Building the core idea, story and gameplay vision.',
    description:
      'Translating raw inspiration into a cohesive high-concept vision. I define the hook, narrative premise, world rules, and the singular promise the game makes in its first 60 seconds.',
    inputs: ['Creative pillars', 'Thematic motifs', 'Visual tone'],
    outputs: ['High-concept pitch', 'Core fantasy statement', 'Tone & audio guide'],
    keyQuestion: 'Can the game’s unique hook be explained in one vivid sentence?',
    nodeMetrics: [
      { label: 'PHASE FOCUS', value: 'Vision Lock' },
      { label: 'ARTIFACT', value: 'Vision Pitch' },
      { label: 'VALIDATION', value: 'Hook Clarity' },
    ],
  },
  {
    step: '03',
    title: 'GAME MECHANICS',
    subtitle: 'Designing systems, rules and player interactions.',
    description:
      'Architecting the verb set—movement, combat, resource tension, and feedback loops. Every mechanic is designed to create meaningful choices under pressure rather than busywork.',
    inputs: ['Core fantasy', 'Input map', 'Risk/reward targets'],
    outputs: ['Core loop diagram', 'System ruleset', 'Economy spreadsheets'],
    keyQuestion: 'Does each player verb interact cleanly with at least two other systems?',
    nodeMetrics: [
      { label: 'PHASE FOCUS', value: 'Systems' },
      { label: 'ARTIFACT', value: 'Loop Spec' },
      { label: 'VALIDATION', value: 'Decision Depth' },
    ],
  },
  {
    step: '04',
    title: 'WORLD BUILDING',
    subtitle: 'Creating environments, characters and narratives.',
    description:
      'Giving systems a soul. I map geography, faction history, architecture language, character silhouettes, and environmental cues so the setting teaches mechanics organically.',
    inputs: ['System ruleset', 'Narrative arc', 'Spatial themes'],
    outputs: ['World bible', 'Level topology', 'Character & HUD briefs'],
    keyQuestion: 'What story does a room tell before a single line of dialogue plays?',
    nodeMetrics: [
      { label: 'PHASE FOCUS', value: 'Immersion' },
      { label: 'ARTIFACT', value: 'World Bible' },
      { label: 'VALIDATION', value: 'Cohesion' },
    ],
  },
  {
    step: '05',
    title: 'PROTOTYPING',
    subtitle: 'Testing gameplay concepts and mechanics.',
    description:
      'Moving into engine whiteboxes immediately. Using primitive geometry, debug HUDs, and placeholder audio, I prove whether the core loop feels crisp before investing in high-cost art.',
    inputs: ['Loop spec', 'Level topology', 'Engine sandbox'],
    outputs: ['Greybox build', 'Control tuning', 'First-playable slice'],
    keyQuestion: 'Is the game already compelling when every texture is flat grey?',
    nodeMetrics: [
      { label: 'PHASE FOCUS', value: 'Playability' },
      { label: 'ARTIFACT', value: 'Greybox Build' },
      { label: 'VALIDATION', value: 'Feel & Flow' },
    ],
  },
  {
    step: '06',
    title: 'ITERATION',
    subtitle: 'Refining the experience through feedback.',
    description:
      'Observing real players without coaching them. Where they hesitate, misread sightlines, or exploit systems reveals exactly how to sharpen pacing, clarity, and difficulty curves.',
    inputs: ['Playtest footage', 'Friction telemetry', 'Player feedback'],
    outputs: ['Tuning patches', 'Sightline fixes', 'Balanced pacing'],
    keyQuestion: 'Where did player curiosity stall, and how can the world guide them naturally?',
    nodeMetrics: [
      { label: 'PHASE FOCUS', value: 'Refinement' },
      { label: 'ARTIFACT', value: 'Patch Log' },
      { label: 'VALIDATION', value: 'Playtest Data' },
    ],
  },
  {
    step: '07',
    title: 'FINAL DELIVERY',
    subtitle: 'Preparing the polished experience.',
    description:
      'Integrating final atmosphere—lighting passes, responsive audio cues, diegetic HUD polish, accessibility presets, and crisp performance profiling for a cohesive launch experience.',
    inputs: ['Locked systems', 'Art & audio pass', 'QA checklist'],
    outputs: ['Polished build', 'Accessibility options', 'Post-mortem doc'],
    keyQuestion: 'Does every frame, sound, and interaction feel intentional and complete?',
    nodeMetrics: [
      { label: 'PHASE FOCUS', value: 'Polish' },
      { label: 'ARTIFACT', value: 'Release Build' },
      { label: 'VALIDATION', value: 'Zero Friction' },
    ],
  },
];
