// Page-wise title & description. Add a new page here and it is picked up automatically.
export interface SeoData {
  title: string;
  description: string;
}

const SITE = "Wedlock";

export const DEFAULT_SEO: SeoData = {
  title: "Best Matrimonial Sites in Australia | Indian Matrimonial Sites",
  description:
    "Explore trusted Indian matrimonial sites in Australia with Wedlock. Discover genuine profiles, meaningful matches and community-based matchmaking. Join free today!",
};

export const SEO_BY_PATH: Record<string, SeoData> = {
  "/": DEFAULT_SEO,
  "/about-us": { title: `About Us | ${SITE}`, description: "Know about Wedlock, a trusted matrimonial platform for the Indian community in Australia." },
  "/mission": { title: `Our Mission | ${SITE}`, description: "Our mission is to help Indian singles in Australia find genuine, lasting relationships." },
  "/plan": { title: `Membership Plans | ${SITE}`, description: "Compare the Standard, Premium and Exclusive plans on Wedlock." },
  "/subscription-tiers": { title: `Compare Plans | ${SITE}`, description: "See what each Wedlock subscription tier includes." },
  "/services": { title: `Our Services | ${SITE}`, description: "Explore the matchmaking services offered by Wedlock." },
  "/exclusive": { title: `Exclusive Matching | ${SITE}`, description: "Premium, hand-picked matchmaking with the Wedlock Exclusive plan." },
  "/faqs": { title: `FAQs | ${SITE}`, description: "Answers to common questions about Wedlock." },
  "/contact-us": { title: `Contact Us | ${SITE}`, description: "Get in touch with the Wedlock support team." },
  "/help": { title: `Help Centre | ${SITE}`, description: "Help and support for using Wedlock." },
  "/advice": { title: `Dating & Marriage Advice | ${SITE}`, description: "Advice for finding and building a lasting relationship." },
  "/safety": { title: `Safety Tips | ${SITE}`, description: "Stay safe while meeting people on Wedlock." },
  "/privacy-policy": { title: `Privacy Policy | ${SITE}`, description: "How Wedlock collects, uses and protects your data." },
  "/terms-conditions": { title: `Terms & Conditions | ${SITE}`, description: "Terms of using Wedlock." },
  "/cookies-policy": { title: `Cookies Policy | ${SITE}`, description: "How Wedlock uses cookies." },
  "/community-guidelines": { title: `Community Guidelines | ${SITE}`, description: "Rules that keep the Wedlock community respectful and safe." },
  "/child-safety-policy": { title: `Child Safety Policy | ${SITE}`, description: "Wedlock's child safety standards." },
  "/login": { title: `Login | ${SITE}`, description: "Log in to your Wedlock account." },
};

// Private / account pages: shown with the default text but hidden from search engines.
export const NOINDEX_PREFIXES = [
  "/login", "/user-dashboard", "/profile", "/chat", "/chats", "/register", "/questions",
  "/create-password", "/forgot-password", "/change-password", "/verification",
  "/verify-otp", "/photoupload", "/personal-details", "/location-details",
  "/other-details", "/qualification-details", "/success", "/sucessfull",
  "/Payment-Success", "/cancel", "/suspended", "/delete-account",
];
