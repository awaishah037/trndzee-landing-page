// Relevant realistic photos per article (Pexels, free to use).
const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop`;

export const articleImages: Record<string, string> = {
  "octopus-three-hearts-blue-blood": px(3046629),
  "man-who-planted-a-forest": px(1125776),
  "honey-never-spoils": px(5634210),
  "grace-darling-lighthouse-rescue": px(34285777),
  "pimple-patches-do-they-work": px(3762874),
  "why-movie-trailers-sound-the-same": px(7991126),
  "wombat-cube-poop": px(31249088),
  "hachiko-dog-who-waited": px(7564102),
  "small-kitchen-storage-tricks": px(4112599),
  "earworm-song-stuck-in-head": px(3756959),
  "dry-skin-in-winter": px(7321657),
  "ten-minute-morning-routine": px(36683341),
};

export function articleImage(slug: string): string {
  return articleImages[slug] ?? `/images/${slug}.svg`;
}
