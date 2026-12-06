/**
 * Preview article data for the Trendzee article-site conversion.
 *
 * Articles are stored in the repo for the trial so new stories can be
 * published through GitHub without an admin panel. These launch articles
 * are evergreen, factual dental-care topics and can be replaced or
 * extended as the real content calendar starts.
 */

export type ArticleCategory =
  | "Tooth Care"
  | "Dental Tips"
  | "Smile Care"
  | "Oral Health";

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  author: string;
  publishedAt: string;
  readMinutes: number;
  gradient: string;
  body: string[];
};

export const categories: { name: ArticleCategory; slug: string; blurb: string }[] = [
  {
    name: "Tooth Care",
    slug: "tooth-care",
    blurb: "Everyday habits that keep teeth clean and strong.",
  },
  {
    name: "Dental Tips",
    slug: "dental-tips",
    blurb: "Practical guidance for common dental questions.",
  },
  {
    name: "Smile Care",
    slug: "smile-care",
    blurb: "Keeping your smile bright, safely and realistically.",
  },
  {
    name: "Oral Health",
    slug: "oral-health",
    blurb: "Gums, habits, and the health of your whole mouth.",
  },
];

export function categorySlug(name: ArticleCategory): string {
  return categories.find((c) => c.name === name)?.slug ?? "tooth-care";
}

export function categoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export const articles: Article[] = [
  {
    slug: "how-to-brush-your-teeth-properly",
    title: "How to Brush Your Teeth Properly: The Simple Routine Dentists Recommend",
    excerpt:
      "Two minutes, twice a day, gentle circles. The basics of brushing sound simple, but small technique mistakes can leave plaque behind.",
    category: "Tooth Care",
    author: "Trendzee Team",
    publishedAt: "2026-12-06",
    readMinutes: 3,
    gradient: "from-emerald-500 to-teal-700",
    body: [
      "Most dental guidance agrees on the same foundation: brush twice a day for about two minutes with a fluoride toothpaste. The goal is to remove plaque, the sticky film of bacteria that builds up on teeth and along the gumline, before it hardens into tartar.",
      "Technique matters more than force. Hold the brush at roughly a 45-degree angle to the gumline and use short, gentle circular strokes. Scrubbing hard back and forth can irritate gums and wear enamel over time, especially with a hard-bristled brush. A soft-bristled brush is the usual recommendation for most people.",
      "Work in a pattern so nothing gets missed: outer surfaces, inner surfaces, then chewing surfaces, and finish with a gentle brush of the tongue. The inside of the front teeth is one of the most commonly skipped areas; tilting the brush vertically helps reach it.",
      "Replace your toothbrush or brush head about every three to four months, or sooner if the bristles look frayed. A worn brush cleans less effectively, even if your routine is perfect.",
      "Brushing is only part of the picture. Cleaning between teeth daily and regular dental checkups catch the problems a brush cannot reach.",
    ],
  },
  {
    slug: "why-flossing-matters",
    title: "Why Flossing Matters: Cleaning the Places Your Brush Cannot Reach",
    excerpt:
      "A toothbrush cleans the front, back, and tops of teeth. The tight spaces between them need something else.",
    category: "Oral Health",
    author: "Trendzee Team",
    publishedAt: "2026-12-05",
    readMinutes: 3,
    gradient: "from-sky-500 to-blue-700",
    body: [
      "Even a perfect brushing routine leaves the contact points between teeth mostly untouched. Plaque collects in those narrow spaces, and over time that can contribute to cavities between teeth and inflammation of the gums.",
      "Floss works by sliding between teeth and curving around each tooth in a C shape, gently scraping plaque from the sides and just under the gumline. Snapping floss straight down can cut into the gum, so a slow, controlled motion is better.",
      "If traditional string floss is difficult, alternatives include floss picks, interdental brushes, and water flossers. The best option is the one you will actually use every day, and a dentist or hygienist can suggest what suits your teeth and gums.",
      "A little bleeding when you first start flossing is common if gums are inflamed, and it often improves within a week or two of consistent cleaning. Bleeding that continues, pain, or swelling is a reason to book a dental visit rather than stop cleaning altogether.",
    ],
  },
  {
    slug: "tooth-sensitivity-common-causes",
    title: "Tooth Sensitivity: Common Causes and When to Get It Checked",
    excerpt:
      "A sharp twinge from cold water or sweet food is common. Here is what usually causes it and which signs need a dentist.",
    category: "Dental Tips",
    author: "Trendzee Team",
    publishedAt: "2026-12-04",
    readMinutes: 4,
    gradient: "from-amber-500 to-orange-700",
    body: [
      "Tooth sensitivity usually happens when the protective enamel layer thins or the gum recedes, exposing the softer dentin underneath. Tiny channels in dentin connect to the nerve, so cold, hot, sweet, or acidic foods can trigger a short, sharp pain.",
      "Common contributors include brushing too hard, grinding teeth, frequent acidic drinks, gum recession, worn fillings, and recent dental work. Sensitivity after a filling or cleaning often settles within a few weeks.",
      "Desensitizing toothpaste can help some people when used consistently, and gentler brushing with a soft brush reduces further wear. Limiting very acidic drinks and rinsing with water afterward also helps protect enamel.",
      "Get sensitivity checked promptly if it is severe, lasts long after the trigger is gone, affects one specific tooth, or comes with swelling, a bad taste, or pain when biting. Those signs can point to decay, a crack, or infection that home care cannot fix.",
    ],
  },
  {
    slug: "teeth-whitening-myths",
    title: "Teeth Whitening Myths: What Actually Works and What to Skip",
    excerpt:
      "Lemon juice, charcoal, and miracle strips promise a lot. Here is a realistic look at whitening options and their limits.",
    category: "Smile Care",
    author: "Trendzee Team",
    publishedAt: "2026-12-03",
    readMinutes: 4,
    gradient: "from-fuchsia-500 to-purple-700",
    body: [
      "Teeth naturally vary in shade, and enamel is slightly translucent, so no product can safely make every smile the same bright white. Realistic expectations are the starting point for any whitening decision.",
      "Whitening toothpastes mostly remove surface stains through mild abrasives; they do not change the deeper color of the tooth. Bleaching products with peroxide, used as directed, can lighten teeth more noticeably, but they can also cause temporary sensitivity and gum irritation.",
      "Home remedies involving lemon juice, vinegar, or baking soda scrubs are a poor idea. Acids soften enamel, and aggressive scrubbing can wear it away, which can make teeth look more yellow over time and increase sensitivity. Charcoal products are similarly abrasive and their benefits are not well supported.",
      "Whitening does not work on crowns, veneers, or fillings, so existing dental work may end up a different shade. If you are considering whitening, a dentist can check for decay or gum problems first and explain which option fits your teeth.",
    ],
  },
  {
    slug: "signs-you-should-see-a-dentist",
    title: "7 Signs You Should See a Dentist Soon, Not Someday",
    excerpt:
      "Pain is the obvious signal, but bleeding gums, bad breath that will not clear, and sensitivity that lingers also deserve attention.",
    category: "Dental Tips",
    author: "Trendzee Team",
    publishedAt: "2026-12-02",
    readMinutes: 4,
    gradient: "from-rose-500 to-red-700",
    body: [
      "Tooth pain that keeps you awake, throbs, or gets worse when you bite down should never be waited out. Pain usually means decay, infection, or damage that will not repair itself.",
      "Bleeding gums every time you brush or floss, gums that look swollen or pulled back, and persistent bad breath can be signs of gum disease. Caught early, gum problems are far easier to manage.",
      "Sensitivity that lingers long after hot or cold food, a tooth that feels loose, sores in the mouth that do not heal within about two weeks, and swelling of the gum, cheek, or jaw all warrant a prompt appointment. Facial swelling with fever or difficulty swallowing needs urgent care.",
      "Even without symptoms, regular checkups and cleanings matter because early decay and gum disease often cause no pain at all. How often you need visits depends on your individual risk, which your dentist can advise on.",
    ],
  },
  {
    slug: "foods-that-help-and-hurt-your-teeth",
    title: "Foods That Help Your Teeth, and the Habits That Hurt Them",
    excerpt:
      "It is not only sugar. How often you snack and sip matters as much as what is on the plate.",
    category: "Oral Health",
    author: "Trendzee Team",
    publishedAt: "2026-12-01",
    readMinutes: 3,
    gradient: "from-lime-600 to-green-800",
    body: [
      "Mouth bacteria feed on sugars and produce acid that attacks enamel. That is why frequency matters: sipping a sweet drink slowly over an hour exposes teeth to acid far longer than drinking it with a meal.",
      "Sticky sweets, dried fruit, and starchy snacks that cling to teeth can be as much of a problem as candy. Acidic drinks such as soda, energy drinks, and citrus juices also soften enamel directly, even in sugar-free versions.",
      "On the helpful side, water is the best everyday drink, and rinsing with water after meals helps clear food and acid. Crunchy vegetables, cheese, and plain yogurt are commonly cited as tooth-friendlier choices, and chewing sugar-free gum after eating can stimulate saliva, which naturally helps neutralize acid.",
      "You do not need a perfect diet for healthy teeth. Reducing how often teeth meet sugar and acid, drinking water through the day, and keeping up brushing and flossing covers most of the ground.",
    ],
  },
  {
    slug: "electric-vs-manual-toothbrush",
    title: "Electric vs Manual Toothbrush: Which One Should You Choose?",
    excerpt:
      "Both can clean well. The real difference is technique, consistency, and what helps you brush for the full two minutes.",
    category: "Tooth Care",
    author: "Trendzee Team",
    publishedAt: "2026-11-30",
    readMinutes: 3,
    gradient: "from-indigo-500 to-violet-800",
    body: [
      "A manual toothbrush used with good technique for two minutes, twice a day, cleans teeth effectively. Its weakness is human: most people brush for less time than they think and miss the same spots every day.",
      "Electric brushes do much of the motion for you, and many include timers that help you reach two minutes and pressure sensors that warn when you push too hard. Studies generally find powered brushes remove somewhat more plaque on average, largely because they make consistent technique easier.",
      "Electric brushes cost more upfront and need replacement heads, while manual brushes are cheap and travel-friendly. Either way, soft bristles and fluoride toothpaste matter more than the handle.",
      "If you have braces, limited hand mobility, or a habit of brushing too hard, an electric brush is often worth it. If your manual routine is consistent and your checkups are clean, there is no need to switch.",
    ],
  },
  {
    slug: "keeping-your-smile-bright-between-cleanings",
    title: "Keeping Your Smile Bright Between Dental Cleanings",
    excerpt:
      "Professional cleaning resets the clock. These everyday habits slow down stains and tartar until your next visit.",
    category: "Smile Care",
    author: "Trendzee Team",
    publishedAt: "2026-11-29",
    readMinutes: 3,
    gradient: "from-cyan-500 to-sky-700",
    body: [
      "A professional cleaning removes tartar and surface stains that home care cannot shift. How fast they return depends mostly on daily habits and the foods and drinks you have most often.",
      "Coffee, tea, red wine, and tobacco are well-known stain sources. You do not have to give them up entirely, but rinsing with water afterward and not letting them sit on teeth for hours makes a visible difference over months.",
      "Plaque left undisturbed hardens into tartar, which only professional instruments can remove. Brushing twice daily and cleaning between teeth keeps plaque soft and removable, so each cleaning starts from a better baseline.",
      "Avoid the temptation to scrub harder for a brighter smile. Aggressive brushing wears enamel and gums without removing deep stain. Gentle, consistent care plus regular cleanings is the combination that actually keeps a smile looking its best.",
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function articlesByCategory(name: ArticleCategory): Article[] {
  return articles.filter((a) => a.category === name);
}

export function relatedArticles(article: Article, count = 3): Article[] {
  const same = articles.filter(
    (a) => a.slug !== article.slug && a.category === article.category,
  );
  const rest = articles.filter(
    (a) => a.slug !== article.slug && a.category !== article.category,
  );
  return [...same, ...rest].slice(0, count);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
