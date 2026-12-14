export interface BehindTheScenesItem {
  id: string;
  title: string;
  artifactType:
    | 'Early Sketch'
    | 'Wireframe'
    | 'Game Map'
    | 'Character Concept'
    | 'Environment Experiment'
    | 'Level Layout'
    | 'Prototype Screenshot';
  projectTitle: string;
  projectSlug: string;
  imageUrl: string;
  description: string;
  aspectClass: string;
  year: string;
}

/**
 * CENTRALIZED BEHIND THE SCENES GALLERY DATA
 * Replaceable demo artifacts showcasing pre-production craft.
 */
export const BEHIND_THE_SCENES_ITEMS: BehindTheScenesItem[] = [
  {
    id: 'bts-1',
    title: 'Sector 04 Tactical Level Topology',
    artifactType: 'Game Map',
    projectTitle: 'Aethelgard Horizon',
    projectSlug: 'aethelgard-horizon',
    imageUrl: '/images/bts-level-map.svg',
    description:
      'Top-down greybox blockout mapping sightline vectors, vertical anchor pylons, and flanking routes before 3D terrain sculpting.',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
  },
  {
    id: 'bts-2',
    title: 'Ash-Bearer Armor Silhouette Turnaround',
    artifactType: 'Character Concept',
    projectTitle: 'Valkyrie of Ashes',
    projectSlug: 'valkyrie-of-ashes',
    imageUrl: '/images/bts-character-sheet.svg',
    description:
      'Orthographic silhouette exploration ensuring protagonist cloak and segmented blade remain readable in low-key ash fog.',
    aspectClass: 'aspect-[4/3]',
    year: '2025',
  },
  {
    id: 'bts-3',
    title: 'Volumetric Corridor Lighting Pass',
    artifactType: 'Environment Experiment',
    projectTitle: 'Echoes of the Hollow',
    projectSlug: 'echoes-of-the-hollow',
    imageUrl: '/images/bts-environment-study.svg',
    description:
      'Greybox-to-mood lighting study balancing near-pitch shadows with cold electric-blue guide shafts to preserve navigation clarity.',
    aspectClass: 'aspect-[16/10]',
    year: '2025',
  },
  {
    id: 'bts-4',
    title: 'Megalith Vista Composition Study',
    artifactType: 'Early Sketch',
    projectTitle: 'Aethelgard Horizon',
    projectSlug: 'aethelgard-horizon',
    imageUrl: '/images/project-aethelgard.jpg',
    description:
      'Initial scale keyframe testing the 1:20 human-to-monolith proportion ratio and horizon beacon placement.',
    aspectClass: 'aspect-[16/9]',
    year: '2026',
  },
  {
    id: 'bts-5',
    title: 'Orbital Grid Elevation Wireframe',
    artifactType: 'Wireframe',
    projectTitle: 'Chronos Protocol',
    projectSlug: 'chronos-protocol',
    imageUrl: '/images/project-chronos-protocol.svg',
    description:
      'Isometric tactical UI overlay prototype testing trajectory clarity and colorblind-safe elevation markers.',
    aspectClass: 'aspect-[16/9]',
    year: '2026',
  },
  {
    id: 'bts-6',
    title: 'Non-Euclidean Filament Prototype',
    artifactType: 'Prototype Screenshot',
    projectTitle: 'Neural Bloom',
    projectSlug: 'neural-bloom',
    imageUrl: '/images/project-neural-bloom.jpg',
    description:
      'Real-time WebGL experiment evaluating magnetic reticle snapping for perspective-locked spatial bridges.',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
  },
  {
    id: 'bts-7',
    title: 'Dune Basin Thermal Route Layout',
    artifactType: 'Level Layout',
    projectTitle: 'Solaris Drift',
    projectSlug: 'solaris-drift',
    imageUrl: '/images/project-solaris-drift.jpg',
    description:
      'Landmark spacing pass calibrating wind-glider momentum arcs between distant desert stone arches.',
    aspectClass: 'aspect-[16/10]',
    year: '2024',
  },
];
