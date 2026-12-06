/**
 * StoryBuzz viral stories content.
 *
 * Original articles written for StoryBuzz: curiosity stories,
 * entertainment explainers, lifestyle ideas, and general
 * health-and-beauty information. Headlines match the content;
 * no fake death, miracle-cure, or deceptive claims.
 *
 * Body entries starting with "## " render as section headings.
 */

export type ArticleCategory =
  | "Stories"
  | "Entertainment"
  | "Lifestyle"
  | "Viral"
  | "Dating 18+";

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
    name: "Stories",
    slug: "stories",
    blurb: "True human stories and remarkable lives, told simply.",
  },
  {
    name: "Entertainment",
    slug: "entertainment",
    blurb: "Movies, music, TV, and the stories behind the screen.",
  },
  {
    name: "Lifestyle",
    slug: "lifestyle",
    blurb: "Everyday ideas for home, habits, skin, and calm living.",
  },
  {
    name: "Dating 18+",
    slug: "dating",
    blurb: "18+ adult dating, romance, intimacy and relationship stories for grown-ups only.",
  },
  {
    name: "Viral",
    slug: "viral",
    blurb: "The curious facts and animal wonders everyone shares.",
  },
];

export function categorySlug(name: ArticleCategory): string {
  return categories.find((c) => c.name === name)?.slug ?? "stories";
}

export function categoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export const articles: Article[] = [
  {
    slug: "ear-wax-blocked-ear-warning-signs",
    title: "Your Ear Feels Blocked? The Wax Mistake Almost Everyone Makes at Home",
    excerpt:
      "Muffled hearing, itching, a full feeling in one ear — and the cotton swab in your hand could be making the blockage worse. Here is what ear specialists actually want you to do.",
    category: "Lifestyle",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 4,
    gradient: "from-amber-500 to-orange-800",
    emoji: "👂",
    health: true,
    body: [
      "It starts quietly. One ear feels full, sounds turn muffled like you are underwater, and there is an itch you cannot reach. For many people the cause is simple: earwax has built up and packed against the eardrum. And for many people, the first thing they reach for — a cotton swab — is exactly what pushed it there.",
      "## Earwax is not dirt",
      "Earwax, called cerumen, is made by the ear canal itself. It traps dust, slows germs, and keeps the canal skin from drying out. A healthy ear moves old wax outward on its own, a little at a time, helped by chewing and talking. Most ears never need cleaning inside at all.",
      "Problems start when wax is pushed deeper than it can escape. Cotton swabs, hairpins, and fingers can compact wax into a plug. Hearing aids and earbuds worn for hours can also slow the natural exit. The result is a blocked feeling, ringing, itching, and sometimes dizziness.",
      "## The mistake almost everyone makes",
      "Digging feels satisfying, but the canal is narrow and the eardrum is thin. Pushing objects inside can scratch the canal, cause infection, or in rare cases damage the eardrum. Ear candles are also not recommended — studies show they do not remove wax and can burn the ear or drip wax inside.",
      "## What actually helps",
      "If the blockage is mild and you have no pain, discharge, or ear surgery history, pharmacies sell wax-softening drops that can help wax work its way out over a few days. Follow the label exactly, and stop if you feel pain.",
      "If hearing stays muffled, a clinician can look inside with an otoscope — the lighted tool in the photo above — and remove wax safely with gentle suction, special instruments, or controlled water flushing. It is usually quick, and hearing often clears immediately once the plug is out. That sudden 'pop' back to normal sound is why ear-cleaning videos are so satisfying to watch.",
      "## Warning signs to see a doctor promptly",
      "Do not wait it out if you have ear pain, fluid or blood coming from the ear, fever, swelling, dizziness, or sudden hearing loss in one ear. Those can signal infection or another problem that wax drops cannot fix, and sudden hearing loss is treated as urgent.",
      "## The simple rule",
      "Clean only the outer ear with a damp cloth. Nothing smaller than your elbow should go inside the canal — an old saying, but a good one. If your ear feels blocked, soften, wait, and if it does not clear, let a professional look inside. Your hearing is worth more than a cotton swab.",
    ],
  },
  {
    slug: "octopus-three-hearts-blue-blood",
    title: "This Animal Has THREE Hearts and Blue Blood — and That's Not Even the Weirdest Part",
    excerpt:
      "Two-thirds of its brain is in its arms, its heart stops when it swims, and its blood is blue. Wait until you hear why it needs three hearts at all.",
    category: "Viral",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 4,
    gradient: "from-fuchsia-600 to-purple-900",
    emoji: "🐙",
    body: [
      "If you designed an animal from scratch, you probably would not give it three hearts. An octopus has them anyway. Two of its hearts pump blood to the gills, where the blood picks up oxygen. The third, larger heart pumps that oxygen-rich blood around the rest of the body.",
      "## Why three hearts?",
      "Octopus blood is not very good at carrying oxygen, so the animal needs extra pumping power to keep things moving. The two branchial hearts handle the gills, while the systemic heart handles everything else — the arms, the brain, and the organs.",
      "There is a catch. When an octopus swims, the systemic heart actually stops beating. That is one reason octopuses prefer crawling along the sea floor: swimming exhausts them quickly, so they save it for short bursts and escapes.",
      "## Blue blood, explained",
      "Human blood is red because it uses iron-based hemoglobin to carry oxygen. Octopus blood uses a copper-based protein called hemocyanin instead. Copper turns blue when it binds with oxygen, which is why octopus blood looks blue.",
      "Hemocyanin works especially well in cold, low-oxygen water — exactly the conditions many octopuses live in. The trade-off is efficiency, which circles back to why three hearts are needed in the first place.",
      "## More octopus oddities",
      "The hearts are only the beginning. An octopus has a donut-shaped brain wrapped around its throat, and roughly two-thirds of its neurons are in its arms, letting each arm taste and decide some things on its own. It can also change color and texture in a fraction of a second to vanish against rock or sand.",
      "So the next time a photo of an octopus crosses your feed, remember: three hearts, blue blood, and arms that think for themselves. Nature got there long before science fiction did.",
    ],
  },
  {
    slug: "man-who-planted-a-forest",
    title: "He Started Planting Trees as a Teenager. 40 Years Later, Elephants Moved Into His Forest",
    excerpt:
      "Officials told him nothing would grow there. He planted anyway — by hand, for decades. What they found when they finally followed the elephants in stunned everyone.",
    category: "Stories",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-06",
    readMinutes: 5,
    gradient: "from-emerald-500 to-green-800",
    emoji: "🌳",
    body: [
      "In 1979, Jadav Payeng was a teenager living near the Brahmaputra River in Assam, India. After a flood, he found snakes dead on a treeless sandbar, killed by heat with no shade to shelter in. He asked the forest department for help and was told, in effect, that nothing would grow there — but he could try planting bamboo.",
      "He tried. Then he kept going.",
      "## Forty years of planting",
      "Year after year, Payeng carried seeds and saplings to the sandbar and planted them by hand. He watered young trees, protected them, and slowly expanded the green patch. There was no salary, no team, and for a long time, almost nobody knew what he was doing.",
      "The forest he grew, now called Molai Forest after his nickname, covers roughly 550 hectares — an area larger than New York's Central Park. What began as bamboo now includes many species of trees, and the wildlife followed: deer, wild pigs, rhinos, and herds of elephants have all been recorded living there, along with Bengal tigers.",
      "## Discovered by accident",
      "Forest officials only stumbled on the scale of it around 2008, when a herd of elephants that had damaged crops nearby retreated into the forest and stayed. Officials followed them in and found a full jungle where their maps showed empty sandbar — and one man who had planted it.",
      "Since then Payeng has received national recognition, including the Padma Shri, one of India's highest civilian honors, in 2015. He still lives simply near the forest and continues planting.",
      "## Why the story travels",
      "People share this story because it reverses the usual order of things. No government program, no big budget — one person repeating a small action for decades until it became an ecosystem. Payeng's own summary of the work is modest: he says he will keep planting until his last breath.",
    ],
  },
  {
    slug: "honey-never-spoils",
    title: "3,000-Year-Old Honey Found in Egyptian Tombs Is Still Edible. Here's Why It Never Spoils",
    excerpt:
      "Archaeologists opened sealed pots from ancient tombs and the honey inside was still good. The reason it outlives everything else in your kitchen is pure chemistry.",
    category: "Viral",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-05",
    readMinutes: 4,
    gradient: "from-amber-400 to-orange-700",
    emoji: "🍯",
    body: [
      "Most foods have an expiration date. Honey, kept sealed and dry, effectively does not. Archaeologists excavating ancient Egyptian tombs have found pots of honey thousands of years old that had not spoiled — darkened and thickened, but still honey.",
      "## Why honey lasts",
      "Honey is mostly sugar with very little water — typically under 20 percent. Bacteria and mold need water to grow, and honey's low water content, combined with its natural acidity, makes it a hostile place for microbes. Its high sugar concentration actually pulls water out of bacterial cells, killing them by dehydration.",
      "Bees add one more ingredient: an enzyme called glucose oxidase. When honey is diluted slightly, this enzyme produces small amounts of hydrogen peroxide, which adds antibacterial protection. It is the same reason honey has been used on wounds for thousands of years.",
      "## The catch: keep it sealed",
      "Honey's near-immortality depends on storage. If it absorbs moisture from humid air, the water content rises and fermentation can begin. That is why a tightly closed jar in a cupboard outlasts an open one. Crystallization, by contrast, is harmless — gentle warming in warm water turns crystals back into liquid honey.",
      "## A sweet time capsule",
      "Because honey preserves so well, ancient pots give scientists a snapshot of the flowers and environment of their time. Pollen grains trapped in old honey can be identified under a microscope, revealing what was blooming near the hive millennia ago.",
      "So that forgotten jar at the back of your cupboard is probably fine. Few foods can say the same after a decade — let alone after three thousand years.",
    ],
  },
  {
    slug: "grace-darling-lighthouse-rescue",
    title: "She Was Only 22 When She Rowed Into a Storm — What She Did Next Made Her a National Hero",
    excerpt:
      "A ship split in two on the rocks. The lifeboat couldn't launch. So the lighthouse keeper's daughter grabbed the oars and rowed straight into the gale.",
    category: "Stories",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-05",
    readMinutes: 5,
    gradient: "from-sky-500 to-indigo-800",
    emoji: "🗼",
    body: [
      "On the night of 6 September 1838, the paddle steamer Forfarshire struck rocks off the Farne Islands, on England's northeast coast, during a violent storm. The ship broke in two. Some passengers and crew were washed away; others clung to the wreck on the rocks, waiting for daylight and hoping to be seen.",
      "They were seen — by Grace Darling, the 22-year-old daughter of the lighthouse keeper at Longstone Lighthouse, who spotted the wreck from her window at dawn.",
      "## A rowboat against the sea",
      "The sea was still too rough for the lifeboat from the mainland to launch quickly. Grace and her father William decided to go themselves in the lighthouse's small rowing boat. Grace rowed while her father steered, crossing nearly a mile of storm-tossed water to reach the rocks.",
      "They took off five survivors on the first trip — including an injured woman and two children whose parents had been lost — and William Darling returned with two of the rescued men to bring back four more. Nine people survived because of that boat.",
      "## Instant fame, quiet life",
      "The rescue made Grace Darling one of the most famous women in Britain. Newspapers told the story everywhere, artists painted her portrait, and gifts and letters poured in. She was awarded medals for bravery and received money from public donations and from Queen Victoria herself.",
      "Grace, by most accounts, was shy and uncomfortable with the attention. She continued living at the lighthouse with her family. Sadly, she died just four years later, in 1842, from tuberculosis, at the age of 26.",
      "## Why she is still remembered",
      "The RNLI lifeboat station at Seahouses still bears her name, and the Grace Darling Museum stands in her home village of Bamburgh. Her story endures because it is simple and true: someone looked out of a window, saw people in trouble, and rowed toward them instead of waiting.",
    ],
  },
  {
    slug: "pimple-patches-do-they-work",
    title: "Those Viral Pimple Patches Everyone's Wearing: Genius or Gimmick?",
    excerpt:
      "The overnight videos look like magic. The real answer is less glamorous — but the patches do one thing surprisingly well, and most people use them wrong.",
    category: "Lifestyle",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-04",
    readMinutes: 4,
    gradient: "from-pink-400 to-rose-600",
    emoji: "✨",
    health: true,
    body: [
      "Pimple patches look like tiny stickers, and the satisfying videos suggest they vacuum spots away overnight. The reality is less dramatic but still useful: they are small pieces of hydrocolloid dressing, a material hospitals have used on wounds for decades.",
      "## What the patch actually does",
      "Hydrocolloid absorbs fluid. Placed on a whitehead that has come to a head, the patch draws out pus and oil, turning white and puffy as it works. It also seals the spot off from your fingers — and stopping picking and squeezing is honestly half the benefit, since picking is what causes many scars and dark marks.",
      "Patches work best on surface whiteheads. They do little for deep, painful, under-the-skin cysts, because there is no fluid near the surface to absorb, and they will not prevent new spots from forming elsewhere.",
      "## How to use one properly",
      "Cleanse the skin, pat it completely dry, then stick the patch on bare skin before moisturizer or makeup — creams stop it adhering. Leave it on for at least six hours, or overnight, and replace it when it turns white. If a patch contains added ingredients like salicylic acid or tea tree, check the label, especially if your skin is sensitive.",
      "## When a spot needs more than a sticker",
      "A single occasional pimple is normal. But widespread, painful, or scarring acne, spots that leave deep marks, or breakouts that do not improve with gentle over-the-counter care are worth discussing with a dermatologist. Prescription treatments exist that patches cannot replace.",
      "Bottom line: pimple patches are a genuinely helpful tool for whiteheads and for keeping hands off your face. Just do not expect them to perform the magic the videos imply.",
    ],
  },
  {
    slug: "why-movie-trailers-sound-the-same",
    title: "One Man Voiced 5,000 Movie Trailers — and You Definitely Know His Voice",
    excerpt:
      "'In a world…' For 30 years, that booming voice belonged to one man who got the job by accident. Here's why every trailer sounded exactly the same.",
    category: "Entertainment",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-04",
    readMinutes: 4,
    gradient: "from-slate-600 to-zinc-900",
    emoji: "🎬",
    body: [
      "You know the voice even if you do not know the name. Deep, dramatic, and beginning with three famous words: 'In a world…' For roughly thirty years, that voice belonged largely to one man — Don LaFontaine, who narrated an estimated 5,000 movie trailers.",
      "## An accidental career",
      "LaFontaine started as a recording engineer in the 1960s. One day in 1964, a voice actor failed to show up for a trailer session, and LaFontaine stepped into the booth himself to keep the job on schedule. The studio liked what it heard. Within a few years, narrating trailers was his full-time work.",
      "At his peak he was recording dozens of promos a day, sometimes shuttling between studios by limousine so he could voice a trailer, a TV spot, and a network promo in the same afternoon. His voice sold everything from horror films to family comedies.",
      "## Why 'in a world'?",
      "LaFontaine explained that trailers have very little time to establish a setting. 'In a world…' was a shortcut: three words that told the audience to leave their own reality and enter the film's. It became so associated with him that it turned into a parody staple — and he happily parodied himself, including in insurance commercials late in his career.",
      "## The sound changed",
      "LaFontaine died in 2008, and trailer style shifted with the times. Modern trailers lean on music, sound effects, and snippets of dialogue rather than a booming narrator. The 'in a world' era is mostly over, which is why older trailers now sound instantly dated — and instantly nostalgic.",
      "Next time a trailer starts with a single piano note and a whispered line of dialogue, remember there was an era when one voice could sell you any movie on Earth in fifteen seconds.",
    ],
  },
  {
    slug: "wombat-cube-poop",
    title: "This Animal Poops Perfect Cubes and Stacks Them Like Bricks. Scientists Finally Know How",
    excerpt:
      "Around 100 cubes a night, neatly stacked on rocks — and there's no cube-shaped exit. The answer inside its intestines won a physics prize.",
    category: "Viral",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-03",
    readMinutes: 4,
    gradient: "from-orange-500 to-amber-800",
    emoji: "🟫",
    body: [
      "Wombats, the sturdy burrowing marsupials of Australia, are famous for two things: being surprisingly fast, and producing cube-shaped droppings. A wombat can produce around a hundred of these little cubes in a night, often arranged in stacks on rocks and logs.",
      "## Why cubes?",
      "The stacks are territory markers — wombat signposts that say 'I live here.' Cubes are practical for the job because they do not roll away. A round dropping on a sloped rock would tumble off; a cube stays where it was placed, keeping the message in position.",
      "## How does a body make a cube?",
      "That question puzzled scientists for years, because there is no cube-shaped exit. In 2018, researchers studying wombat intestines found the answer: the final section of the intestine has regions of differing elasticity. Stiffer and stretchier bands squeeze the drying droppings unevenly as they move through, molding flat sides and corners before they come out.",
      "The work was unusual enough to win the team an Ig Nobel Prize in Physics in 2019 — the award for research that makes people laugh, then think. It also interested engineers, because forming cubes inside a soft tube, without a mold, is a manufacturing trick humans would like to copy.",
      "## More wombat toughness",
      "Cubes aside, wombats are built like small tanks. Their rear ends are mostly cartilage and bone, which they use to block burrow entrances against predators. They can run up to 40 km/h in short bursts despite their round shape.",
      "Nature rarely does geometry for fun. In the wombat's case, the cube is a billboard — and it works because it stays put.",
    ],
  },
  {
    slug: "hachiko-dog-who-waited",
    title: "His Owner Never Came Home. This Dog Waited at the Station for 9 Years Anyway",
    excerpt:
      "Every evening he met the train. Then one day his owner didn't get off — and the dog kept showing up, in rain and snow, for nearly a decade.",
    category: "Stories",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-03",
    readMinutes: 5,
    gradient: "from-red-500 to-rose-800",
    emoji: "🐕",
    body: [
      "In 1924, Hidesaburō Ueno, a professor at Tokyo Imperial University, adopted an Akita puppy named Hachikō. As the dog grew, a routine formed: each morning Hachikō walked with the professor to Shibuya Station, and each evening he returned to the station entrance to meet the train home.",
      "The routine lasted about a year. In May 1925, Professor Ueno suffered a brain hemorrhage at work and died. He never came back on the evening train.",
      "## Nine years of waiting",
      "Hachikō was given to new owners, but he kept escaping and returning to Shibuya Station, appearing at the entrance around the time the professor's train used to arrive. Commuters who had seen the pair together recognized him and began feeding him. For nine years, through rain and snow, the dog showed up and waited.",
      "In 1932, a newspaper article about Hachikō made him famous across Japan. His loyalty became a national symbol, taught to schoolchildren as an example of devotion. A bronze statue of him was erected at Shibuya Station in 1934 — and Hachikō himself attended the unveiling.",
      "## After Hachikō",
      "Hachikō died in March 1935, at about age 11. His statue still stands at Shibuya Station and is one of Tokyo's most famous meeting points; 'meet at Hachikō' is an instruction millions of people have given. The original statue was melted down for the war effort in 1944, but a new one was cast in 1948 and stands there today.",
      "Stories about loyal dogs exist everywhere, but Hachikō's is documented in photographs, newspapers, and a statue you can visit. That is why, ninety years on, strangers still leave flowers for a dog who simply kept his appointment.",
    ],
  },
  {
    slug: "small-kitchen-storage-tricks",
    title: "Your Tiny Kitchen Isn't the Problem — These 7 Tricks Make It Feel Twice as Big",
    excerpt:
      "No renovation, no expensive organizers. The real issue is visibility, and these seven small changes fix it faster than you'd expect.",
    category: "Lifestyle",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-02",
    readMinutes: 4,
    gradient: "from-teal-500 to-emerald-800",
    emoji: "🍳",
    body: [
      "A small kitchen is not really a space problem — it is a visibility and access problem. If you can see what you own and reach it in one motion, cooking stops feeling like a battle. These seven changes cost little and work in almost any kitchen.",
      "## 1. Decant the staples you use daily",
      "Rice, flour, pasta, and lentils in clear, stackable jars free up the awkward half-empty bags that swallow shelf space. Square containers stack better than round ones and waste no corners.",
      "## 2. Use the inside of cabinet doors",
      "A slim rack or a few adhesive hooks inside a door holds measuring spoons, pot lids, or spice packets that otherwise rattle around in drawers. It is storage you already own.",
      "## 3. Go vertical with a second shelf",
      "A simple wire shelf riser doubles a cabinet's usable height for mugs, bowls, and cans. Most cabinets waste the top half of every shelf; risers fix that for a few dollars.",
      "## 4. Group by job, not by type",
      "Keep everything for tea and coffee in one zone, baking items in another, and daily cooking tools beside the stove. Zones mean fewer steps and fewer open cabinets while you cook.",
      "## 5. Hang what you reach for most",
      "A rail with hooks under a cabinet or on a wall keeps ladles, whisks, and pans in sight and off the counter. Counter space is the scarcest resource in a small kitchen — defend it.",
      "## 6. One in, one out",
      "Small kitchens punish duplicates. If a new gadget comes in, something similar leaves. The rule sounds strict, but it is what keeps the system from collapsing back into clutter within a month.",
      "## 7. Clear the counters nightly",
      "Five minutes before bed: dishes away, surfaces wiped, tomorrow's mug out. Waking up to a clear counter makes the whole room feel bigger, and it is the habit that protects all the others.",
    ],
  },
  {
    slug: "earworm-song-stuck-in-head",
    title: "That Song Stuck in Your Head? There's a Scientific Reason It Won't Leave",
    excerpt:
      "Four notes in a shop, still looping three hours later. Researchers found the exact recipe that makes a tune impossible to shake — and how to evict it.",
    category: "Entertainment",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-02",
    readMinutes: 4,
    gradient: "from-violet-500 to-indigo-800",
    emoji: "🎵",
    body: [
      "You hear four notes in a shop, and three hours later the song is still looping while you try to work. Scientists call this involuntary musical imagery — everyone else calls it an earworm — and it happens to the vast majority of people at least once a week.",
      "## The earworm recipe",
      "Researchers who studied thousands of reported earworms found common ingredients: a fairly fast tempo, a simple and repetitive melody, and a distinctive twist — an unexpected interval or rhythm that makes the tune stand out from ordinary pop patterns. Songs that are easy to sing but slightly unusual are the stickiest.",
      "Familiarity matters too. A song you have heard many times, or one tied to a memory or a word you just read, is far more likely to start looping. Your brain is essentially rehearsing a pattern it already knows.",
      "## Why the loop will not stop",
      "One theory is that the brain dislikes unfinished patterns. An earworm usually loops a fragment — the chorus, not the whole song — and the mind keeps replaying it as if trying to complete it. Being tired, stressed, or doing a low-focus task makes loops more likely, because the mind has spare capacity to fill.",
      "## How to evict one",
      "Studies suggest a few things help: listening to the full song once, engaging with a moderately demanding task like a puzzle or an anagram, or chewing gum, which interferes with the silent rehearsal of the tune. Replacing it with another song works too — though you may simply trade one earworm for another.",
      "Earworms are annoying, but they are also a sign of a healthy musical memory. Your brain learned the pattern so well it can play it back uninvited. The trick is giving it something better to do.",
    ],
  },
  {
    slug: "dry-skin-in-winter",
    title: "Your Skin Isn't 'Just Dry' — Winter Is Doing This to It (and Here's What Actually Helps)",
    excerpt:
      "Tight cheeks, itchy shins, cracking knuckles every winter? It's not bad luck, it's physics — and the fix is simpler than the expensive creams suggest.",
    category: "Lifestyle",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-01",
    readMinutes: 4,
    gradient: "from-cyan-500 to-blue-800",
    emoji: "❄️",
    health: true,
    body: [
      "Winter skin problems follow a predictable pattern: tight cheeks, flaky patches, itchy shins, and hands that crack at the knuckles. The cause is mostly physics. Cold outdoor air holds little moisture, and indoor heating dries the air further, so water evaporates from your skin faster than your skin barrier can replace it.",
      "## The barrier, briefly",
      "Healthy skin holds water in with a barrier of oils and cells. When that barrier is stripped — by harsh cleansers, very hot showers, or dry air — water escapes and irritants get in. The result is dryness, sensitivity, and sometimes eczema flare-ups.",
      "## What actually helps",
      "Shorten showers and turn the temperature down; hot water dissolves skin oils. Use a gentle, fragrance-free cleanser, and moisturize within a few minutes of bathing, while skin is still slightly damp, to seal water in. Thicker creams and ointments with ingredients like ceramides, glycerin, or petrolatum generally outperform thin lotions in winter.",
      "A humidifier in the bedroom can help if indoor air is very dry. For hands, moisturize after every wash and consider cotton gloves over cream at night if knuckles are cracking. Do not forget sunscreen on bright winter days — UV reflects off snow and still ages skin.",
      "## When to get checked",
      "See a doctor or dermatologist if dryness comes with bleeding cracks that do not heal, weeping or crusting patches, signs of infection, or itching severe enough to disturb sleep. Conditions like eczema and psoriasis often worsen in winter and may need prescription treatment.",
      "Most winter dryness, though, responds to boring consistency: gentler washing, thicker moisturizer, applied often. Your skin barrier rebuilds itself — it just needs you to stop stripping it while it works.",
    ],
  },
  {
    slug: "ten-minute-morning-routine",
    title: "Forget 5 A.M. Ice Baths: This 10-Minute Morning Routine Is the One People Actually Keep",
    excerpt:
      "Ambitious routines die by Thursday. This short, forgiving one survives real life — and the last rule is the reason it actually sticks.",
    category: "Lifestyle",
    author: "StoryBuzz Team",
    publishedAt: "2026-12-01",
    readMinutes: 3,
    gradient: "from-yellow-400 to-amber-600",
    emoji: "☀️",
    body: [
      "Most morning routines fail for the same reason diets do: they are designed for a perfect version of you. A routine that survives real life has to be short, forgiving, and attached to things you already do. Ten minutes is enough.",
      "## Minutes 0–2: light and water",
      "Open the curtains or step outside briefly, and drink a glass of water. Daylight is the strongest signal for your body clock, and it does more for alertness than scrolling in bed. Keep the phone face-down until these two minutes are done.",
      "## Minutes 2–5: move a little",
      "Stretch, walk around the block, or do a few bodyweight movements — whatever you will genuinely repeat. The goal is not fitness; it is telling your body the day has started. Three easy minutes beat a heroic workout you skip.",
      "## Minutes 5–8: one clear priority",
      "Write down the single most important thing for today, plus two smaller tasks. A short written list ends the low-level anxiety of holding everything in your head, and finishing the top item makes the day feel won early.",
      "## Minutes 8–10: set up the first step",
      "Lay out what the first task needs — open the document, put the gym bag by the door, set the pan on the stove. Starting is the hard part; a prepared first step removes the friction.",
      "## The rule that makes it stick",
      "Never miss twice. A bad morning happens; two in a row becomes the new pattern. On rough days, do the two-minute version — light, water, one priority — and count it as kept. Consistency at 60 percent beats perfection for a week.",
    ],
  },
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
