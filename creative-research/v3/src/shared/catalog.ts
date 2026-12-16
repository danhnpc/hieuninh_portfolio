export interface Artwork {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface Film {
  src: string;
  width: number;
  height: number;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  sourceCategory: 'design' | 'AI';
  format: string;
  lead: 'motion' | 'image' | 'mixed';
  cover: Artwork;
  film?: Film;
  artwork: Artwork[];
  note: string;
}

export const portrait = {
  src: 'media/identity/portrait.jpg', width: 960, height: 951,
  alt: 'Ninh Phan Quang Hiếu standing among trees in a denim jacket',
};

export const opening = {
  src: 'media/identity/map_effect.mp4',
  poster: 'media/identity/intro-poster.webp',
  width: 3840, height: 2160,
  description: 'A map zooms in on Vietnam as Ninh Phan Quang Hiếu introduces himself as a video editor and motion designer. The original film includes on-screen subtitles.',
};

export const projects: [Project, Project, Project] = [
  {
    slug: 'cupid',
    title: 'Cupid',
    description: 'Cupid MV Lyrics',
    sourceCategory: 'design',
    format: 'Lyric Video',
    lead: 'motion',
    cover: {
      src: 'media/cupid/poster.jpg', width: 1920, height: 1080,
      alt: 'Illustrated boat, blue water, and hand-lettered lyrics inside a painted wooden scene',
      caption: 'Film poster',
    },
    film: {
      src: 'media/cupid/film.mp4', width: 1920, height: 1080,
      description: 'The illustrated music video moves through colorful scenes, including a walking character among trees. The lyrics are rendered on screen as part of the animation.',
    },
    artwork: [
      { src: 'media/cupid/moodboard.jpg', width: 1920, height: 1080, alt: 'Cupid moodboard with pink and red illustration, type, and character references', caption: 'Moodboard' },
      { src: 'media/cupid/storyboard.jpg', width: 1920, height: 1080, alt: 'Eight grayscale storyboard frames arranged on a coral slide', caption: 'Storyboard' },
      { src: 'media/cupid/final-frames.jpg', width: 1920, height: 1080, alt: 'Two color frames showing lyric treatments in the final video', caption: 'Final Frames' },
    ],
    note: 'The original boards trace the video from color and illustration references to storyboards and final frames. In the film, lyrics share the scene with characters and illustrated landscapes.',
  },
  {
    slug: 'neopets-faeries-fragments',
    title: 'Neopets Faeries Fragments',
    description: 'AI-crafted visuals reimagining Neopets: Faerie Fragments’ magical world.',
    sourceCategory: 'AI',
    format: 'AI Artwork',
    lead: 'image',
    cover: {
      src: 'media/neopets/faeries.jpg', width: 2160, height: 3840,
      alt: 'Tall game artwork with yellow and violet characters, the Faerie Fragments logo, and a Play Now banner',
      caption: 'Character Artwork',
    },
    artwork: [
      { src: 'media/neopets/fragments.jpg', width: 2160, height: 3840, alt: 'Tall purple game artwork with colorful puzzle pieces around the Faerie Fragments logo and Play Now banner', caption: 'Puzzle Artwork' },
    ],
    note: 'Two vertical artworks place the same game title in different scenes. One centers the characters. The other frames the title with colorful puzzle pieces.',
  },
  {
    slug: 'afk-forever',
    title: 'AFK FOREVER',
    description: 'AFK FOREVER - FINAL AR BOOK',
    sourceCategory: 'design',
    format: 'AR Book & Film',
    lead: 'mixed',
    cover: {
      src: 'media/afk/poster.png', width: 1690, height: 951,
      alt: 'AFK FOREVER title over a hand-drawn character and an open sketchbook',
      caption: 'Portfolio Cover',
    },
    film: {
      src: 'media/afk/film.mp4', width: 1920, height: 948,
      description: 'The AR book film includes purple-haired characters and rendered environments, including a city with brightly lit windows and suspended objects.',
    },
    artwork: [
      { src: 'media/afk/character.png', width: 2000, height: 1000, alt: 'Character design sheet with front, side, and back poses and facial expressions', caption: 'Character Turnaround' },
      { src: 'media/afk/spread.png', width: 2000, height: 1000, alt: 'Final illustrated book spread with a pink phone on the left and a group of characters on the right', caption: 'Final Book Spread' },
      { src: 'media/afk/ar-chapter.png', width: 2000, height: 1000, alt: 'AR scene chapter title on a blue sky background from the original presentation', caption: 'AR Scene Chapter' },
    ],
    note: 'The case study follows three artifacts from the original AR book presentation: a character turnaround, a finished two-page spread, and the AR scene chapter. The film accompanies the original portfolio entry.',
  },
];

export const identityPoints = [
  { id: 'design', label: 'Design', description: 'Character studies and illustrated layouts come together in the AFK FOREVER augmented-reality book.', project: projects[2] },
  { id: 'video-editing', label: 'Video Editing', description: 'In Cupid, animated lyrics move through illustrated scenes alongside the song.', project: projects[0] },
  { id: 'ai', label: 'AI', description: 'Two tall artworks reimagine the world of Neopets: Faerie Fragments with AI-crafted visuals.', project: projects[1] },
] as const;
