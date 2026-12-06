// Dramatic/shocking close-up photos per article, topic-matched (Pexels, free to use).
// Dating 18+: glamorous adult women / romantic couple close-ups, non-nude, no real actresses.
const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop`;

export const articleImages: Record<string, string> = {
  "ear-wax-blocked-ear-warning-signs": px(5206945),
  "octopus-three-hearts-blue-blood": px(31329010),
  "man-who-planted-a-forest": px(1125776),
  "honey-never-spoils": px(5634210),
  "grace-darling-lighthouse-rescue": px(34285777),
  "pimple-patches-do-they-work": px(3762874),
  "why-movie-trailers-sound-the-same": px(7991126),
  "wombat-cube-poop": px(20119910),
  "hachiko-dog-who-waited": px(7564102),
  "small-kitchen-storage-tricks": px(4112599),
  "earworm-song-stuck-in-head": px(3756959),
  "dry-skin-in-winter": px(7321657),
  "ten-minute-morning-routine": px(34012814),
  "texting-signs-they-want-you-18": px(5642176),
  "first-date-dinner-mistakes-18": px(6952748),
  "intimacy-communication-couples-18": px(5778568),
  "wedding-night-expectations-18": px(13841019),
  "ex-texts-after-breakup-18": px(4584406),
  "romantic-gestures-that-work-18": px(9451800),
  "attraction-signs-body-language-18": px(7701136),
  "honeymoon-romance-tips-18": px(1024996),
};

export function articleImage(slug: string): string {
  return articleImages[slug] ?? `/images/${slug}.svg`;
}
