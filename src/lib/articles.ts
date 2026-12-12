/**
 * StoryBuzz dating stories content.
 *
 * Original non-explicit dating and romance articles for adults.
 * Headlines match the content; no fake claims.
 *
 * Body entries starting with "## " render as section headings.
 */

export type ArticleCategory = "Dating 18+" | "Viral";

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  author: string;
  publishedAt: string;
  readMinutes: number;
  gradient: string;
  emoji: string;
  health?: boolean;
  adult?: boolean;
  body: string[];
};

export const categories: { name: ArticleCategory; slug: string; blurb: string }[] = [
  {
    name: "Dating 18+",
    slug: "dating",
    blurb: "18+ adult dating, romance, intimacy and relationship stories for grown-ups only.",
  },
  {
    name: "Viral",
    slug: "viral",
    blurb: "Viral runway and confidence moments people are talking about.",
  },
];

export function categorySlug(name: ArticleCategory): string {
  return categories.find((c) => c.name === name)?.slug ?? "dating";
}

export function categoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export const articles: Article[] = [
  {
    slug: "texting-signs-they-want-you-18",
    title: "18+ | She Keeps Texting You THIS at Midnight — What It Really Means",
    excerpt: "Late-night texts are rarely innocent. The timing, the emojis, and one message adults send when they want more than conversation.",
    category: "Dating 18+",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "🔥",
    adult: true,
    body: [
      "Adults rarely text at midnight by accident. If someone who normally replies in the daytime suddenly becomes chatty after 11 p.m., the conversation has usually changed from friendly to personal. The hour matters because people say at night what they are too shy to say at noon.",
      "## The midnight check-in",
      "A simple 'are you awake?' is the oldest adult signal in texting. It is not about information. It is an invitation to keep talking when the guard is down. If it happens once, it may be loneliness. If it happens every weekend, it is interest.",
      "## Messages get personal",
      "Watch the shift: questions move from work and weather to 'what are you wearing to the party', 'do you miss me', or memories of the last time you met. Adults test attraction with small personal steps, then watch how you respond before going further.",
      "## The reply speed tells the truth",
      "Fast replies, long messages, and questions back to you mean you are a priority, not a backup plan. One-word replies after hours usually mean the opposite. Do not chase a cold chat; interest that is real does not need begging.",
      "## Answer like an adult",
      "If you want more, say so clearly and respectfully. If you do not, be honest early. The sexiest reply is not a game — it is a confident adult who knows what they want and respects a no.",
    ],
  },
  {
    slug: "first-date-dinner-mistakes-18",
    title: "18+ | 7 First-Date Dinner Mistakes That Kill Attraction Before Dessert",
    excerpt: "You can be good-looking, funny, and still lose her at the table. These adult dating mistakes end the night early.",
    category: "Dating 18+",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "🍷",
    adult: true,
    body: [
      "A first date is not an interview and it is not a performance. Adults decide attraction at the table from small signals: how you treat the waiter, whether you listen, and whether the evening feels easy or heavy.",
      "## Talking only about yourself",
      "Stories are good. A monologue is not. Ask questions, react to answers, and let silence breathe for a second. People fall for how they feel around you, not for your resume.",
      "## The phone on the table",
      "Every glance at your phone tells your date they are competing with a screen. Put it away. Full attention is rare now, and rare is attractive.",
      "## Drinking past the point",
      "One or two drinks can relax a date. More than that turns charm into sloppiness and kills any chance of a second meeting. Adults who control themselves look safe, confident, and desirable.",
      "## Ending without a plan",
      "If the night went well, do not leave it vague. Say you enjoyed it and suggest a specific next plan. Clear intent is romantic; 'we should hang out sometime' is where attraction goes to die.",
    ],
  },
  {
    slug: "intimacy-communication-couples-18",
    title: "18+ | Couples Who Talk About Intimacy Honestly Have Better Nights — Here's How",
    excerpt: "The bedroom problem is usually a communication problem. What adult couples say to each other before lights out.",
    category: "Dating 18+",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 5,
    gradient: "from-rose-600 to-red-900",
    emoji: "❤️",
    adult: true,
    health: true,
    body: [
      "Most intimacy problems between adults are not about attraction. They are about silence. One partner wants more closeness, the other feels pressure, and both guess instead of talking. Guessing is where resentment grows.",
      "## Talk outside the bedroom",
      "The worst time to discuss intimacy is in the middle of it. Choose a calm moment, use 'I feel' instead of 'you never', and keep it short. A ten-minute honest talk beats months of hints.",
      "## Desire is not always equal",
      "Partners rarely want closeness at exactly the same level every week. Stress, sleep, health, and age all play a part. A mismatch is normal; treating it as rejection is what damages the relationship.",
      "## Consent and comfort come first",
      "Real intimacy needs enthusiastic agreement from both adults, every time. Checking in — 'is this good?', 'want to continue?' — is not awkward. For most couples it increases trust and pleasure.",
      "## When to get help",
      "Pain, sudden changes in desire, or ongoing distress are worth discussing with a doctor or a qualified couples therapist. Sexual health is health, and adults deserve proper care without shame.",
    ],
  },
  {
    slug: "wedding-night-expectations-18",
    title: "18+ | The Wedding Night Nobody Talks About: What Newlyweds Actually Expect",
    excerpt: "Movies lie about the first night of marriage. Real couples are tired, nervous, and happier than the script.",
    category: "Dating 18+",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "💍",
    adult: true,
    body: [
      "After twelve hours of photos, guests, dancing, and smiling until your face hurts, the famous wedding night often looks nothing like the movies. Many newlyweds order food, laugh about the day, and fall asleep. That is normal, not failure.",
      "## Pressure ruins romance",
      "Couples who treat the first night as a performance usually enjoy it less. The wedding is one day; the marriage is the long part. Closeness that starts with rest and honesty lasts longer than a forced script.",
      "## Talk before the big day",
      "Adults who discuss expectations, comfort, and boundaries before the wedding report far less anxiety. A short honest conversation prevents a night of guessing what the other person wants.",
      "## The morning after matters more",
      "Breakfast together, no phones, talking about favourite moments — couples remember that warmth for years. Intimacy is built in these small unhurried moments as much as anywhere else.",
      "## Start married life as a team",
      "Whatever the first night looks like, kindness sets the tone. Couples who laugh together on day one usually handle harder days better too.",
    ],
  },
  {
    slug: "ex-texts-after-breakup-18",
    title: "18+ | Your Ex Texted 'I Miss You' at 1 A.M. — Reply or Run?",
    excerpt: "That late-night message feels like love. Adults who have been through it know it is usually something else.",
    category: "Dating 18+",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "💔",
    adult: true,
    body: [
      "It always arrives when you are finally healing: 'I miss you.' Sent after midnight, it can undo weeks of progress in one buzz of the phone. Before you reply, ask what changed — because usually, nothing has.",
      "## Loneliness is not love",
      "Many exes text when they are lonely, bored, or between new options. Missing your company at 1 a.m. is not the same as wanting to rebuild a relationship at 1 p.m. with effort and honesty.",
      "## The 24-hour rule",
      "Wait a full day before answering. If the message still deserves a reply in daylight, keep it short and calm. Urgency is the trap; patience is the test.",
      "## Watch actions, not words",
      "An adult who truly wants you back shows up consistently, apologises specifically, and changes behaviour. Sweet words with no change are just a rerun of the breakup.",
      "## Protect your peace",
      "Blocking is not immature when contact keeps reopening the wound. Your future partner deserves the healed version of you, not the one still answering midnight texts.",
    ],
  },
  {
    slug: "romantic-gestures-that-work-18",
    title: "18+ | Flowers Behind His Back: Small Romantic Gestures Adults Still Fall For",
    excerpt: "Grand gestures get likes. Small, consistent romance gets relationships. What actually melts adult hearts.",
    category: "Dating 18+",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "🌹",
    adult: true,
    body: [
      "Romance did not die; it got quieter. Adults are less impressed by one huge surprise and more moved by small gestures repeated without being asked. Consistency is the new grand gesture.",
      "## Remember the small things",
      "Her coffee order, his stressful meeting, the song from your first drive together. Remembering details says 'you matter to me' louder than any expensive gift.",
      "## Touch that asks for nothing",
      "A hand on the back while passing in the kitchen, holding hands on a walk, a hug that lasts a few seconds longer. Affection without agenda builds safety, and safety builds desire.",
      "## Surprise, but personal",
      "Flowers behind the back work because they are unexpected, not because they are costly. A favourite snack, a handwritten note, or her song playing when she walks in does the same job.",
      "## Romance is maintenance",
      "Couples who stay close treat romance like fitness: small efforts, often. Ten minutes of real attention daily beats one dramatic weekend a year.",
    ],
  },
  {
    slug: "attraction-signs-body-language-18",
    title: "18+ | 9 Body-Language Signs Someone Is Attracted to You (Adults Only)",
    excerpt: "Words can lie. Bodies rarely do. The signals adults send when attraction is real — and the one that means no.",
    category: "Dating 18+",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "😍",
    adult: true,
    body: [
      "Attraction leaks out through the body before it reaches words. Adults flirt with eye contact, distance, and laughter long before anyone says 'I like you'. Learning the signals saves you from guessing — and from misreading politeness as interest.",
      "## Eye contact that returns",
      "One glance means nothing. Repeated glances, held a beat longer than normal, with a smile when caught — that is interest checking if you noticed.",
      "## Leaning in and mirroring",
      "People unconsciously copy the posture of someone they like and close the distance between chairs. If they keep finding reasons to be near you, the body has already decided.",
      "## Laughing at your worst jokes",
      "Attraction makes people generous audiences. If your average joke gets a real laugh and they touch your arm while laughing, the signal is strong.",
      "## The signal that overrides everything",
      "Closed posture, short answers, stepping back, or avoiding eye contact means stop, whatever you hoped. Respecting a clear no is what separates confident adults from creeps.",
    ],
  },
  {
    slug: "honeymoon-romance-tips-18",
    title: "18+ | Honeymoon Nights: How Couples Keep Romance Alive After the Wedding",
    excerpt: "The beach, the sunset, and the part couples plan wrong. Adult advice for a honeymoon you will actually remember.",
    category: "Dating 18+",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "🏖️",
    adult: true,
    body: [
      "A honeymoon is the first holiday of married life, and couples often plan it like a checklist: five cities, ten tours, zero rest. The couples who remember it best usually did less and enjoyed each other more.",
      "## Rest first, romance follows",
      "Wedding exhaustion is real. Sleep in, eat slowly, and let the first two days be lazy. Desire returns much faster in a rested body than in an over-scheduled one.",
      "## Phones down, eyes up",
      "Sunset walks work when both people are present. Agree on phone-free dinners and mornings. The photos can wait; the feeling of being chosen cannot.",
      "## Talk about what you want",
      "Adults enjoy intimacy more when they say what they like instead of hoping a partner guesses. A honeymoon is a safe place to start that honest, kind conversation for married life.",
      "## Bring one ritual home",
      "Pick one small thing — morning coffee together, an evening walk — and keep it after the trip. Romance survives on rituals, not on destinations.",
    ],
  },
  {
    slug: "second-date-signs-they-want-more-18",
    title: "18+ | The Second Date Test: 5 Signs They Want More Than Coffee",
    excerpt: "Anyone can be charming once. The second date is where adults show whether they actually want you.",
    category: "Dating 18+",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-09",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "\u2764\uFE0F",
    adult: true,
    body: [
      "The first date is a performance. Both people dress well, laugh at the right moments, and hide the messy parts. The second date is different: it is the first real choice. Nobody goes on a second date by accident.",
      "## They make a real plan",
      "Adults who want more do not say 'we should hang out sometime.' They name a place, a day, and a time. Specific plans are the clearest sign of genuine interest there is.",
      "## They remember small details",
      "If they bring up something tiny you mentioned last time — your sister's name, the trip you want to take, how you take your coffee — they were listening because you matter to them, not because they were being polite.",
      "## The conversation gets personal",
      "Small talk stays on the surface. When someone starts sharing real opinions, past lessons, and what they actually want from life, they are testing whether you could fit into that life.",
      "## They make time, not excuses",
      "Busy adults still find an hour for someone they want. Repeated cancellations with no new plan are an answer too — believe it the first time.",
      "## Trust the pattern, not the spark",
      "Butterflies are chemistry; consistency is character. A second date full of effort, honesty, and follow-through is worth more than any grand romantic speech.",
    ],
  },
  {
    slug: "good-morning-texts-that-work-18",
    title: "18+ | Good Morning Texts That Actually Make Adults Smile",
    excerpt: "One short message before 9 a.m. can do what flowers cannot. Here is what to send — and what never to send.",
    category: "Dating 18+",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-09",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "\uD83D\uDC8C",
    adult: true,
    body: [
      "The first message of the day lands differently. Before work, before stress, before anyone else — a good morning text quietly says: you were my first thought. Adults remember who makes them feel chosen.",
      "## Make it personal, not copied",
      "A forwarded quote feels like spam. One real line about them — their big meeting today, the joke from last night, the dream you had — beats a paragraph of borrowed poetry.",
      "## Keep it warm, not heavy",
      "Morning is not the time for relationship talks or complaints. Light, kind, and confident wins: wish them a good day, add one playful line, and let them reply when they can.",
      "## Consistency beats intensity",
      "Ten messages one morning and silence for a week feels unstable. One steady, thoughtful message most mornings builds the feeling adults actually fall for: safety.",
      "## Know when to stop",
      "If replies stay cold or stop completely, respect it. Chasing with more texts never creates attraction — dignity does. The right person will light up at your name on their screen.",
    ],
  },
  {
    slug: "elderly-woman-runway-swimwear-confidence",
    title: "Elderly Woman Walks the Runway in Swimwear — and Her Confidence Stuns the Audience",
    excerpt: "She held her young escort's hand, smiled at the crowd, and walked the runway like she owned it. The audience could not look away.",
    category: "Viral",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-12",
    readMinutes: 3,
    gradient: "from-rose-600 to-red-900",
    emoji: "👑",
    adult: true,
    body: [
      "A short clip from a fashion runway is going viral for one reason: confidence. An elderly woman with white hair, wearing a bright floral swimsuit, walks the red runway holding hands with a young man in a dark suit. She smiles at the crowd, holds her head high, and walks at her own pace while the audience watches and films.",
      "## What the clip actually shows",
      "The video shows exactly that moment and nothing more: the woman walking, smiling, and holding her escort's hand as cameras and phones follow her down the runway. The clip gives no verified information about who she is, her exact age, her health, or her personal life — and this article makes no claim about any of that.",
      "## Why the audience reacted",
      "Runways are usually a young person's stage, and the audience clearly did not expect to see her there. What stunned them was not an outfit or a stunt — it was how comfortable she looked. She did not rush, did not hide, and did not look away from the crowd.",
      "## The escort beside her",
      "The young man in the suit walks beside her for the whole walk, holding her hand and smiling. He is there as her escort for the runway moment, steadying the walk and sharing the spotlight rather than taking it.",
      "## Confidence has no age limit",
      "That is why the clip keeps being shared. People are used to confidence being sold as something young and polished. Here it looks completely different: an older woman enjoying her moment in front of a full room, unbothered by what anyone expected her to wear or do.",
      "## What we are not claiming",
      "The clip's on-screen text hints at a secret, but the video itself offers no verified facts behind that hint. There is no confirmed story beyond the runway walk itself, so this article sticks to what can actually be seen: a confident walk, a smiling audience, and a moment people cannot stop talking about.",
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
