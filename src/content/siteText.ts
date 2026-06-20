export type SiteTextField = {
  key: string;
  label: string;
  default: string;
  multiline?: boolean;
  hint?: string;
  /** 'image' renders a URL input with a live thumbnail preview in the editor. */
  kind?: "text" | "image";
};
export type SiteTextGroup = {
  id: string;
  label: string;
  fields: SiteTextField[];
};

export const SITE_TEXT_GROUPS: SiteTextGroup[] = [
  {
    id: "nav",
    label: "Navigation",
    fields: [
      { key: "nav.brand", label: "Brand name", default: "Juxtapose Skin" },
      {
        key: "nav.cta",
        label: "Header button",
        default: "Book Now",
        hint: "This change won't be visible while the editor is open — the header button becomes the “Close editor” button. Save and close the editor to see it.",
      },
    ],
  },
  {
    id: "hero",
    label: "Hero",
    fields: [
      {
        key: "hero.eyebrow",
        label: "Eyebrow",
        default: "Skin & Beauty Studio",
      },
      {
        key: "hero.heading1",
        label: "Heading, line 1",
        default: "Skin is the",
      },
      {
        key: "hero.heading2",
        label: "Heading, line 2 (italic)",
        default: "canvas.",
      },
      {
        key: "hero.subhead",
        label: "Subheading",
        default:
          "Bespoke facials. Advanced skin therapy. An artist's eye for the woman who refuses to blend in.",
        multiline: true,
      },
      {
        key: "hero.ctaPrimary",
        label: "Primary button",
        default: "Book a Session",
      },
      {
        key: "hero.ctaSecondary",
        label: "Secondary button",
        default: "View Services",
      },
      {
        key: "hero.tagLeft",
        label: "Footer tag, left",
        default: "Est. Studio",
      },
      {
        key: "hero.tagRight",
        label: "Footer tag, right",
        default: "Private Studio",
      },
      { key: "hero.scrollLabel", label: "Scroll label", default: "Scroll" },
    ],
  },
  {
    id: "philosophy",
    label: "Philosophy",
    fields: [
      { key: "philosophy.eyebrow", label: "Eyebrow", default: "Philosophy" },
      {
        key: "philosophy.heading1",
        label: "Heading, line 1",
        default: "Esthetics is not a routine.",
      },
      {
        key: "philosophy.heading2",
        label: "Heading, line 2",
        default:
          "It's a craft, practiced with precision, patience, and an artist's hand.",
        multiline: true,
      },
      {
        key: "philosophy.principle1Title",
        label: "Principle 1 — title",
        default: "Listen first",
      },
      {
        key: "philosophy.principle1Desc",
        label: "Principle 1 — description",
        default: "Every session begins with your skin’s story.",
        multiline: true,
      },
      {
        key: "philosophy.principle2Title",
        label: "Principle 2 — title",
        default: "Work in silence",
      },
      {
        key: "philosophy.principle2Desc",
        label: "Principle 2 — description",
        default: "No rush or noise, just focused, deliberate hands.",
        multiline: true,
      },
      {
        key: "philosophy.principle3Title",
        label: "Principle 3 — title",
        default: "Reveal, don’t mask",
      },
      {
        key: "philosophy.principle3Desc",
        label: "Principle 3 — description",
        default: "The goal is skin that needs less covering up.",
        multiline: true,
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    fields: [
      { key: "services.eyebrow", label: "Eyebrow", default: "Services" },
      {
        key: "services.heading",
        label: "Heading",
        default: "The treatment menu",
      },
      {
        key: "services.description",
        label: "Description",
        default:
          "Each service is tailored in-session. Pricing reflects a starting point, not a ceiling on care.",
        multiline: true,
      },
    ],
  },
  {
    id: "about",
    label: "About",
    fields: [
      { key: "about.eyebrow", label: "Eyebrow", default: "The Artist" },
      {
        key: "about.heading1",
        label: "Heading, line 1",
        default: "Hands that",
      },
      {
        key: "about.heading2",
        label: "Heading, line 2 (italic)",
        default: "know skin.",
      },
      {
        key: "about.paragraph",
        label: "Paragraph",
        default:
          "Every great result starts with restraint — knowing exactly when to push and when to let the skin breathe. That balance, built over a decade of practice, is the quiet signature behind every treatment here.",
        multiline: true,
      },
      {
        key: "about.credential1",
        label: "Credential 1",
        default: "Licensed Master Esthetician",
      },
      {
        key: "about.credential2",
        label: "Credential 2",
        default: "Advanced Chemical Peel Certification",
      },
      {
        key: "about.credential3",
        label: "Credential 3",
        default: "Microneedling & Radiofrequency Certified",
      },
      {
        key: "about.credential4",
        label: "Credential 4",
        default: "10+ years in clinical & luxury skincare",
      },
      {
        key: "about.portraitTitle",
        label: "Portrait caption title",
        default: "Studio Portrait",
      },
      {
        key: "about.portraitCaption",
        label: "Portrait caption subtext",
        default: "Placeholder — swap for her photo",
      },
      {
        key: "about.portrait",
        label: "Portrait image",
        default: "",
        kind: "image",
        hint: "Paste an image URL to replace the placeholder. Leave blank for the default.",
      },
    ],
  },
  {
    id: "gallery",
    label: "Gallery",
    fields: [
      { key: "gallery.eyebrow", label: "Eyebrow", default: "Gallery" },
      { key: "gallery.heading", label: "Heading", default: "A closer look." },
      { key: "gallery.item1", label: "Image label 1", default: "Studio Space" },
      {
        key: "gallery.image1",
        label: "Image URL 1",
        default: "",
        kind: "image",
      },
      {
        key: "gallery.item2",
        label: "Image label 2",
        default: "Treatment Detail",
      },
      {
        key: "gallery.image2",
        label: "Image URL 2",
        default: "",
        kind: "image",
      },
      {
        key: "gallery.item3",
        label: "Image label 3",
        default: "Before & After",
      },
      {
        key: "gallery.image3",
        label: "Image URL 3",
        default: "",
        kind: "image",
      },
      { key: "gallery.item4", label: "Image label 4", default: "Product Edit" },
      {
        key: "gallery.image4",
        label: "Image URL 4",
        default: "",
        kind: "image",
      },
      { key: "gallery.item5", label: "Image label 5", default: "In Session" },
      {
        key: "gallery.image5",
        label: "Image URL 5",
        default: "",
        kind: "image",
      },
      {
        key: "gallery.item6",
        label: "Image label 6",
        default: "Texture & Tools",
      },
      {
        key: "gallery.image6",
        label: "Image URL 6",
        default: "",
        kind: "image",
      },
    ],
  },
  {
    id: "testimonials",
    label: "Testimonials",
    fields: [
      {
        key: "testimonials.eyebrow",
        label: "Eyebrow",
        default: "In their words",
      },
      {
        key: "testimonials.heading",
        label: "Heading",
        default: "Worth every penny.",
      },
      {
        key: "testimonials.quote1",
        label: "Quote 1",
        default:
          "I’ve never left a facial looking like I just won an award. She doesn’t just treat skin, she sculpts confidence.",
        multiline: true,
      },
      {
        key: "testimonials.name1",
        label: "Quote 1 — name",
        default: "Mara D.",
      },
      {
        key: "testimonials.role1",
        label: "Quote 1 — role",
        default: "Client since 2021",
      },
      {
        key: "testimonials.quote2",
        label: "Quote 2",
        default:
          "The studio feels like a private gallery. The work feels like art. My skin has never looked this alive.",
        multiline: true,
      },
      {
        key: "testimonials.name2",
        label: "Quote 2 — name",
        default: "Priya S.",
      },
      {
        key: "testimonials.role2",
        label: "Quote 2 — role",
        default: "Bridal client",
      },
      {
        key: "testimonials.quote3",
        label: "Quote 3",
        default:
          "Precise, intuitive, and completely obsessed with getting it right. Worth every minute, every penny.",
        multiline: true,
      },
      {
        key: "testimonials.name3",
        label: "Quote 3 — name",
        default: "Lena K.",
      },
      {
        key: "testimonials.role3",
        label: "Quote 3 — role",
        default: "Monthly regular",
      },
    ],
  },
  {
    id: "booking",
    label: "Booking",
    fields: [
      {
        key: "booking.marquee",
        label: "Marquee text",
        default: "Book Now — Limited Spots",
      },
      {
        key: "booking.heading1",
        label: "Heading, line 1",
        default: "Ready to",
      },
      {
        key: "booking.heading2",
        label: "Heading, line 2 (italic)",
        default: "glow?",
      },
      {
        key: "booking.paragraph",
        label: "Paragraph",
        default:
          "Spots are limited and sessions are by appointment only. Reach out and let's design a treatment plan around your skin.",
        multiline: true,
      },
      {
        key: "booking.cta",
        label: "Button text",
        default: "Book Your Session",
      },
      {
        key: "booking.email",
        label: "Contact email",
        default: "hello@example.com",
      },
      {
        key: "booking.studioValue",
        label: "Studio location",
        default: "By appointment, private location",
      },
      {
        key: "booking.hoursValue",
        label: "Hours",
        default: "Tue – Sat, 10am – 6pm",
      },
    ],
  },
  {
    id: "footer",
    label: "Footer",
    fields: [
      {
        key: "footer.copyName",
        label: "Copyright name",
        default: "Juxtapose Skin Studio",
      },
    ],
  },
];

export const SITE_TEXT_DEFAULTS: Record<string, string> = Object.fromEntries(
  SITE_TEXT_GROUPS.flatMap((g) => g.fields.map((f) => [f.key, f.default])),
);
