/* Verified catalogue content. Names/descriptions are verbatim from V1 projects-data.js.
   Anything not in the catalogue (role, client, year, credits, captions) is NOT here and is labelled
   "Placeholder: owner to confirm" wherever it appears in the UI. */
import { mediaUrl, thumb, pad } from '../lib/media';

export type Category = 'design' | 'ai' | 'photo' | 'other';
export type MediaFilter = 'any' | 'video' | 'stills';

export interface Project {
  slug: string;
  name: string;
  desc: string;
  catalogueType: 'design' | 'AI' | 'project';
  category: Category;
  /** original thumbnail dimensions (aspect source) */
  thumbW: number;
  thumbH: number;
  hasVideo: boolean;
  built: boolean;
  note?: string;
}

const P = (
  slug: string, name: string, desc: string, catalogueType: Project['catalogueType'],
  thumbW: number, thumbH: number, hasVideo: boolean, built = false, extra: Partial<Project> = {},
): Project => ({
  slug, name, desc, catalogueType, thumbW, thumbH, hasVideo, built,
  category: extra.category ?? (catalogueType === 'design' ? 'design' : catalogueType === 'AI' ? 'ai' : 'other'),
  note: extra.note,
});

export const PROJECTS: readonly Project[] = [
  P('afk-forever', 'AFK FOREVER', 'AFK FOREVER - FINAL AR BOOK', 'design', 1690, 951, true, true),
  P('cupid', 'Cupid', 'Cupid MV Lyrics', 'design', 1920, 1080, true),
  P('tu-tu-final-animation', 'TỪ TỪ FINAL ANIMATION', 'Video animation storytelling through art.', 'design', 1920, 1080, true),
  P('heoro', 'Heoro', 'Video animation storytelling through art.', 'design', 1920, 1080, true, true),
  P('ai-generated-art-1', 'AI Generated Art #1', 'Stunning, creative AI-generated artwork pushing visual boundaries.', 'AI', 1536, 1008, false, true),
  P('neopets-faeries-fragments', 'Neopets Faeries Fragments', 'AI-crafted visuals reimagining Neopets: Faerie Fragments’ magical world.', 'AI', 3840, 2160, true),
  P('call-of-duty', 'Call of Duty', 'AI-enhanced visuals reimagining Call of Duty: Mobile’s intense battles.', 'AI', 2160, 1755, true),
  P('horse-racing-solitaire', 'Horse Racing Solitaire', 'AI-designed visuals for an immersive Horse Racing Solitaire game.', 'AI', 2160, 1529, true),
  P('pmsg', 'PMSG', 'PMSG - Premier design, supervision, and construction for bespoke interiors.', 'project', 1920, 1080, true),
  P('wedding-days', 'Wedding Days', 'Capturing love’s moments with elegant design.', 'project', 2048, 1365, true),
  P('bay-preschool', 'Bay Preschool', 'Presenting my work, skills and personal info.', 'project', 2048, 1152, true, false,
    { note: 'The catalogue description looks like copied placeholder text; shown verbatim, owner to confirm.' }),
  P('shegan', 'SHEGAN', 'Vegan cosmetics designed for healing and natural beauty.', 'project', 1726, 850, true),
  P('photo-project-1', 'Photo Project #1', 'Photography capturing unique, expressive moments.', 'project', 1365, 900, false, false, { category: 'photo' }),
  P('kien-tre', 'Kiến Trẻ', 'Capturing joyful classroom moments for young learners.', 'project', 7952, 4472, false),
];

export const BUILT_SLUGS = PROJECTS.filter((p) => p.built).map((p) => p.slug);
export const bySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const indexOf = (slug: string) => PROJECTS.findIndex((p) => p.slug === slug);
export const SAMPLE_LABEL = 'Sample only, no detail in prototype';

export const CATEGORY_LABEL: Record<Category, string> = { design: 'Design', ai: 'AI', photo: 'Photography', other: 'Other projects' };

export function cardImage(p: Project) {
  return { src: thumb(`card-${p.slug}`), w: 800, h: Math.round((800 * p.thumbH) / p.thumbW) };
}
export function heroImage(p: Project) {
  return { src: thumb(`hero-${p.slug}`), w: 1600, h: Math.round((1600 * p.thumbH) / p.thumbW) };
}

/* ---- Built projects: media ---- */
export interface Still { n: number; thumb: string; view: string; original: string; w: number; h: number; }

export const AFK_FRAMES: readonly Still[] = Array.from({ length: 49 }, (_, i) => ({
  n: i + 1, thumb: thumb(`afk-t-${pad(i + 1)}`), view: thumb(`afk-v-${pad(i + 1)}`), original: mediaUrl(`AFK/${i + 1}.png`), w: 2000, h: 1000,
}));

export const HEORO_FRAMES: readonly Still[] = Array.from({ length: 15 }, (_, i) => ({
  n: i + 1, thumb: thumb(`heoro-t-${pad(i + 1)}`), view: mediaUrl(`Heoro/${i + 1}.jpg`), original: mediaUrl(`Heoro/${i + 1}.jpg`), w: 1920, h: 1080,
}));

const AI_DIMS: ReadonlyArray<[number, number]> = [
  [1223, 1530], [1536, 1926], [1536, 1926], [1536, 1926], [1536, 1926], [1260, 1580],
  [1536, 1926], [1536, 1926], [1536, 1926], [1536, 1926], [1536, 1926],
];
export const AI_PLATES: readonly Still[] = AI_DIMS.map(([w, h], i) => ({
  n: i + 1, thumb: thumb(`ai-t-${pad(i + 1)}`), view: thumb(`ai-v-${pad(i + 1)}`), original: mediaUrl(`AI/1/${i + 1}.png`), w, h,
}));

export const VIDEOS = {
  intro: mediaUrl('Video/map_effect.mp4'),
  'afk-forever': { src: mediaUrl('Video/ARK.mp4'), poster: mediaUrl('Themenail/afk_forever.png') },
  heoro: { src: mediaUrl('Video/heoro.mp4'), poster: mediaUrl('Heoro/1.jpg') },
} as const;

/* ---- Identity ---- */
export const AVATAR = { src: thumb('avatar-960'), w: 960, h: 951, alt: 'Portrait of Ninh Phan Quang Hieu in a denim jacket, with silver-blond hair and round glasses, standing in an autumn garden' };
export const TAGLINE = 'It is truly an honor to collaborate with you';
export const CONTACT = { email: 'quanghieu7535@gmail.com', phone: '0931804640', phoneLabel: '0931 804 640', cv: mediaUrl('Ninh Phan Quang Hieu_CV.pdf') };
export const TOOLS = [
  { id: 'pr', name: 'Premiere Pro', src: mediaUrl('icon/Adobe_Premiere_Pro_CC_icon.svg.png') },
  { id: 'ae', name: 'After Effects', src: mediaUrl('icon/Adobe_After_Effects_CC_icon.svg.png') },
  { id: 'dr', name: 'DaVinci Resolve', src: mediaUrl('icon/DaVinci_Resolve_17_logo.svg.png') },
  { id: 'ps', name: 'Photoshop', src: mediaUrl('icon/Adobe_Photoshop_CC_icon.svg.png') },
  { id: 'lr', name: 'Lightroom', src: mediaUrl('icon/Adobe_Photoshop_Lightroom_CC_logo.svg.png') },
  { id: 'rw', name: 'Runway', src: mediaUrl('icon/runway-icon-logo-png_seeklogo-611693.png') },
] as const;

export interface IdentityPoint { id: 'design' | 'video' | 'ai' | 'photo'; n: string; label: string; text: string; to: string; cta: string; /** dot position on the portrait, 0..1 */ x: number; y: number; }
export const POINTS: readonly IdentityPoint[] = [
  { id: 'design', n: '01', label: 'Design', x: 0.62, y: 0.2,
    text: 'Catalogue entries include AFK FOREVER (final AR book), SHEGAN (vegan cosmetics) and PMSG (interiors).', to: '/work/afk-forever', cta: 'Open AFK FOREVER' },
  { id: 'video', n: '02', label: 'Video Editing', x: 0.74, y: 0.4,
    text: 'Premiere Pro, After Effects and DaVinci Resolve are in the V1 tools row. Video work includes Heoro, Cupid and TỪ TỪ.', to: '/work/heoro', cta: 'Open Heoro' },
  { id: 'ai', n: '03', label: 'AI', x: 0.66, y: 0.6,
    text: 'Runway is in the V1 tools row. AI work: AI Generated Art #1 and Neopets: Faerie Fragments visuals.', to: '/work/ai-generated-art-1', cta: 'Open AI Generated Art #1' },
  { id: 'photo', n: '04', label: 'Photography', x: 0.58, y: 0.82,
    text: 'Photo Project #1: photography capturing unique, expressive moments.', to: '/work', cta: 'Browse the archive' },
];
