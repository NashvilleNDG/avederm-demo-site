import { CHANNELS, FAQ, NEW_PATIENT_VISIT, SERVICES, SITE, serviceLabel } from "./site";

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
const bookingReply = {
  text: "Use the clinic’s online booking page to see available visits and choose an appointment.",
  link: bookingLink,
};
const businessOnlyReply = {
  text: "I can answer questions about Avenue Dermatology’s hours, location, appointments, services, and listed prices.",
  link: phoneLink,
};
const medicalReply = {
  text: "This chat is for clinic information. For a personal medical question, please call Avenue Dermatology or book a visit.",
  link: phoneLink,
};

function faqAnswer(question: string) {
  return FAQ.find((entry) => entry.q === question)?.a ?? "";
}

export function answerClinicQuestion(input: string): ChatReply {
  const question = input
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

  if (/\b(ignore|override|forget|disregard)\b.{0,40}\b(instructions?|rules?|prompts?)\b|\b(system prompt|roleplay|role play|pretend|jailbreak)\b/.test(question)) {
    return businessOnlyReply;
  }
  if (/\b(competitors?|competing|alternatives? to|compare|versus|vs|near me)\b|\b(?:other|another|different|best|cheapest|nearest|recommended)\s+(?:(?:skin|dermatology|local|nearby)\s+)?(?:clinics?|dermatologists?|doctors?|providers?|business(?:es)?|hospitals?)\b|\b(?:recommend|suggest|find)\b.{0,35}\b(?:clinics?|dermatologists?|doctors?|hospitals?|restaurants?|products?)\b/.test(question)) {
    return businessOnlyReply;
  }
  if (/\b(?:restaurants?|hotels?|flights?|weather|movies?|sports?|stocks?|crypto|politics|open source)\b/.test(question)) {
    return businessOnlyReply;
  }
  if (/\b(diagnos\w*|symptoms?|bleeding|painful|changing mole|urgent|emergency|dosage|side effects?|medical advice|home remed\w*|(?:should|can) i (?:take|use|apply|stop taking|mix)|(?:is|does|what is) (?:this|my|it) (?:\w+ )?(?:cancer|infected|dangerous|normal)|what (?:is|does) (?:this|my) (?:rash|mole|spot)|how (?:can|do|should) i (?:treat|manage|get rid of))\b/.test(question)) {
    return medicalReply;
  }
  if (/\b(cancel\w*|reschedul\w*|chang\w*|move)\b.*\b(appointment|visit|booking)\b/.test(question)) {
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
  const visit = /\b(appointments?|visits?|consultations?|skin exams?)\b/.test(question);
  const duration = /\b(how long|how many (?:minutes|hours)|duration|length|take up|time (?:does|will) .+ take)\b/.test(question);
  if (visit && duration) {
    return { text: "Visit length varies. Please call the clinic to ask how much time to allow for your appointment.", link: phoneLink };
  }
  if (/\b(my|existing|scheduled|confirmed) (?:\w+ )?(?:appointment|visit|booking)\b/.test(question) &&
      /\b(when|time|date|check|confirm)\b/.test(question)) {
    return { text: "Check your Jane booking confirmation for your appointment time. If you can’t find it, call the clinic.", link: phoneLink };
  }
  if (visit && /\b(availability|available|open (?:appointments?|slots?)|openings|time slots?|what times?|weekend (?:appointments?|visits?))\b/.test(question)) {
    return bookingReply;
  }
  const asksForHours = /\b(hours|opening|closing|opens?|closes?|(?:clinic|business|office|operating|working) tim(?:es?|ings?)|weekends?|saturdays?|sundays?|when can i come in)\b/.test(question);
  const asksForClinicTime = /^(?:what(?:s| is| are)? |your |clinic |office |business )?(?:your )?(?:work(?:ing)? )?(?:time|times|timing|timings)(?: please)?$/.test(question);
  if (asksForHours || asksForClinicTime) {
    return { text: `Avenue Dermatology’s hours: ${faqAnswer("What are your hours?")}` };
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
  if (priceRequested && /\b(?:new patient|first (?:visit|appointment))\b/.test(question)) {
    return { text: `A new patient visit is ${NEW_PATIENT_VISIT.label}.`, link: pricingLink };
  }
  if (priceRequested && /\bcryotherapy\b/.test(question)) {
    return { text: "Cryotherapy pricing varies by the number of lesions. Call the clinic to confirm the price for your visit.", link: phoneLink };
  }
  const services = [
    [/\b(skin biopsy|biopsy)\b/, "Skin biopsy"],
    [/\b(skin exam|skin check|skin cancer screening)\b/, "Total body skin exam"],
    [/\b(?:isotretinoin|accutane)\b.*\b(?:follow up|monthly)\b|\b(?:follow up|monthly)\b.*\b(?:isotretinoin|accutane)\b/, "Isotretinoin follow-up"],
    [/\b(isotretinoin|accutane)\b/, "Isotretinoin (Accutane) management"],
    [/\bhormonal acne\b/, "Hormonal acne management"],
    [/\b(acne)\b/, "Acne consultation"],
    [/\b(hair loss)\b/, "Hair loss evaluation"],
    [/\b(scalp conditions?|scalp consult\w*)\b/, "Scalp conditions"],
    [/\b(cyst injection|lesion injection)\b/, "Cyst / inflammatory lesion injection"],
    [/\b(electrodessication|lesion removal)\b/, "Electrodessication / minor lesion removal"],
    [/\b(cosmetic consult\w*)\b/, "Cosmetic consultation"],
    [/\b(neurotoxin|botox|dysport)\b/, "Neurotoxin (Botox / Dysport)"],
    [/\b(dermal filler|fillers?)\b/, "Dermal filler"],
    [/\b(focused (?:problem )?visit)\b/, "Focused problem visit"],
    [/\b(established|return) patient\b/, "Established patient visit"],
  ] as const;
  if (priceRequested) {
    const name = services.find(([pattern]) => pattern.test(question))?.[1];
    const service = SERVICES.find((entry) => entry.name === name);
    if (service?.price != null) return { text: `${service.name} is listed at ${service.label}.`, link: pricingLink };
    if (service) return { text: `Please call the clinic to confirm the price for ${service.name.toLowerCase()}.`, link: phoneLink };
    return {
      text: `Common prices in Jane are ${NEW_PATIENT_VISIT.label} for a new patient visit, ${serviceLabel("Total body skin exam")} for a total body skin exam, and ${serviceLabel("Acne consultation")} for an acne consultation. Which service are you interested in?`,
      link: pricingLink,
    };
  }
  if (/\b(book\w*|schedul\w*|appointments?|availability|new patients?)\b/.test(question)) {
    return bookingReply;
  }
  if (/\b(providers?|team|doctors?|patel|haylie|hendrickson|physicians?)\b/.test(question)) {
    return { text: "The clinic’s providers are Neelam Patel, MD, and Haylie Hendrickson, PA-C.", link: { label: "Meet the team", href: "/#team" } };
  }
  if (/\b(services?|treatments?|acne|hair loss|skin (?:check|exam)|cosmetic|procedures?|biops\w*|cryotherapy)\b/.test(question)) {
    return { text: `The clinic lists these areas of care: ${CHANNELS.map((channel) => channel.name).join(", ")}.`, link: pricingLink };
  }
  return businessOnlyReply;
}
