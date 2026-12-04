/*
 * The Journal: short, practical skin-health essays.
 * General education only. Clinic facts (prices, hours, booking) must match src/lib/site.ts.
 */

export type Block =
  | { t: "p"; text: string }
  | { t: "h"; text: string }
  | { t: "list"; items: { k?: string; text: string }[] }
  | { t: "img"; src: string; alt: string; caption?: string; wide?: boolean }
  | { t: "quote"; text: string }
  | { t: "note"; text: string };

export type Post = {
  slug: string;
  category: string;
  title: string;
  titleEm: string;
  dek: string;
  date: string; // ISO
  minutes: number;
  image: string;
  imageAlt: string;
  blocks: Block[];
};

export const POSTS: Post[] = [
  {
    slug: "your-skin-by-the-letters",
    category: "Skin cancer prevention",
    title: "Your skin, by the letters:",
    titleEm: "a calm guide to the ABCDEs",
    dek: "A monthly self-check takes about ten minutes and a good mirror. Here is what to look for, how to keep track, and when it is time to let a dermatologist take a closer look.",
    date: "2026-12-05",
    minutes: 5,
    image: "/images/blog/coffee-sunlight.jpg",
    imageAlt: "A cup of espresso on a small table in warm morning sunlight",
    blocks: [
      {
        t: "p",
        text: "Most people know their face in the mirror better than any other face in the world, yet rarely look closely at the skin on their back, scalp or the soles of their feet. A regular self-check changes that. It is not about worrying; it is about knowing your own baseline well enough to notice when something is new or different.",
      },
      {
        t: "p",
        text: "Think of it as a small monthly ritual. Pour a coffee, find a bright room, and give yourself ten unhurried minutes.",
      },
      { t: "h", text: "Set the scene" },
      {
        t: "list",
        items: [
          { text: "Choose a well-lit room, ideally with natural daylight." },
          { text: "Use a full-length mirror plus a hand mirror for your back, scalp and the backs of your legs." },
          { text: "Check everywhere, including between your toes, the soles of your feet, your nails and your scalp." },
          { text: "Ask a partner or friend to help with the places you cannot see." },
        ],
      },
      {
        t: "img",
        src: "/images/blog/reading-window-light.jpg",
        alt: "A woman reading beside a large window in soft daylight",
        caption: "Natural light makes subtle changes in color and shape much easier to see.",
        wide: true,
      },
      { t: "h", text: "The ABCDEs, one letter at a time" },
      {
        t: "p",
        text: "Dermatologists use a simple alphabet to describe the features of a spot that deserve a closer look. None of these means a spot is harmful. They are simply signals that it is worth having it examined.",
      },
      {
        t: "list",
        items: [
          { k: "A · Asymmetry", text: "One half of the spot does not match the other half." },
          { k: "B · Border", text: "The edge is irregular, ragged, notched or blurred rather than smooth." },
          { k: "C · Color", text: "The color is uneven, with shades of brown, black, tan, red, white or blue." },
          { k: "D · Diameter", text: "It is larger than about 6 millimeters, roughly the size of a pencil eraser, although some can be smaller." },
          { k: "E · Evolving", text: "It is changing in size, shape or color, or it starts to itch, bleed or crust." },
        ],
      },
      {
        t: "quote",
        text: "Of the five letters, E matters most. A spot that is changing is always worth a conversation.",
      },
      { t: "h", text: "Keep a simple record" },
      {
        t: "p",
        text: "Memory is unreliable for small details. Take a few well-lit photos of any spots you want to watch, ideally with a ruler or coin beside them for scale, and save them in a dedicated album. Next month, compare. Another helpful idea is the 'ugly duckling' sign: a spot that looks noticeably different from the others on your body is worth pointing out.",
      },
      { t: "h", text: "When to book a visit" },
      {
        t: "p",
        text: "Book an appointment if you notice a new spot that looks unusual, any spot that is changing, or a sore that does not heal. If you would simply like a thorough baseline, a total body skin exam is a calm, head-to-toe check with a board-certified provider. At Avenue Dermatology it is $175, and the price is listed before you book.",
      },
      {
        t: "note",
        text: "This article is general information, not a diagnosis. If something on your skin concerns you, please see a dermatologist.",
      },
    ],
  },
  {
    slug: "sunscreen-you-will-actually-wear",
    category: "Sun safety",
    title: "Sunscreen you'll",
    titleEm: "actually wear",
    dek: "The best sunscreen is the one you reach for every morning. A practical, Nashville-summer guide to choosing it, applying enough of it, and making it a habit rather than a chore.",
    date: "2026-12-05",
    minutes: 6,
    image: "/images/blog/sunhat-poolside.jpg",
    imageAlt: "A smiling woman in a wide straw sun hat sitting by a pool",
    blocks: [
      {
        t: "p",
        text: "Patio brunches, lake weekends, long walks through the city in July: Nashville living happens outdoors for much of the year. Sun protection does not have to get in the way of any of it. It just needs to be easy enough that you never skip it.",
      },
      { t: "h", text: "What to look for on the label" },
      {
        t: "list",
        items: [
          { k: "Broad spectrum", text: "Protects against both UVA and UVB rays." },
          { k: "SPF 30 or higher", text: "The level the American Academy of Dermatology recommends for everyday use." },
          { k: "Water resistant", text: "Helpful for swimming, workouts and humid Tennessee afternoons." },
        ],
      },
      {
        t: "p",
        text: "Beyond that, texture is personal. Mineral formulas with zinc oxide or titanium dioxide suit many sensitive skins; lightweight chemical formulas often disappear more easily on deeper skin tones. Gels, sticks, sprays and lotions all work when you use enough of them.",
      },
      {
        t: "img",
        src: "/images/blog/sunscreen-in-hand.jpg",
        alt: "Sunscreen being squeezed from a tube into an open palm",
        caption: "For your whole body, most adults need about an ounce: enough to fill a shot glass.",
      },
      { t: "h", text: "How much, and how often" },
      {
        t: "list",
        items: [
          { text: "Apply about an ounce to cover exposed skin on your body, and a generous nickel-sized amount for your face." },
          { text: "Put it on before you head outside, so it is already in place." },
          { text: "Reapply roughly every two hours, and right after swimming or sweating." },
          { text: "Remember the easy-to-miss places: ears, the back of the neck, the tops of your feet, and your lips (use an SPF lip balm)." },
        ],
      },
      { t: "h", text: "Sunscreen is one layer, not the only one" },
      {
        t: "p",
        text: "Shade, a wide-brimmed hat, sunglasses and lightweight long sleeves do a lot of the work for you. When your shadow is shorter than you are, the sun is high and its rays are at their strongest, so that is a good moment to find shade.",
      },
      {
        t: "img",
        src: "/images/blog/striped-awning-shade.jpg",
        alt: "A striped canvas awning casting shade against a bright sky",
        caption: "Shade is the simplest sun protection there is.",
        wide: true,
      },
      {
        t: "p",
        text: "Cloudy days count too. Ultraviolet light passes through clouds, which is why a gray morning can still leave you pink by afternoon. Our homepage shows how high the sun is over Midtown Nashville right now, a small daily reminder.",
      },
      { t: "h", text: "Make it automatic" },
      {
        t: "quote",
        text: "Keep it where your routine already is: next to your toothbrush, by your keys, in your gym bag and in the car.",
      },
      {
        t: "p",
        text: "Habits stick when they piggyback on something you already do. Make sunscreen the last step of your morning skincare, before makeup, and it soon becomes as automatic as brushing your teeth.",
      },
      {
        t: "note",
        text: "General information only. If you have a reaction to a product, or questions about your skin and the sun, please speak with a dermatologist.",
      },
    ],
  },
  {
    slug: "no-surprises-inside-a-direct-pay-visit",
    category: "Your visit",
    title: "No surprises:",
    titleEm: "inside a direct-pay visit",
    dek: "Direct-pay dermatology is simple once you have seen it up close. Here is how a visit at Avenue Dermatology works, from booking to follow-up, and what it costs.",
    date: "2026-12-05",
    minutes: 4,
    image: "/images/blog/window-desk-calm.jpg",
    imageAlt: "A calm desk beside a large window looking out onto green trees",
    blocks: [
      {
        t: "p",
        text: "Avenue Dermatology does not bill insurance. Instead, every service has a clear price that you can see before you book. For many people that is a new idea, so here is what it looks like in practice.",
      },
      { t: "h", text: "1. Booking" },
      {
        t: "p",
        text: "Appointments are booked online, any time, through our scheduling page. If you have a question before you book, call (629) 888-2575 or email info@avederm.co. The clinic is open Monday to Friday, 8am to 4pm, with weekend visits by appointment.",
      },
      { t: "h", text: "2. Knowing the price first" },
      {
        t: "p",
        text: "Because prices are listed openly, you know the cost of your visit before you arrive. A few examples from our medical dermatology services:",
      },
      {
        t: "list",
        items: [
          { k: "$225", text: "New patient comprehensive visit" },
          { k: "$175", text: "Established patient visit" },
          { k: "$150", text: "Focused problem visit" },
          { k: "$175", text: "Total body skin exam" },
        ],
      },
      {
        t: "p",
        text: "Procedures, acne care, hair and scalp care and cosmetic services each have their own listed prices on our homepage, so there is nothing to decode afterwards.",
      },
      {
        t: "img",
        src: "/images/blog/reading-armchair.jpg",
        alt: "A woman reading a book in a comfortable armchair in a bright room",
        caption: "Time to ask questions is part of every visit.",
        wide: true,
      },
      { t: "h", text: "3. The visit itself" },
      {
        t: "p",
        text: "Visits follow four simple steps. We start by listening to your concerns and history. Next comes a careful assessment by a board-certified provider. Then we agree on a clear plan, explained in plain language, with the price known before anything begins. Finally, we follow up to check how things are going.",
      },
      {
        t: "quote",
        text: "The goal is that you leave understanding your skin, your options and the reasoning behind them.",
      },
      { t: "h", text: "4. Insurance and reimbursement" },
      {
        t: "p",
        text: "Because we are direct-pay, we do not submit claims to insurance. You may submit your receipts to your insurer for possible out-of-network reimbursement. Whether you are reimbursed, and how much, depends on your plan and is not guaranteed, so it is worth checking with your insurer first.",
      },
      { t: "h", text: "5. Finding us" },
      {
        t: "p",
        text: "We are at 1800 West End Ave, Suite 300, in Midtown Nashville, near Vanderbilt and The Gulch.",
      },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
