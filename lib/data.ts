import type { LucideIcon } from "lucide-react";
import {
  Sparkles,
  Smile,
  Anchor,
  Gem,
  AlignJustify,
  Sun,
  Droplet,
  Baby,
  Siren,
  Syringe,
  Wand2,
  Zap,
  Flame,
  Layers,
  ScanFace,
  Hourglass,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  benefits: string[];
  steps: { title: string; description: string }[];
  duration?: string;
  recovery?: string;
  faqs: { q: string; a: string }[];
  icon: LucideIcon;
  category: "dentistry" | "aesthetic";
  featured?: boolean;
};

export const dentistryServices: Service[] = [
  {
    slug: "general-dentistry",
    title: "General Dentistry",
    shortDescription:
      "Comprehensive preventative care to keep your smile healthy and luminous.",
    overview:
      "Our general dentistry programs combine meticulous diagnostic care with the latest digital imaging to maintain optimal oral health at every stage of life.",
    benefits: [
      "Comprehensive oral exams",
      "Digital X-rays with minimal radiation",
      "Professional cleanings",
      "Personalized prevention plan",
    ],
    steps: [
      { title: "Consultation", description: "Full medical and dental history review with your clinician." },
      { title: "Digital Assessment", description: "3D scans and high-resolution imaging for precision diagnosis." },
      { title: "Treatment Plan", description: "Tailored, transparent recommendations with cost breakdown." },
      { title: "Care", description: "Gentle, expertly delivered treatment in a calming environment." },
    ],
    faqs: [
      { q: "How often should I visit?", a: "We recommend bi-annual visits for most patients, adjusted to your individual risk profile." },
      { q: "Do you accept insurance?", a: "Yes — we work with most major PPO plans and offer flexible financing." },
    ],
    icon: Smile,
    category: "dentistry",
    featured: true,
  },
  {
    slug: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    shortDescription: "Artistry-led smile design tailored to your facial aesthetics.",
    overview:
      "From subtle refinements to full smile makeovers, our cosmetic dentistry blends artistry with science to deliver natural-looking, harmonious results.",
    benefits: [
      "Digital smile preview",
      "Customized to facial structure",
      "Premium materials",
      "Minimally invasive techniques",
    ],
    steps: [
      { title: "Smile Analysis", description: "Comprehensive facial and dental aesthetic mapping." },
      { title: "Digital Mock-Up", description: "Preview your new smile before any treatment begins." },
      { title: "Treatment", description: "Precise execution by award-winning cosmetic specialists." },
      { title: "Reveal", description: "A radiant, confidence-restoring transformation." },
    ],
    faqs: [
      { q: "How long do results last?", a: "With proper care, most cosmetic enhancements last 10–20 years." },
      { q: "Will it look natural?", a: "Absolutely — we design every smile to complement your unique features." },
    ],
    icon: Sparkles,
    category: "dentistry",
    featured: true,
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    shortDescription: "Permanent, life-like tooth replacement using titanium precision implants.",
    overview:
      "Our implant specialists use guided 3D-planning and premium-grade implants to restore function and aesthetics with seamless precision.",
    benefits: [
      "Indistinguishable from natural teeth",
      "Preserves jaw bone structure",
      "Long-lasting durability",
      "Guided surgical placement",
    ],
    steps: [
      { title: "3D Imaging", description: "Cone-beam CT for precise surgical planning." },
      { title: "Implant Placement", description: "Minimally invasive guided surgery." },
      { title: "Healing Phase", description: "Osseointegration over 2–4 months." },
      { title: "Final Crown", description: "Custom-crafted crown placement." },
    ],
    faqs: [
      { q: "Is the procedure painful?", a: "Patients report minimal discomfort thanks to our advanced sedation and microsurgical techniques." },
      { q: "How long do implants last?", a: "With proper care, implants can last a lifetime." },
    ],
    icon: Anchor,
    category: "dentistry",
    featured: true,
  },
  {
    slug: "veneers",
    title: "Porcelain Veneers",
    shortDescription: "Ultra-thin, hand-crafted shells that transform smiles instantly.",
    overview:
      "Crafted by master ceramists, our porcelain veneers correct shape, color, and alignment in a single artistic restoration.",
    benefits: [
      "Hand-crafted by master ceramists",
      "Stain resistant",
      "Minimal tooth preparation",
      "Natural translucency",
    ],
    steps: [
      { title: "Design", description: "Smile architecture tailored to your face." },
      { title: "Preparation", description: "Minimal enamel adjustment under magnification." },
      { title: "Crafting", description: "Hand-layered porcelain by elite lab partners." },
      { title: "Bonding", description: "Precision placement and polish." },
    ],
    faqs: [
      { q: "How many veneers do I need?", a: "Typically between 6 and 10 to create a balanced smile." },
      { q: "Do they damage natural teeth?", a: "Our minimal-prep approach preserves the majority of natural tooth structure." },
    ],
    icon: Gem,
    category: "dentistry",
    featured: true,
  },
  {
    slug: "invisalign",
    title: "Invisalign",
    shortDescription: "Discreet clear aligners for refined smile alignment.",
    overview:
      "As Diamond Plus providers, we deliver Invisalign treatment with digital precision and refined aesthetic outcomes.",
    benefits: ["Virtually invisible", "Removable", "Faster than braces", "Predictable results"],
    steps: [
      { title: "Digital Scan", description: "iTero 3D scan — no impressions needed." },
      { title: "Treatment Plan", description: "Preview your final smile before starting." },
      { title: "Aligner Series", description: "Change aligners weekly at home." },
      { title: "Refinement", description: "Final adjustments for perfect alignment." },
    ],
    duration: "6–18 months",
    faqs: [
      { q: "How long is treatment?", a: "Most cases complete in 6–18 months depending on complexity." },
      { q: "Will it affect my speech?", a: "Most patients adapt within a few days." },
    ],
    icon: AlignJustify,
    category: "dentistry",
  },
  {
    slug: "teeth-whitening",
    title: "Professional Whitening",
    shortDescription: "Multiple shades brighter in a single luxurious session.",
    overview:
      "Our in-office whitening protocol combines advanced light technology with enamel-safe gels for dramatic, lasting brightness.",
    benefits: ["Up to 8 shades brighter", "Single session", "Enamel-safe", "Long-lasting"],
    steps: [
      { title: "Pre-Assessment", description: "Shade analysis and sensitivity check." },
      { title: "Protection", description: "Gum and lip isolation for safety." },
      { title: "Activation", description: "3 cycles of light-activated whitening." },
      { title: "Take-Home Kit", description: "Custom trays for maintenance." },
    ],
    duration: "60–90 minutes",
    faqs: [
      { q: "Does it cause sensitivity?", a: "Mild, transient sensitivity is normal and managed with desensitizers." },
      { q: "How long do results last?", a: "1–3 years with proper maintenance." },
    ],
    icon: Sun,
    category: "dentistry",
  },
  {
    slug: "root-canal",
    title: "Root Canal Therapy",
    shortDescription: "Pain-free endodontic care using microscopic precision.",
    overview:
      "Modern endodontics under microscopy makes root canal therapy comfortable, precise, and predictable.",
    benefits: [
      "Microscope-guided precision",
      "Single visit completion",
      "Tooth preservation",
      "Pain relief",
    ],
    steps: [
      { title: "Diagnosis", description: "3D imaging to map root anatomy." },
      { title: "Anesthesia", description: "Full comfort throughout the procedure." },
      { title: "Treatment", description: "Microscopic cleaning and sealing." },
      { title: "Restoration", description: "Crown placement to protect the tooth." },
    ],
    faqs: [
      { q: "Is it painful?", a: "With modern anesthesia, the procedure is comfortable — it relieves pain." },
      { q: "How long does it take?", a: "Most are completed in a single 60–90 minute visit." },
    ],
    icon: Droplet,
    category: "dentistry",
  },
  {
    slug: "pediatric-dentistry",
    title: "Pediatric Dentistry",
    shortDescription: "Gentle, anxiety-free dental care designed for children.",
    overview:
      "Our pediatric specialists create positive experiences that foster lifelong oral health and confidence.",
    benefits: ["Child-friendly environment", "Preventative focus", "Behavior guidance", "Family-centered"],
    steps: [
      { title: "Meet & Greet", description: "A relaxed introduction to the team." },
      { title: "Gentle Exam", description: "Tell-show-do approach for comfort." },
      { title: "Treatment", description: "Age-appropriate care with maximum kindness." },
      { title: "Reward", description: "Building positive associations with dental care." },
    ],
    faqs: [
      { q: "When should my child first visit?", a: "By age one or within six months of first tooth eruption." },
      { q: "Do you offer sedation?", a: "Yes, when clinically indicated and with parental consent." },
    ],
    icon: Baby,
    category: "dentistry",
  },
  {
    slug: "emergency-dental-care",
    title: "Emergency Dental Care",
    shortDescription: "Same-day relief for urgent dental needs, 24/7 access.",
    overview:
      "Around-the-clock emergency response from our on-call clinicians, with same-day appointments for acute concerns.",
    benefits: ["24/7 on-call team", "Same-day appointments", "Immediate pain relief", "Trauma expertise"],
    steps: [
      { title: "Call Hotline", description: "Speak with a clinician within minutes." },
      { title: "Triage", description: "Rapid assessment of urgency." },
      { title: "Same-Day Care", description: "Immediate relief and stabilization." },
      { title: "Follow-Up", description: "Comprehensive plan for full recovery." },
    ],
    faqs: [
      { q: "Is the hotline really 24/7?", a: "Yes — our on-call team is available every hour of every day." },
      { q: "What counts as an emergency?", a: "Severe pain, trauma, swelling, or uncontrolled bleeding." },
    ],
    icon: Siren,
    category: "dentistry",
  },
];

export const aestheticServices: Service[] = [
  {
    slug: "botox",
    title: "Botox & Neuromodulators",
    shortDescription: "Refined, expression-preserving treatments for dynamic lines.",
    overview:
      "Delivered by board-certified injectors, our neuromodulator treatments soften lines while preserving the full range of natural expression.",
    benefits: ["Natural-looking results", "Quick procedure", "Minimal downtime", "Preventative aging"],
    steps: [
      { title: "Consultation", description: "Facial assessment and goal alignment." },
      { title: "Mapping", description: "Precision injection points marked." },
      { title: "Treatment", description: "Quick, comfortable injections." },
      { title: "Follow-Up", description: "Two-week refinement check." },
    ],
    duration: "15–30 minutes",
    recovery: "No downtime",
    faqs: [
      { q: "When will I see results?", a: "Initial results in 3–5 days; full effect in 14 days." },
      { q: "How long do results last?", a: "3–4 months on average." },
    ],
    icon: Syringe,
    category: "aesthetic",
    featured: true,
  },
  {
    slug: "fillers",
    title: "Dermal Fillers",
    shortDescription: "Hyaluronic-acid sculpting for volume, contour, and harmony.",
    overview:
      "Premium HA fillers placed with artistry to restore lost volume, define contours, and enhance facial balance.",
    benefits: ["Instant results", "Restored volume", "Enhanced contours", "Reversible"],
    steps: [
      { title: "Facial Analysis", description: "3D assessment of facial structure." },
      { title: "Design", description: "Custom volumization plan." },
      { title: "Treatment", description: "Cannula technique for minimal bruising." },
      { title: "Review", description: "Touch-up appointment if needed." },
    ],
    duration: "30–60 minutes",
    recovery: "24–48 hours mild swelling",
    faqs: [
      { q: "Do fillers look natural?", a: "Our refined technique creates subtle, harmonious enhancement." },
      { q: "How long do they last?", a: "9–18 months depending on product and area." },
    ],
    icon: Wand2,
    category: "aesthetic",
    featured: true,
  },
  {
    slug: "skin-rejuvenation",
    title: "Skin Rejuvenation",
    shortDescription: "Multi-modality programs for luminous, restored skin.",
    overview:
      "Combining the latest devices and topicals, our rejuvenation programs target tone, texture, and radiance for skin that glows.",
    benefits: ["Improved texture", "Even skin tone", "Reduced pores", "Lasting radiance"],
    steps: [
      { title: "Skin Analysis", description: "Vectra 3D imaging of skin layers." },
      { title: "Custom Protocol", description: "Multi-step program designed for your skin." },
      { title: "Treatment Series", description: "3–6 sessions for optimal results." },
      { title: "Maintenance", description: "Quarterly touch-ups." },
    ],
    duration: "60–90 minutes per session",
    recovery: "1–3 days",
    faqs: [
      { q: "Is it suitable for sensitive skin?", a: "Yes — we customize every protocol to your skin's tolerance." },
      { q: "How many sessions are needed?", a: "Typically 3–6 sessions for full transformation." },
    ],
    icon: Sparkles,
    category: "aesthetic",
    featured: true,
  },
  {
    slug: "laser-treatments",
    title: "Laser Treatments",
    shortDescription: "Precision laser therapy for pigmentation, vessels, and resurfacing.",
    overview:
      "Our medical-grade laser suite addresses sun damage, vascular concerns, and skin resurfacing with FDA-cleared precision.",
    benefits: [
      "Targets specific concerns",
      "Long-lasting results",
      "Skin-safe technology",
      "Minimal downtime",
    ],
    steps: [
      { title: "Test Patch", description: "Pre-treatment safety assessment." },
      { title: "Preparation", description: "Numbing and skin protection." },
      { title: "Treatment", description: "Targeted laser application." },
      { title: "Aftercare", description: "Soothing protocols for optimal healing." },
    ],
    duration: "30–60 minutes",
    recovery: "1–7 days depending on intensity",
    faqs: [
      { q: "Is it painful?", a: "Most describe a warm snapping sensation, well-tolerated with numbing." },
      { q: "Can all skin types be treated?", a: "Yes — our diverse device library serves every Fitzpatrick type safely." },
    ],
    icon: Zap,
    category: "aesthetic",
    featured: true,
  },
  {
    slug: "chemical-peels",
    title: "Chemical Peels",
    shortDescription: "Medical-grade peels for radiance, clarity, and renewal.",
    overview:
      "Tailored peel formulations resurface skin to reveal a brighter, smoother, more even complexion.",
    benefits: ["Brighter complexion", "Reduced pigmentation", "Smoother texture", "Anti-aging"],
    steps: [
      { title: "Skin Prep", description: "Pre-peel conditioning for 2 weeks." },
      { title: "Application", description: "Customized peel solution applied." },
      { title: "Neutralization", description: "Timed neutralization for safety." },
      { title: "Recovery Kit", description: "Take-home post-peel regimen." },
    ],
    duration: "30–45 minutes",
    recovery: "3–7 days peeling",
    faqs: [
      { q: "What strength is right for me?", a: "We match peel depth to your skin goals and lifestyle." },
      { q: "When can I wear makeup?", a: "Typically 24 hours after a superficial peel." },
    ],
    icon: Flame,
    category: "aesthetic",
  },
  {
    slug: "microneedling",
    title: "Microneedling & RF",
    shortDescription: "Collagen induction therapy with radiofrequency precision.",
    overview:
      "Microneedling stimulates the body's natural collagen production, while RF energy amplifies skin tightening and remodeling.",
    benefits: [
      "Stimulates collagen",
      "Reduces scarring",
      "Tightens skin",
      "Minimal downtime",
    ],
    steps: [
      { title: "Numbing", description: "30-minute topical anesthesia." },
      { title: "Treatment", description: "Controlled micro-injuries with RF energy." },
      { title: "Recovery Serum", description: "Growth factors applied immediately." },
      { title: "Series", description: "3 sessions, 4 weeks apart." },
    ],
    duration: "60 minutes",
    recovery: "1–3 days redness",
    faqs: [
      { q: "Is it painful?", a: "Topical numbing makes it well-tolerated." },
      { q: "When will I see results?", a: "Initial glow in days; collagen remodeling over 3 months." },
    ],
    icon: Layers,
    category: "aesthetic",
  },
  {
    slug: "facial-contouring",
    title: "Non-Surgical Contouring",
    shortDescription: "Sculpt and define without incisions or extended downtime.",
    overview:
      "Combining injectables, energy devices, and threads to sculpt the face with precision — no scalpel required.",
    benefits: [
      "No surgery required",
      "Immediate results",
      "Customizable",
      "Minimal downtime",
    ],
    steps: [
      { title: "3D Analysis", description: "Facial assessment from every angle." },
      { title: "Design Plan", description: "Multi-modality treatment plan." },
      { title: "Sculpting Session", description: "Combined techniques in one visit." },
      { title: "Refinement", description: "Follow-up adjustments." },
    ],
    duration: "60–90 minutes",
    recovery: "2–5 days",
    faqs: [
      { q: "Is this like a facelift?", a: "It achieves contouring effects without surgery, with shorter-lasting results." },
      { q: "How long do results last?", a: "12–24 months depending on modalities used." },
    ],
    icon: ScanFace,
    category: "aesthetic",
  },
  {
    slug: "anti-aging-programs",
    title: "Anti-Aging Programs",
    shortDescription: "Year-long preventative and restorative aesthetic memberships.",
    overview:
      "Membership-based programs combining treatments, devices, and at-home regimens for long-term beauty investment.",
    benefits: [
      "Personalized roadmap",
      "Quarterly assessments",
      "Member pricing",
      "Premium home regimens",
    ],
    steps: [
      { title: "Baseline Imaging", description: "Vectra 3D and skin analytics." },
      { title: "Annual Plan", description: "Treatments mapped across 12 months." },
      { title: "Monthly Care", description: "Treatments and refinements." },
      { title: "Annual Review", description: "Progress comparison and replanning." },
    ],
    duration: "Year-long program",
    faqs: [
      { q: "Is there a contract?", a: "Memberships are annual with quarterly review checkpoints." },
      { q: "Can I customize?", a: "Yes — every program is uniquely designed for the member." },
    ],
    icon: Hourglass,
    category: "aesthetic",
  },
];

export const allServices: Service[] = [...dentistryServices, ...aestheticServices];

export type Doctor = {
  slug: string;
  name: string;
  title: string;
  specialties: string[];
  bio: string;
  credentials: string[];
  experience: number;
  languages: string[];
  image: string;
};

export const doctors: Doctor[] = [
  {
    slug: "dr-amelia-laurent",
    name: "Dr. Amelia Laurent",
    title: "Founder & Lead Cosmetic Dentist",
    specialties: ["Cosmetic Dentistry", "Smile Design", "Veneers"],
    bio: "With over two decades of artistry in cosmetic dentistry, Dr. Laurent has crafted smiles for thousands of discerning patients, including diplomats, executives, and entertainers. Her work blends biomechanical precision with refined aesthetic sensibility.",
    credentials: [
      "DDS, Harvard School of Dental Medicine",
      "AACD Accredited Member",
      "Fellow, International College of Dentists",
    ],
    experience: 22,
    languages: ["English", "French", "Italian"],
    image: "/images/doctor-1.jpg",
  },
  {
    slug: "dr-marcus-chen",
    name: "Dr. Marcus Chen",
    title: "Implantology & Oral Surgery Director",
    specialties: ["Dental Implants", "Full-Mouth Reconstruction", "Bone Grafting"],
    bio: "Dr. Chen brings world-class expertise in advanced implant surgery, having lectured internationally on guided surgical techniques and immediate-load protocols.",
    credentials: [
      "DMD, University of Pennsylvania",
      "Diplomate, American Board of Oral Implantology",
      "Fellow, International Congress of Oral Implantologists",
    ],
    experience: 18,
    languages: ["English", "Mandarin", "Cantonese"],
    image: "/images/doctor-2.jpg",
  },
  {
    slug: "dr-sophia-reyes",
    name: "Dr. Sophia Reyes",
    title: "Medical Director, Aesthetic Medicine",
    specialties: ["Injectables", "Facial Contouring", "Anti-Aging"],
    bio: "Board-certified in dermatology and a master injector, Dr. Reyes is renowned for her conservative, expression-preserving approach to facial rejuvenation.",
    credentials: [
      "MD, Stanford University School of Medicine",
      "Board Certified Dermatologist",
      "Allergan Master Injector",
    ],
    experience: 15,
    languages: ["English", "Spanish", "Portuguese"],
    image: "/images/doctor-3.jpg",
  },
  {
    slug: "dr-julian-bauer",
    name: "Dr. Julian Bauer",
    title: "Laser & Skin Specialist",
    specialties: ["Laser Therapy", "Skin Rejuvenation", "Pigmentation"],
    bio: "Dr. Bauer has trained on every major laser platform and serves as a clinical consultant for several aesthetic device manufacturers. His expertise covers all Fitzpatrick skin types.",
    credentials: [
      "MD, Johns Hopkins University",
      "Fellow, American Society for Laser Medicine",
      "Sciton Clinical Trainer",
    ],
    experience: 14,
    languages: ["English", "German"],
    image: "/images/doctor-4.jpg",
  },
];

export type Testimonial = {
  id: string;
  name: string;
  location: string;
  service: string;
  rating: number;
  quote: string;
  hasVideo?: boolean;
  date: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Elena V.",
    location: "Los Angeles, CA",
    service: "Porcelain Veneers",
    rating: 5,
    quote:
      "Dr. Laurent transformed not just my smile, but my entire self-image. The artistry is unmatched — friends ask if I had work done, but it just looks like a better version of me.",
    hasVideo: true,
    date: "2024-09-18",
  },
  {
    id: "2",
    name: "Jonathan R.",
    location: "Manhattan, NY",
    service: "Dental Implants",
    rating: 5,
    quote:
      "I had been ashamed of my smile for fifteen years. Dr. Chen restored my confidence in three visits. The technology and care are beyond anything I expected.",
    date: "2024-08-04",
  },
  {
    id: "3",
    name: "Maya P.",
    location: "Beverly Hills, CA",
    service: "Botox & Fillers",
    rating: 5,
    quote:
      "Dr. Reyes has the rare gift of making you look refreshed, never frozen. I always leave looking like myself, just rested.",
    hasVideo: true,
    date: "2024-10-22",
  },
  {
    id: "4",
    name: "Priya K.",
    location: "San Francisco, CA",
    service: "Invisalign",
    rating: 5,
    quote:
      "The digital previews showed me exactly what my smile would look like. Twelve months later, the result is identical to the preview. Magical.",
    date: "2024-07-11",
  },
  {
    id: "5",
    name: "Daniel A.",
    location: "Newport Beach, CA",
    service: "Skin Rejuvenation",
    rating: 5,
    quote:
      "My skin has not looked this good since my twenties. The team designed a program that fits my schedule and my lifestyle. Worth every penny.",
    date: "2024-09-30",
  },
  {
    id: "6",
    name: "Aisha M.",
    location: "Pasadena, CA",
    service: "Smile Makeover",
    rating: 5,
    quote:
      "I cannot recommend Lumière highly enough. From the moment I walked in, I felt like a VIP. The results speak for themselves.",
    hasVideo: true,
    date: "2024-11-02",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Dental Health" | "Cosmetic Care" | "Recovery Tips" | "FAQ Education";
  author: string;
  date: string;
  readTime: number;
  image: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "art-of-smile-design",
    title: "The Art and Science of Smile Design",
    excerpt:
      "How master cosmetic dentists balance facial proportions, golden ratios, and personality to create truly bespoke smiles.",
    category: "Cosmetic Care",
    author: "Dr. Amelia Laurent",
    date: "2024-11-12",
    readTime: 6,
    image: "/images/blog-1.jpg",
  },
  {
    slug: "implant-recovery-guide",
    title: "Your Complete Implant Recovery Guide",
    excerpt:
      "Week-by-week expectations, nutrition tips, and warning signs to watch for during dental implant healing.",
    category: "Recovery Tips",
    author: "Dr. Marcus Chen",
    date: "2024-10-28",
    readTime: 8,
    image: "/images/blog-2.jpg",
  },
  {
    slug: "preventative-aging-thirties",
    title: "Preventative Aesthetics in Your Thirties",
    excerpt:
      "Why your thirties are the sweet spot for preventative treatments — and which interventions deliver the most long-term value.",
    category: "Cosmetic Care",
    author: "Dr. Sophia Reyes",
    date: "2024-10-14",
    readTime: 5,
    image: "/images/blog-3.jpg",
  },
  {
    slug: "oral-health-systemic",
    title: "Why Oral Health Is Whole-Body Health",
    excerpt:
      "The science linking periodontal disease to cardiovascular, neurological, and metabolic conditions.",
    category: "Dental Health",
    author: "Dr. Amelia Laurent",
    date: "2024-09-30",
    readTime: 7,
    image: "/images/blog-4.jpg",
  },
  {
    slug: "laser-fitzpatrick-myth",
    title: "Lasers and Darker Skin: Debunking the Myth",
    excerpt:
      "Modern laser platforms safely treat every Fitzpatrick skin type — here's what to look for in a provider.",
    category: "FAQ Education",
    author: "Dr. Julian Bauer",
    date: "2024-09-15",
    readTime: 6,
    image: "/images/blog-5.jpg",
  },
  {
    slug: "whitening-vs-veneers",
    title: "Whitening or Veneers: Which Is Right for You?",
    excerpt:
      "A candid comparison of the two most-requested cosmetic dental treatments — including longevity, cost, and reversibility.",
    category: "FAQ Education",
    author: "Dr. Amelia Laurent",
    date: "2024-08-22",
    readTime: 5,
    image: "/images/blog-6.jpg",
  },
];

export type GalleryCase = {
  id: string;
  treatment: string;
  category: "dentistry" | "aesthetic";
  beforeImage: string;
  afterImage: string;
  description: string;
  patientAge?: number;
  treatmentDuration?: string;
};

export const galleryCases: GalleryCase[] = [
  {
    id: "1",
    treatment: "Porcelain Veneers",
    category: "dentistry",
    beforeImage: "/images/case-1-before.jpg",
    afterImage: "/images/case-1-after.jpg",
    description: "Full upper-arch porcelain veneer transformation, 10 units.",
    patientAge: 42,
    treatmentDuration: "3 weeks",
  },
  {
    id: "2",
    treatment: "Dental Implants",
    category: "dentistry",
    beforeImage: "/images/case-2-before.jpg",
    afterImage: "/images/case-2-after.jpg",
    description: "Single anterior implant with custom crown.",
    patientAge: 58,
    treatmentDuration: "4 months",
  },
  {
    id: "3",
    treatment: "Botox & Fillers",
    category: "aesthetic",
    beforeImage: "/images/case-3-before.jpg",
    afterImage: "/images/case-3-after.jpg",
    description: "Conservative neuromodulator and lip enhancement.",
    patientAge: 36,
    treatmentDuration: "Same day",
  },
  {
    id: "4",
    treatment: "Invisalign",
    category: "dentistry",
    beforeImage: "/images/case-4-before.jpg",
    afterImage: "/images/case-4-after.jpg",
    description: "Comprehensive alignment correction, 14 months.",
    patientAge: 29,
    treatmentDuration: "14 months",
  },
  {
    id: "5",
    treatment: "Skin Rejuvenation",
    category: "aesthetic",
    beforeImage: "/images/case-5-before.jpg",
    afterImage: "/images/case-5-after.jpg",
    description: "Multi-modality skin rejuvenation series, 6 sessions.",
    patientAge: 45,
    treatmentDuration: "6 months",
  },
  {
    id: "6",
    treatment: "Smile Makeover",
    category: "dentistry",
    beforeImage: "/images/case-6-before.jpg",
    afterImage: "/images/case-6-after.jpg",
    description: "Complete cosmetic and restorative makeover.",
    patientAge: 51,
    treatmentDuration: "6 weeks",
  },
];

export type FAQ = { q: string; a: string };

export const generalFaqs: FAQ[] = [
  {
    q: "Do you accept insurance and offer financing?",
    a: "We work with most major PPO dental insurance plans and offer flexible financing through CareCredit and Cherry, with 0% APR options for qualifying patients.",
  },
  {
    q: "What makes Lumière different?",
    a: "Beyond clinical excellence, we offer a discreet, members-only environment with extended consultations, premium materials, and a no-rush philosophy.",
  },
  {
    q: "Can I combine dental and aesthetic treatments?",
    a: "Yes — many of our patients pursue integrated 'face & smile' plans coordinated between our dentistry and aesthetics teams.",
  },
  {
    q: "How do I book my first consultation?",
    a: "Schedule online, call us directly, or message us on WhatsApp. Initial consultations are 60 minutes and complimentary for new members.",
  },
  {
    q: "Is parking available?",
    a: "Yes — complimentary valet parking is available at our entrance for all appointments.",
  },
  {
    q: "Do you treat international patients?",
    a: "We welcome patients from around the world and offer concierge coordination for travel, accommodation, and treatment scheduling.",
  },
];

export const technologies = [
  { name: "iTero 5D Scanner", description: "Digital impressions with no goop." },
  { name: "Cone-Beam CT", description: "3D imaging for precision implant placement." },
  { name: "Sciton Joule X", description: "Premium platform for advanced laser therapy." },
  { name: "Vectra H2 Imaging", description: "3D facial analysis for aesthetic planning." },
  { name: "CEREC Same-Day Crowns", description: "Single-visit restorations crafted on-site." },
  { name: "Surgical Microscopy", description: "Magnification for endodontic precision." },
];

export const trustBadges = [
  { name: "AACD", label: "Accredited Member" },
  { name: "ABOI", label: "Board Certified Implants" },
  { name: "Forbes", label: "Featured Practice" },
  { name: "Allergan", label: "Master Injector" },
  { name: "Invisalign", label: "Diamond Plus Provider" },
];
