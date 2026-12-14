/**
 * StoryBuzz relationship stories content.
 *
 * Original dating, romance and relationship stories.
 * Headlines match the content; no fake claims.
 *
 * Body entries starting with "## " render as section headings.
 */

export type ArticleCategory = "Relationships" | "Viral";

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
  ogImage?: string;
  health?: boolean;
  body: string[];
};

export const categories: { name: ArticleCategory; slug: string; blurb: string }[] = [
  {
    name: "Relationships",
    slug: "dating",
    blurb: "Dating, romance and relationship stories about love, connection and everyday couples.",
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
    title: "She Keeps Texting You THIS at Midnight — What It Really Means",
    excerpt: "Late-night texts are rarely innocent. The timing, the emojis, and one message people send when they want more than conversation.",
    category: "Relationships",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "🔥",
    body: [
      "People rarely text at midnight by accident. If someone who normally replies in the daytime suddenly becomes chatty after 11 p.m., the conversation has usually changed from friendly to personal. The hour matters because people say at night what they are too shy to say at noon.",
      "## The midnight check-in",
      "A simple 'are you awake?' is the oldest signal in late-night texting. It is not about information. It is an invitation to keep talking when the guard is down. If it happens once, it may be loneliness. If it happens every weekend, it is interest.",
      "## Messages get personal",
      "Watch the shift: questions move from work and weather to 'what are you wearing to the party', 'do you miss me', or memories of the last time you met. People test attraction with small personal steps, then watch how you respond before going further.",
      "## The reply speed tells the truth",
      "Fast replies, long messages, and questions back to you mean you are a priority, not a backup plan. One-word replies after hours usually mean the opposite. Do not chase a cold chat; interest that is real does not need begging.",
      "## Answer clearly",
      "If you want more, say so clearly and respectfully. If you do not, be honest early. The best reply is not a game — it is a confident person who knows what they want and respects a no.",
    ],
  },
  {
    slug: "first-date-dinner-mistakes-18",
    title: "7 First-Date Dinner Mistakes That Kill Attraction Before Dessert",
    excerpt: "You can be good-looking, funny, and still lose her at the table. These dating mistakes end the night early.",
    category: "Relationships",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "🍷",
    body: [
      "A first date is not an interview and it is not a performance. People decide attraction at the table from small signals: how you treat the waiter, whether you listen, and whether the evening feels easy or heavy.",
      "## Talking only about yourself",
      "Stories are good. A monologue is not. Ask questions, react to answers, and let silence breathe for a second. People fall for how they feel around you, not for your resume.",
      "## The phone on the table",
      "Every glance at your phone tells your date they are competing with a screen. Put it away. Full attention is rare now, and rare is attractive.",
      "## Drinking past the point",
      "One or two drinks can relax a date. More than that turns charm into sloppiness and kills any chance of a second meeting. People who control themselves look safe, confident, and desirable.",
      "## Ending without a plan",
      "If the night went well, do not leave it vague. Say you enjoyed it and suggest a specific next plan. Clear intent is romantic; 'we should hang out sometime' is where attraction goes to die.",
    ],
  },
  {
    slug: "intimacy-communication-couples-18",
    title: "Couples Who Talk About Closeness Honestly Have Stronger Relationships — Here's How",
    excerpt: "The closeness problem is usually a communication problem. What couples say to each other when things feel distant.",
    category: "Relationships",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 5,
    gradient: "from-rose-600 to-red-900",
    emoji: "❤️",
    health: true,
    body: [
      "Most closeness problems between couples are not about attraction. They are about silence. One partner wants more closeness, the other feels pressure, and both guess instead of talking. Guessing is where resentment grows.",
      "## Talk outside the bedroom",
      "The worst time to discuss closeness is in the middle of a tense moment. Choose a calm moment, use 'I feel' instead of 'you never', and keep it short. A ten-minute honest talk beats months of hints.",
      "## Desire is not always equal",
      "Partners rarely want closeness at exactly the same level every week. Stress, sleep, health, and age all play a part. A mismatch is normal; treating it as rejection is what damages the relationship.",
      "## Consent and comfort come first",
      "Real closeness needs enthusiastic agreement from both people, every time. Checking in — 'is this good?', 'want to continue?' — is not awkward. For most couples it increases trust and comfort.",
      "## When to get help",
      "Pain, sudden changes in closeness, or ongoing distress are worth discussing with a doctor or a qualified couples therapist. Everyone deserves proper care without shame.",
    ],
  },
  {
    slug: "wedding-night-expectations-18",
    title: "The Wedding Night Nobody Talks About: What Newlyweds Actually Expect",
    excerpt: "Movies lie about the first night of marriage. Real couples are tired, nervous, and happier than the script.",
    category: "Relationships",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "💍",
    body: [
      "After twelve hours of photos, guests, dancing, and smiling until your face hurts, the famous wedding night often looks nothing like the movies. Many newlyweds order food, laugh about the day, and fall asleep. That is normal, not failure.",
      "## Pressure ruins romance",
      "Couples who treat the first night as a performance usually enjoy it less. The wedding is one day; the marriage is the long part. Closeness that starts with rest and honesty lasts longer than a forced script.",
      "## Talk before the big day",
      "Couples who discuss expectations, comfort, and boundaries before the wedding report far less anxiety. A short honest conversation prevents a night of guessing what the other person wants.",
      "## The morning after matters more",
      "Breakfast together, no phones, talking about favourite moments — couples remember that warmth for years. Intimacy is built in these small unhurried moments as much as anywhere else.",
      "## Start married life as a team",
      "Whatever the first night looks like, kindness sets the tone. Couples who laugh together on day one usually handle harder days better too.",
    ],
  },
  {
    slug: "ex-texts-after-breakup-18",
    title: "Your Ex Texted 'I Miss You' at 1 A.M. — Reply or Run?",
    excerpt: "That late-night message feels like love. People who have been through it know it is usually something else.",
    category: "Relationships",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "💔",
    body: [
      "It always arrives when you are finally healing: 'I miss you.' Sent after midnight, it can undo weeks of progress in one buzz of the phone. Before you reply, ask what changed — because usually, nothing has.",
      "## Loneliness is not love",
      "Many exes text when they are lonely, bored, or between new options. Missing your company at 1 a.m. is not the same as wanting to rebuild a relationship at 1 p.m. with effort and honesty.",
      "## The 24-hour rule",
      "Wait a full day before answering. If the message still deserves a reply in daylight, keep it short and calm. Urgency is the trap; patience is the test.",
      "## Watch actions, not words",
      "Someone who truly wants you back shows up consistently, apologises specifically, and changes behaviour. Sweet words with no change are just a rerun of the breakup.",
      "## Protect your peace",
      "Blocking is not immature when contact keeps reopening the wound. Your future partner deserves the healed version of you, not the one still answering midnight texts.",
    ],
  },
  {
    slug: "romantic-gestures-that-work-18",
    title: "Flowers Behind His Back: Small Romantic Gestures People Still Fall For",
    excerpt: "Grand gestures get likes. Small, consistent romance gets relationships. What actually melts hearts.",
    category: "Relationships",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "🌹",
    body: [
      "Romance did not die; it got quieter. People are less impressed by one huge surprise and more moved by small gestures repeated without being asked. Consistency is the new grand gesture.",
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
    title: "9 Body-Language Signs Someone Is Attracted to You",
    excerpt: "Words can lie. Bodies rarely do. The signals people send when attraction is real — and the one that means no.",
    category: "Relationships",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "😍",
    body: [
      "Attraction leaks out through the body before it reaches words. People flirt with eye contact, distance, and laughter long before anyone says 'I like you'. Learning the signals saves you from guessing — and from misreading politeness as interest.",
      "## Eye contact that returns",
      "One glance means nothing. Repeated glances, held a beat longer than normal, with a smile when caught — that is interest checking if you noticed.",
      "## Leaning in and mirroring",
      "People unconsciously copy the posture of someone they like and close the distance between chairs. If they keep finding reasons to be near you, the body has already decided.",
      "## Laughing at your worst jokes",
      "Attraction makes people generous audiences. If your average joke gets a real laugh and they touch your arm while laughing, the signal is strong.",
      "## The signal that overrides everything",
      "Closed posture, short answers, stepping back, or avoiding eye contact means stop, whatever you hoped. Respecting a clear no is what separates confident people from creeps.",
    ],
  },
  {
    slug: "honeymoon-romance-tips-18",
    title: "Honeymoon Days: How Couples Keep Romance Alive After the Wedding",
    excerpt: "The beach, the sunset, and the part couples plan wrong. Simple advice for a honeymoon you will actually remember.",
    category: "Relationships",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "🏖️",
    body: [
      "A honeymoon is the first holiday of married life, and couples often plan it like a checklist: five cities, ten tours, zero rest. The couples who remember it best usually did less and enjoyed each other more.",
      "## Rest first, romance follows",
      "Wedding exhaustion is real. Sleep in, eat slowly, and let the first two days be lazy. Desire returns much faster in a rested body than in an over-scheduled one.",
      "## Phones down, eyes up",
      "Sunset walks work when both people are present. Agree on phone-free dinners and mornings. The photos can wait; the feeling of being chosen cannot.",
      "## Talk about what you want",
      "Couples enjoy closeness more when they say what they like instead of hoping a partner guesses. A honeymoon is a safe place to start that honest, kind conversation for married life.",
      "## Bring one ritual home",
      "Pick one small thing — morning coffee together, an evening walk — and keep it after the trip. Romance survives on rituals, not on destinations.",
    ],
  },
  {
    slug: "second-date-signs-they-want-more-18",
    title: "The Second Date Test: 5 Signs They Want More Than Coffee",
    excerpt: "Anyone can be charming once. The second date is where people show whether they actually want you.",
    category: "Relationships",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-09",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "\u2764\uFE0F",
    body: [
      "The first date is a performance. Both people dress well, laugh at the right moments, and hide the messy parts. The second date is different: it is the first real choice. Nobody goes on a second date by accident.",
      "## They make a real plan",
      "People who want more do not say 'we should hang out sometime.' They name a place, a day, and a time. Specific plans are the clearest sign of genuine interest there is.",
      "## They remember small details",
      "If they bring up something tiny you mentioned last time — your sister's name, the trip you want to take, how you take your coffee — they were listening because you matter to them, not because they were being polite.",
      "## The conversation gets personal",
      "Small talk stays on the surface. When someone starts sharing real opinions, past lessons, and what they actually want from life, they are testing whether you could fit into that life.",
      "## They make time, not excuses",
      "Busy people still find an hour for someone they want. Repeated cancellations with no new plan are an answer too — believe it the first time.",
      "## Trust the pattern, not the spark",
      "Butterflies are chemistry; consistency is character. A second date full of effort, honesty, and follow-through is worth more than any grand romantic speech.",
    ],
  },
  {
    slug: "good-morning-texts-that-work-18",
    title: "Good Morning Texts That Actually Make People Smile",
    excerpt: "One short message before 9 a.m. can do what flowers cannot. Here is what to send — and what never to send.",
    category: "Relationships",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-09",
    readMinutes: 4,
    gradient: "from-rose-600 to-red-900",
    emoji: "\uD83D\uDC8C",
    body: [
      "The first message of the day lands differently. Before work, before stress, before anyone else — a good morning text quietly says: you were my first thought. People remember who makes them feel chosen.",
      "## Make it personal, not copied",
      "A forwarded quote feels like spam. One real line about them — their big meeting today, the joke from last night, the dream you had — beats a paragraph of borrowed poetry.",
      "## Keep it warm, not heavy",
      "Morning is not the time for relationship talks or complaints. Light, kind, and confident wins: wish them a good day, add one playful line, and let them reply when they can.",
      "## Consistency beats intensity",
      "Ten messages one morning and silence for a week feels unstable. One steady, thoughtful message most mornings builds the feeling people actually fall for: safety.",
      "## Know when to stop",
      "If replies stay cold or stop completely, respect it. Chasing with more texts never creates attraction — dignity does. The right person will light up at your name on their screen.",
    ],
  },
  {
    slug: "elderly-woman-runway-swimwear-confidence",
    ogImage: "/runway-confidence.jpg",
    title: "Elderly Woman Walks the Runway in Swimwear — and Her Confidence Stuns the Audience",
    excerpt: "She held her young escort's hand, smiled at the crowd, and walked the runway like she owned it. The audience could not look away.",
    category: "Viral",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-12",
    readMinutes: 8,
    gradient: "from-rose-600 to-red-900",
    emoji: "👑",
    body: [
      "A note before you read: this is a work of fiction, written for entertainment. The people, the show, and the secret in this story are all invented. Any resemblance to real people is coincidence.",
      "## The Invitation",
      "The show was held in a converted tile factory in Lisbon, where the summer light came in through tall windows and fell across a short red runway. It was not a famous fashion week. The audience was small: shop owners, a few reporters, and families of the young designers. Daniel, a twenty-six-year-old designer showing his first collection, had saved the last walk of the evening for someone nobody expected. When the music changed and the doors at the end of the runway opened, his grandmother Maria walked out holding his hand.",
      "Maria was seventy-eight years old. She wore a bright floral swimsuit her grandson had designed for her, and a thin silk wrap over her shoulders. Her white hair was pinned up, her back was straight, and she smiled at the crowd as if the runway belonged to her. Daniel walked beside her in a dark suit, matching her slow pace, holding her hand the whole way. The room, which had been chatting through the earlier walks, went quiet. Phones came up. People leaned forward in their chairs.",
      "## The Sketchbook in the Attic",
      "To understand why Maria was on that runway, you have to go back six months, to the attic of the house where she had lived for fifty years. Her husband Tomas, a fisherman who had mended nets and painted boats, had died the previous winter. Maria was clearing his things when she found a wooden box under the stairs. Inside it, wrapped in an old sailcloth, was a sketchbook she had never seen.",
      "Page after page was filled with drawings of dresses, coats, and swimsuits, all drawn in pencil, all signed with a small anchor in the corner. Tomas had been sketching clothes for forty years and had never shown a single drawing to anyone — not even to Maria. On the last page, in his uneven handwriting, he had written: \"For Maria, who taught me that beautiful things are meant to be worn, not kept in a drawer.\"",
      "Maria sat on the attic floor for a long time with the book in her lap. Then she called Daniel. \"Your grandfather had a secret,\" she said. \"He was a designer who never designed anything. I want you to finish what he started.\"",
      "## The Fitting",
      "Daniel spent the next months turning his grandfather's sketches into real clothes. He kept the pencil lines as close as he could, changing only what the fabric demanded. The floral swimsuit was the first sketch in the book, drawn on the page where Tomas had pressed a dried flower between the sheets. Daniel sewed it himself, twice, because the first version did not sit right on the shoulders and he refused to let his grandmother wear anything less than perfect.",
      "At the first fitting, Maria stood in front of the mirror and laughed. \"Tomas drew this when I was thirty,\" she said. \"I told him I would look ridiculous in it.\" Daniel adjusted the strap and said, \"Grandma, you are going to wear it on my runway.\" She told him he was being silly. He told her he was being serious. They argued about it for a week, the way grandmothers and grandsons argue: loudly, and with neither of them really meaning to win.",
      "What changed her mind was the sketchbook itself. On the night before the show, Maria opened it to the swimsuit page and looked at the little anchor in the corner for a long time. \"He waited forty years for someone to wear his drawings,\" she said to Daniel. \"I am not going to make him wait any longer.\"",
      "## The Walk",
      "On the night of the show, Maria waited backstage with her hands folded in her lap, listening to the music and the applause for the other models. Daniel knelt to fix the silk wrap on her shoulders and whispered, \"Just walk with me. That is all you have to do.\" She nodded, took his hand, and stepped out under the lights.",
      "The walk was slow. Maria did not hurry, did not pose, and did not look down at her feet. Halfway down the runway she stopped, turned to the audience, and smiled — a wide, unhurried smile that made people smile back before they knew why. Someone in the front row stood up. Then another. By the time she reached the end of the runway, half the room was on its feet, clapping for a woman in a swimsuit who had never modelled anything in her life.",
      "## What Maria Said",
      "Daniel handed her a microphone, and the room settled. Maria looked out at the crowd and spoke in a clear, steady voice.",
      "\"My husband drew clothes for forty years and never showed them to anyone,\" she said. \"He thought his drawings were not good enough. He was wrong. This swimsuit was his first drawing, and tonight my grandson brought it to life. So the secret is not mine. The secret was his — and he kept it because he was afraid. Do not keep your drawings in a box. Wear them, show them, let someone see them while you are still here to enjoy it.\"",
      "She handed the microphone back, took Daniel's hand again, and they walked back down the runway together while the applause followed them all the way to the doors.",
      "## After the Applause",
      "In the weeks after the show, Daniel received more orders than he could sew, and the sketchbook became the centre of his little studio. He framed the swimsuit page and hung it above his cutting table, anchor and all. Maria kept the book on her bedside table and read the note on the last page every night before she slept.",
      "She never walked another runway. She said once was enough, and that Tomas would have laughed to see her do it even once. But every time a customer asked about the floral swimsuit, Daniel told them the same thing his grandmother had told him: the dress was never really about the dress. It was about a man who drew in secret for forty years, a grandson who refused to let those drawings stay hidden, and a grandmother who, at seventy-eight, finally wore her husband's first design in front of a room full of strangers — and made them all stand up.",
      "A final note: this story is entirely fictional. Maria, Daniel, Tomas, the sketchbook, and the show in Lisbon are invented characters and events created for entertainment. This story is not based on a real person, a real event, or a real medical situation, and it offers no advice of any kind.",
    ],
  },
  {
    slug: "reopened-fathers-old-bakery-town-lined-up",
    title: "At 64, He Reopened His Father's Old Bakery — and the Whole Town Lined Up Before Dawn",
    excerpt: "The ovens had been cold for eleven years. On the first morning back, the line outside stretched past the post office — and nobody there had come just for bread.",
    category: "Viral",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-14",
    readMinutes: 7,
    gradient: "from-rose-600 to-red-900",
    emoji: "🍞",
    body: [
      "A note before you read: this is a work of fiction, written for entertainment. The people, the bakery, and the town in this story are all invented. Any resemblance to real people is coincidence.",
      "## The First Morning",
      "The ovens at Marlowe's Bakery had been cold for eleven years. The sign above the door was faded, the windows were dusty, and most people in the town of Cedar Falls walked past it without looking up. On a cold Tuesday morning in December, the smell of fresh bread came back to Main Street for the first time in over a decade — and by six o'clock, the line outside stretched past the post office.",
      "At the front of the line stood people who had been customers when they were children. Behind them were their own children, and behind them, neighbours who had only ever heard stories about the place. Nobody in the line was in a hurry. They talked, they laughed, and they waited, because the man behind the counter was someone they had all known for a very long time.",
      "His name was Thomas Marlowe, and he was sixty-four years old. The bakery had belonged to his father, Henry, who had baked in that same small room for forty years before closing the doors when his health failed. Thomas had spent his working life driving the town's school bus. He had never baked a loaf of bread for sale in his life.",
      "## The Recipe Box",
      "To understand why Thomas was behind that counter, you have to go back eleven months, to the spring morning when he finally cleared out his father's old house. In the kitchen, behind a stack of chipped plates, he found a tin box he had not seen since he was a boy. Inside it were his father's recipes, written by hand on cards yellowed at the edges — breads, rolls, fruit loaves, and the cinnamon buns the whole town used to queue for on Saturday mornings.",
      "On the last card, in his father's careful handwriting, was a note: \"Bread is not about flour. It is about showing up. Same time, every morning, whether anyone comes or not.\" Thomas sat at the kitchen table for a long time with the box in front of him. Then he called his daughter, Ruth, who lived two towns away and taught at a primary school.",
      "\"Dad, you have never baked anything,\" she said, laughing. \"You burn toast.\" He laughed too. Then he said, \"Your grandfather left me his recipes. I think I am supposed to learn them.\"",
      "## Learning to Bake",
      "Thomas spent the next months learning the way his father had learned: slowly, and by hand. He practised in his own small kitchen, ruining batch after batch, writing notes in the margins of the recipe cards the way his father had. The first loaves came out flat. The second batch was too salty. The third stuck to the pan so firmly that Ruth had to help him scrape it out, both of them laughing so hard they forgot to be frustrated.",
      "What kept him going was not the bread itself. It was the memory of Saturday mornings when he was a boy, standing on a stool in his father's bakery, watching the dough rise under a cloth while his father told him about the people who would come in that day — who was celebrating, who was struggling, who needed a loaf left aside because money was tight that week.",
      "\"He knew everyone's name,\" Thomas told Ruth one evening. \"He knew who liked the crust dark and who liked it pale. That is what I want to bring back. Not just the bread. The knowing.\"",
      "## The Town Helps",
      "When word got around that Thomas was planning to reopen the bakery, the town did something nobody had asked it to do: it helped. A retired electrician fixed the old ovens for the cost of the parts. A neighbour who ran a hardware shop repainted the sign, matching the faded letters by hand. The woman who owned the flower shop put a pot of winter pansies by the door, \"so it looks loved again,\" she said.",
      "Ruth took a week off work to help him set up. She made a simple price list, wrote the opening hours on the window in neat letters, and told her father, firmly, that he was not allowed to give everything away for free on the first day. He agreed. Then, on the first morning, he gave the first loaf to the oldest customer in the line anyway, and Ruth pretended not to notice.",
      "## The Line",
      "On that first morning, Thomas opened the doors at six o'clock, exactly as his father had done. The bell above the door rang, the warm air spilled out onto the pavement, and the first customer — a woman who had bought cinnamon buns there as a schoolgirl — stepped inside and burst into tears.",
      "\"It smells the same,\" she said. \"I did not think it would ever smell like this again.\"",
      "By eight o'clock, the cinnamon buns were gone. By nine, the bread was gone too. Thomas stood behind the counter, flour on his apron, looking out at a room full of people eating, talking, and introducing their children to the place where their own childhood mornings had happened. He sold out of everything he had baked. He had baked too little, and he knew it, and he did not mind at all.",
      "## After the First Day",
      "In the weeks that followed, Thomas settled into his father's old rhythm: up before dawn, dough rising under cloth, ovens warm by five, doors open at six. He learned his customers' names the way his father had, one by one. He kept a loaf aside on Fridays for the family down the street whose father had lost his job, and he never mentioned it to anyone.",
      "Ruth visits every Saturday now, and she brings her own children, who stand on the same stool Thomas once stood on, watching the dough rise. The recipe box sits on a shelf behind the counter, and the last card — the one about showing up — is framed on the wall where every customer can see it.",
      "Thomas never became a famous baker. He never wanted to be. But every morning, before the sun is properly up, the smell of fresh bread comes back to Main Street, the line forms outside the door, and a small town remembers what it feels like when someone shows up, same time, every morning, whether anyone comes or not.",
      "A final note: this story is entirely fictional. Thomas, Ruth, Henry, the bakery, and the town of Cedar Falls are invented characters and places created for entertainment. This story is not based on a real person, a real event, or a real medical situation, and it offers no advice of any kind.",
    ],
  },
  {
    slug: "unmailed-letters-new-house-delivered",
    title: "He Found 40 Unmailed Letters in His New House — and Spent a Year Delivering Them",
    excerpt: "They were hidden behind a loose floorboard, stamped but never sent. One year later, every single letter had found its way home.",
    category: "Viral",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-15",
    readMinutes: 7,
    gradient: "from-amber-600 to-orange-900",
    emoji: "✉️",
    body: [
      "A note before you read: this is a work of fiction, written for entertainment. The people, the house, and the letters in this story are all invented. Any resemblance to real people is coincidence.",
      "## The Loose Floorboard",
      "Daniel Cole bought the old house on Maple Street because it was the only one he could afford, and because it had a porch big enough for two chairs. He was thirty-eight, newly divorced, and starting over with a toolbox, a second-hand sofa, and a dog named Milo who barked at his own reflection.",
      "On his third weekend in the house, while pulling up a warped floorboard in the spare bedroom, he found a tin box wrapped in oilcloth. Inside it were forty letters, each one in a sealed envelope, each one stamped, addressed, and never sent. The oldest was dated 1968. The newest was dated 1984.",
      "They were all written in the same careful handwriting. They were all signed by the same name: Eleanor Whitfield. And they were all addressed to people who lived within a few streets of the house.",
      "## The First Letter",
      "Daniel sat on the floor and read the first one. It was addressed to a woman named Grace, and it was an apology — for a missed birthday, for a harsh word said in anger, for a friendship that had quietly gone cold. It was kind, honest, and fifteen years too late. Or so Daniel thought.",
      "He could have thrown the box away. He could have left it in the attic for the next owner. Instead, he did something he could not quite explain, even to himself: he looked up Grace's address. She still lived three streets away.",
      "He knocked on her door the next morning, holding the letter in both hands like it might break. Grace was seventy-nine now, with white hair and a garden full of roses. She read the letter standing in her doorway, and when she finished, she laughed — and then she cried — and then she invited him in for tea.",
      "\"I thought she had forgotten me,\" Grace said. \"I waited for this letter for years, and then I stopped waiting. I never knew she wrote it.\"",
      "## One Letter a Week",
      "That was how it started. Daniel decided he would deliver one letter a week, in the order they were written. Some of the people on the envelopes had moved away. Some had changed their names. Two had died, and Daniel delivered those letters to their children instead, who read them at kitchen tables and cried over people they had never met.",
      "Not every letter was an apology. Some were thank-yous. One was a recipe for lemon cake, sent to a neighbour who had once lent Eleanor a ladder and never asked for it back. One was a congratulations note for a baby who was now a grandmother. One was a simple Christmas card, three years late, that still made its recipient laugh out loud.",
      "Daniel kept a notebook. Next to each name he wrote one line: delivered, or moved away, or given to family. By the end of the first month, the notebook had twelve lines in it, and Daniel had been invited to dinner four times by people he had never met before moving to Maple Street.",
      "## The Hardest Delivery",
      "The hardest letter to deliver was the one addressed to Eleanor's own brother. It was written in 1981, and it said the thing Eleanor had never managed to say out loud: that she was sorry they had stopped speaking, that she missed him, and that the door of her house was always open to him.",
      "Her brother, Frank, was eighty-six and lived in a care home an hour away. Daniel drove there on a rainy Saturday, the letter in his jacket pocket, and read it aloud to him, because Frank's eyesight was too poor to read it himself.",
      "When Daniel finished, Frank was quiet for a long time. Then he said, \"She wrote this? She really wrote this?\" He asked Daniel to read it again. Then he asked if Daniel would take him to see the house on Maple Street, just once, so he could stand outside it and remember his sister.",
      "## The Last Letter",
      "The fortieth letter was addressed to no one Daniel recognised. The name on the envelope was his own street, but the house number did not exist. For weeks he could not work out who it was for, until he realised the address was the house itself — the letter was written to whoever would live there next.",
      "It was short. It said: \"Whoever you are, this house has been good to me. The neighbours are kind. The porch gets the evening sun. If you ever find these letters, you will know what to do. Thank you for reading them. — Eleanor.\"",
      "Daniel framed that letter and hung it in the hallway, next to the front door. The tin box sits on a shelf in the spare bedroom, empty now, with the notebook beside it.",
      "A final note: this story is entirely fictional. Daniel, Eleanor, Grace, Frank, Milo, and the town of Maple Street are invented characters and places created for entertainment. This story is not based on a real person, a real event, or a real medical situation, and it offers no advice of any kind.",
    ],
  },
  {
    slug: "elderly-woman-runway-confidence-walk",
    title: "At 78, She Walked the Runway in a Floral Swimsuit — and the Whole Room Stood Up for Her Confidence",
    excerpt: "She had never modelled anything in her life. Holding her grandson's hand, Maria walked slowly down the red runway — and the audience rose to its feet.",
    category: "Viral",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-14",
    readMinutes: 7,
    gradient: "from-rose-600 to-red-900",
    emoji: "🌸",
    body: [
      "A note before you read: this is a work of fiction, written for entertainment. The people, the show, and the town in this story are all invented. Any resemblance to real people is coincidence.",
      "## The Invitation",
      "The fashion show was held in the town hall of Port Alba, a small coastal town where everyone knew everyone else. It was not a famous event. The audience was made up of neighbours, shop owners, and the families of the young designers showing their first collections. Leo, a twenty-seven-year-old designer, had saved the last walk of the evening for someone nobody expected. When the music changed and the doors at the end of the runway opened, his grandmother Maria walked out holding his hand.",
      "Maria was seventy-eight years old. She wore a bright floral swimsuit her grandson had designed for her, with a light silk wrap over her shoulders. Her white hair was pinned up, her back was straight, and she smiled at the crowd as if she had been walking runways all her life. Leo walked beside her in a dark blue suit, matching her slow pace, holding her hand the whole way. The room, which had been chatting through the earlier walks, went quiet. Phones came up. People leaned forward in their chairs.",
      "## A Teacher Who Loved Colour",
      "To understand why Maria was on that runway, you have to go back a long way — to the forty years she spent teaching at the little primary school at the end of Harbour Road. Maria had always loved bright colours. Her classroom was famous in the town for its painted walls, its paper flowers, and the shelf of fabric scraps she kept for craft lessons. She told her pupils that colour was not a decoration. It was a way of saying, without words, that you were glad to be here.",
      "When she retired, Maria kept the habit. She gardened in a wide straw hat, she painted her front door yellow, and she sewed her own clothes from fabrics she found in the market. She had never once thought of herself as fashionable. She thought of herself as a woman who liked flowers, and who liked making things with her hands.",
      "Leo had grown up in that classroom, sitting at the back while his grandmother taught other children to cut paper flowers. He became a designer, he said, because she had taught him to look at colour the way other people looked at music. When he was asked to show his first collection at the town hall, he knew exactly who he wanted to close the show.",
      "## The Floral Swimsuit",
      "Leo designed the swimsuit around his grandmother's garden. The flowers on it were the flowers she grew herself: red hibiscus, yellow marigolds, and blue morning glory, printed in bright colours on soft fabric. He sewed it himself, twice, because the first version did not sit right on the shoulders and he refused to let his grandmother wear anything less than perfect.",
      "At the first fitting, Maria stood in front of the mirror and laughed. \"Leo, I am seventy-eight,\" she said. \"People will stare.\" He adjusted the strap and said, \"Grandma, let them stare. You are the bravest person I know.\" She told him he was being silly. He told her he was being serious. They argued about it for a week, the way grandmothers and grandsons argue: loudly, and with neither of them really meaning to win.",
      "What changed her mind was the garden itself. On the evening before the show, Maria walked between her flower beds and looked at the hibiscus she had planted the spring she retired. \"I grew these,\" she said to Leo. \"I planted them, I watered them, and they came up bright every single year. If a flower can be that brave, so can I.\"",
      "## The Walk",
      "On the night of the show, Maria waited backstage with her hands folded in her lap, listening to the music and the applause for the other models. Leo knelt to fix the silk wrap on her shoulders and whispered, \"Just walk with me. That is all you have to do.\" She nodded, took his hand, and stepped out under the lights.",
      "The walk was slow. Maria did not hurry, did not pose, and did not look down at her feet. Halfway down the runway she stopped, turned to the audience, and smiled — a wide, unhurried smile that made people smile back before they knew why. Someone in the front row stood up. Then another. By the time she reached the end of the runway, half the room was on its feet, clapping for a woman in a swimsuit who had never modelled anything in her life.",
      "## What Maria Said",
      "Leo handed her a microphone, and the room settled. Maria looked out at the crowd and spoke in a clear, steady voice.",
      "\"I spent forty years telling children to be brave,\" she said. \"I told them to raise their hands, to sing loudly, to wear the bright colour if they liked it. Then I went home and wore grey for years, because I thought being brave was something for the young. Tonight my grandson asked me to wear flowers, so I wore flowers. If you have been waiting for permission to wear yours, this is it. Wear the bright colour. Walk slowly. Hold your head up. You do not need anyone's permission but your own.\"",
      "She handed the microphone back, took Leo's hand again, and they walked back down the runway together while the applause followed them all the way to the doors.",
      "## After the Applause",
      "In the weeks after the show, Leo received more orders than he could sew, and the floral swimsuit became the centre of his little studio. He framed the first sketch of it and hung it above his cutting table. Maria kept a photograph of the walk on her mantelpiece, next to a photograph of her classroom.",
      "She never walked another runway. She said once was enough, and that one walk had taught her everything she needed to know. But every time a customer asked about the floral swimsuit, Leo told them the same thing his grandmother had told him: the dress was never really about the dress. It was about a retired teacher who had spent forty years telling children to be brave, a grandson who asked her to be brave herself, and a grandmother who, at seventy-eight, walked down a red runway in flowers — and made a whole room stand up.",
      "A final note: this story is entirely fictional. Maria, Leo, and the town of Port Alba are invented characters and places created for entertainment. This story is not based on a real person or a real event, and it offers no advice of any kind.",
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

