import { CHANNELS, FAQ, SITE } from "./site";

export type ChatReply = { text: string; link?: { label: string; href: string } };

export const chatPrompts = [
  "How do I book a visit?",
  "What are your hours?",
  "Where is the clinic?",
  "Do you take insurance?",
  "How much is a new patient visit?",
];

const bookingLink = { label: "Book through Jane", href: SITE.booking };
const pricingLink = { label: "See all services and prices", href: "/#services" };
const phoneLink = { label: `Call ${SITE.phone}`, href: `tel:${SITE.phoneE164}` };

function faqAnswer(question: string) {
  return FAQ.find((entry) => entry.q === question)?.a ?? "";
}

export function answerClinicQuestion(input: string): ChatReply {
  const question = input.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

  if (/\b(diagnos\w*|symptoms?|bleeding|painful|urgent|emergency|should i (?:take|use|apply)|(?:is|does|what is) (?:this|my|it) (?:\w+ )?(?:cancer|infected|dangerous|normal)|what (?:is|does) (?:this|my) (?:rash|mole|spot)|how (?:can|do|should) i treat)\b/.test(question)) {
    return {
      text: "For symptoms, a diagnosis, or treatment advice, please speak with a healthcare professional. If this is an emergency, call 911.",
      link: phoneLink,
    };
  }
  if (/\b(cancel\w*|reschedul\w*|chang\w*)\b.*\b(appointment|visit|booking)\b/.test(question)) {
    return { text: "For help changing or canceling an existing appointment, call the clinic.", link: phoneLink };
  }
  if (/\b(reimburs\w*|out of network|superbill|submit (?:a )?(?:claim|receipt))\b/.test(question)) {
    return { text: faqAnswer("Can I get reimbursed by my insurance?") };
  }
  if (/\b(insurance|insured|medicare|medicaid|direct pay)\b/.test(question)) {
    return { text: "Avenue Dermatology is a direct-pay practice and does not bill insurance.", link: pricingLink };
  }
  if (/\b(parking|park|garage)\b/.test(question)) {
    return { text: "Please call the clinic for parking and arrival information.", link: phoneLink };
  }
  if (/\b(hours|open|close|weekends?|saturdays?|sundays?)\b/.test(question)) {
    return { text: faqAnswer("What are your hours?") };
  }
  if (/\b(address|directions|located|location|where)\b/.test(question)) {
    return {
      text: `We're at ${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.zip}.`,
      link: { label: "See visit details", href: "/#visit" },
    };
  }
  if (/\b(email|e mail)\b/.test(question)) {
    return { text: `Email the clinic at ${SITE.email}.`, link: { label: "Email the clinic", href: `mailto:${SITE.email}` } };
  }
  if (/\b(phone|call|contact|telephone)\b/.test(question)) {
    return { text: `Call ${SITE.phone} or email ${SITE.email}.`, link: phoneLink };
  }

  const priceRequested = /\b(price\w*|pricing|cost\w*|how much|fees?|rates?|charg\w*)\b/.test(question);
  if (priceRequested && /\b(new|first)\b.*\b(patient|visit|appointment)\b/.test(question)) {
    const visit = CHANNELS.find((channel) => channel.id === "medical")?.services.find(
      (service) => service.name === "New patient comprehensive visit",
    );
    if (visit) return { text: `A ${visit.name.toLowerCase()} is ${visit.label}.`, link: pricingLink };
  }
  if (priceRequested && /\bcryotherapy\b/.test(question)) {
    return { text: "Cryotherapy pricing varies by the number of lesions. Call the clinic to confirm the price for your visit.", link: phoneLink };
  }
  const services = [
    [/\b(skin biopsy|biopsy)\b/, "Skin biopsy"],
    [/\b(skin exam|skin check|skin cancer screening)\b/, "Total body skin exam"],
    [/\b(acne)\b/, "Acne consultation"],
    [/\b(hair loss)\b/, "Hair loss evaluation"],
    [/\b(cosmetic consult\w*)\b/, "Cosmetic consultation"],
    [/\b(focused (?:problem )?visit)\b/, "Focused problem visit"],
    [/\b(established|return) patient\b/, "Established patient visit"],
  ] as const;
  if (priceRequested) {
    const name = services.find(([pattern]) => pattern.test(question))?.[1];
    const service = CHANNELS.flatMap((channel) => channel.services).find((entry) => entry.name === name);
    if (service) return { text: `${service.name} is listed at ${service.label}.`, link: pricingLink };
    return { text: "Prices depend on the visit or service. You can browse the clinic’s listed prices by category.", link: pricingLink };
  }
  if (/\b(book\w*|schedul\w*|appointments?|availability|new patients?)\b/.test(question)) {
    return { text: "Use the clinic’s online booking page to see available visits and choose an appointment.", link: bookingLink };
  }
  if (/\b(providers?|team|doctors?|patel|haylie|hendrickson|physicians?)\b/.test(question)) {
    return { text: "The clinic’s providers are Neelam Patel, MD, and Haylie Hendrickson, PA-C.", link: { label: "Meet the team", href: "/#team" } };
  }
  if (/\b(services?|treatments?|acne|hair loss|skin (?:check|exam)|cosmetic|procedures?|biops\w*|cryotherapy)\b/.test(question)) {
    return { text: `The clinic lists these areas of care: ${CHANNELS.map((channel) => channel.name).join(", ")}.`, link: pricingLink };
  }
  return {
    text: "I can help with booking, hours, location, accepted payment arrangements, and listed prices. For anything else, please contact the clinic.",
    link: phoneLink,
  };
}
