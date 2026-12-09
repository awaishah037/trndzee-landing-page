// Dating photos per article (Pexels, free to use).
// Glamorous adult women / romantic couple close-ups, non-nude, no real actresses.
const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop`;

export const articleImages: Record<string, string> = {
  "texting-signs-they-want-you-18": px(5642176),
  "first-date-dinner-mistakes-18": px(6952748),
  "intimacy-communication-couples-18": px(5778568),
  "wedding-night-expectations-18": px(13841019),
  "ex-texts-after-breakup-18": px(4584406),
  "romantic-gestures-that-work-18": px(9451800),
  "attraction-signs-body-language-18": px(7701136),
  "honeymoon-romance-tips-18": px(1024996),
  "second-date-signs-they-want-more-18": px(5086619),
  "good-morning-texts-that-work-18": px(5718017),
};

export function articleImage(slug: string): string {
  return articleImages[slug] ?? `/images/${slug}.svg`;
}
