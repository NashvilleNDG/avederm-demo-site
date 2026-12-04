export const SITE = {
  name: "Avenue Dermatology",
  short: "Ave Derm",
  url: "https://avederm.co",
  booking: "https://avederm.janeapp.com",
  email: "info@avederm.co",
  phone: "(629) 888-2575",
  phoneE164: "+16298882575",
  instagram: "https://www.instagram.com/avedermnashville",
  instagramHandle: "@avedermnashville",
  // TODO: replace with the clinic's real profile URLs (these point to each platform's home page for now)
  facebook: "https://www.facebook.com/",
  youtube: "https://www.youtube.com/",
  tiktok: "https://www.tiktok.com/",
  street: "1800 West End Ave, Suite 300",
  city: "Nashville",
  region: "TN",
  zip: "37203",
  // Approximate location of 1800 West End Ave (used for the live sun calculation)
  lat: 36.1522,
  lng: -86.7958,
} as const;

export type Service = {
  name: string;
  price: number | null; // null = variable / by consultation
  label: string; // what to display
  note?: string;
};

export type Channel = {
  id: string;
  code: string;
  name: string;
  blurb: string;
  image: string;
  imageAlt: string;
  services: Service[];
};

export const CHANNELS: Channel[] = [
  {
    id: "medical",
    image: "/images/sunscreen-hand.jpg",
    imageAlt: "A hand smoothing a dab of cream onto the back of the other wrist",
    code: "MD",
    name: "Medical Dermatology",
    blurb: "Comprehensive visits, focused problem visits and total body skin exams, with careful assessment of the whole picture.",
    services: [
      { name: "New patient comprehensive visit", price: 225, label: "$225" },
      { name: "Established patient visit", price: 175, label: "$175" },
      { name: "Focused problem visit", price: 150, label: "$150" },
      { name: "Total body skin exam", price: 175, label: "$175" },
    ],
  },
  {
    id: "procedures",
    image: "/images/journey-treat.jpg",
    imageAlt: "A clinician in gloves performing an in-office skin procedure",
    code: "PR",
    name: "Procedures",
    blurb: "Biopsies, cryotherapy, injections and minor lesion removal, performed in-office and priced before anything begins.",
    services: [
      { name: "Skin biopsy", price: 250, label: "$250" },
      { name: "Cryotherapy", price: 75, label: "$75", note: "1–3 lesions" },
      { name: "Cryotherapy", price: 125, label: "$125", note: "4–10 lesions" },
      { name: "Cryotherapy", price: 175, label: "$175", note: "10+ lesions" },
      { name: "Cyst / inflammatory lesion injection", price: 75, label: "$75" },
      { name: "Electrodessication / minor lesion removal", price: 150, label: "from $150" },
    ],
  },
  {
    id: "acne",
    image: "/images/skin-natural-portrait.jpg",
    imageAlt: "Portrait of a young woman with natural skin texture in warm light",
    code: "AC",
    name: "Acne Care",
    blurb: "Acne care that follows you over months, including hormonal acne and isotretinoin (Accutane) management.",
    services: [
      { name: "Acne consultation", price: 175, label: "$175" },
      { name: "Hormonal acne management", price: 175, label: "$175" },
      { name: "Isotretinoin (Accutane) management", price: 250, label: "$250", note: "initial visit" },
      { name: "Isotretinoin follow-up", price: 150, label: "$150", note: "monthly" },
    ],
  },
  {
    id: "hair",
    image: "/images/hair-braid.jpg",
    imageAlt: "Close-up of a loose braid in soft daylight",
    code: "HS",
    name: "Hair & Scalp",
    blurb: "A proper evaluation of hair loss, and care for scalp conditions such as psoriasis, dermatitis and alopecia.",
    services: [
      { name: "Hair loss evaluation", price: 200, label: "$200" },
      { name: "Scalp conditions", price: 175, label: "$175", note: "psoriasis, dermatitis, alopecia" },
    ],
  },
  {
    id: "cosmetic",
    image: "/images/skincare-shelf.jpg",
    imageAlt: "Medical-grade skincare bottles on an ivory shelf",
    code: "CP",
    name: "Cosmetic & Preventative",
    blurb: "Cosmetic and preventative care with restraint, without excess or compromise.",
    services: [
      { name: "Cosmetic consultation", price: 150, label: "$150" },
      { name: "Neurotoxin (Botox / Dysport)", price: null, label: "per unit" },
      { name: "Dermal filler", price: null, label: "per syringe" },
      { name: "Laser treatments", price: null, label: "by consultation" },
      { name: "Medical-grade skincare", price: null, label: "curated in-clinic" },
    ],
  },
];

export const FAQ = [
  {
    q: "Does Avenue Dermatology take insurance?",
    a: "No. Avenue Dermatology is a physician-led, direct-pay practice and does not bill insurance. Prices are listed openly on this page, so you know the cost before you book.",
  },
  {
    q: "Can I get reimbursed by my insurance?",
    a: "You can submit your receipts to your insurer for possible out-of-network reimbursement. Reimbursement depends on your plan and is not guaranteed.",
  },
  {
    q: "How much is a new patient visit?",
    a: "A new patient comprehensive visit is $225. A total body skin exam is $175, and a focused problem visit is $150.",
  },
  {
    q: "How do I book an appointment?",
    a: "Appointments are booked online through our booking page at avederm.janeapp.com. For questions, call (629) 888-2575 or email info@avederm.co.",
  },
  {
    q: "What are your hours?",
    a: "Monday through Friday, 8am to 4pm. Saturday and Sunday are available by appointment.",
  },
  {
    q: "Where is the clinic?",
    a: "1800 West End Ave, Suite 300, Nashville, TN 37203, in Midtown near Vanderbilt and The Gulch.",
  },
];
