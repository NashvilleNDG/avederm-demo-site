export const SITE = {
  name: "Avenue Dermatology",
  short: "Ave Derm",
  url: "https://avederm.co",
  booking: "https://avederm.janeapp.com",
  email: "info@avederm.co",
  instagram: "https://www.instagram.com/avedermnashville",
  instagramHandle: "@avedermnashville",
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
  services: Service[];
};

export const CHANNELS: Channel[] = [
  {
    id: "medical",
    code: "MD",
    name: "Medical Dermatology",
    blurb: "Careful assessment of the whole picture, not just the spot you came in for.",
    services: [
      { name: "New patient comprehensive visit", price: 225, label: "$225" },
      { name: "Established patient visit", price: 175, label: "$175" },
      { name: "Focused problem visit", price: 150, label: "$150" },
      { name: "Total body skin exam", price: 175, label: "$175" },
    ],
  },
  {
    id: "procedures",
    code: "PR",
    name: "Procedures",
    blurb: "In-office procedures, priced before anything begins.",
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
    code: "AC",
    name: "Acne Care",
    blurb: "Acne care that follows you over months, not one prescription and goodbye.",
    services: [
      { name: "Acne consultation", price: 175, label: "$175" },
      { name: "Hormonal acne management", price: 175, label: "$175" },
      { name: "Isotretinoin (Accutane) management", price: 250, label: "$250", note: "initial visit" },
      { name: "Isotretinoin follow-up", price: 150, label: "$150", note: "monthly" },
    ],
  },
  {
    id: "hair",
    code: "HS",
    name: "Hair & Scalp",
    blurb: "Hair loss and scalp conditions, evaluated properly.",
    services: [
      { name: "Hair loss evaluation", price: 200, label: "$200" },
      { name: "Scalp conditions", price: 175, label: "$175", note: "psoriasis, dermatitis, alopecia" },
    ],
  },
  {
    id: "cosmetic",
    code: "CP",
    name: "Cosmetic & Preventative",
    blurb: "Restraint by default: care without excess or compromise.",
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
    a: "All appointments are booked online through our booking page at avederm.janeapp.com. There is no phone line. For questions, email info@avederm.co.",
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
