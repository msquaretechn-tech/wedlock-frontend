// Page-wise title, description & keywords. Add a new page here and it is picked up automatically.
// Source: "Meta Tags.docx". `h1` is kept for reference (the heading to use on that page).
export interface SeoData {
  title: string;
  description: string;
  keywords?: string;
  h1?: string;
  ogImage?: string;
  siteName?: string;
}

export const DEFAULT_SEO: SeoData = {
  title: "Wedlock — Matrimony in Australia, Built for Marriage",
  description: "An Australian matrimonial platform for people serious about marriage. Every community and faith. Free to join, no sales calls.",
  keywords: "Best Matrimonial Sites, Indian Matrimonial Sites, Best Matrimonial Sites Australia",
  h1: "Best Matrimonial Sites - Find Your Life Partner with Wedlock",
  ogImage: "https://wedlock.com.au/og-home.jpeg",
  siteName: "Wedlock",
};

export const SEO_BY_PATH: Record<string, SeoData> = {
  "/": DEFAULT_SEO,
  "/services": {
    title: "How Wedlock Works — Matrimony Without the Guesswork",
    description: "Create a profile, set what matters to you, and see who is there. Filter by community, religion, education, profession and location.",
    keywords: "Online Matrimony Sites, Indian Matrimony Australia, Marriage Bureau Australia",
    h1: "Matrimonial Services in Australia",
    ogImage: "https://wedlock.com.au/og-services.jpeg",
    siteName: "Wedlock",
  },
  "/about-us": {
    title: "About Wedlock — An Australian Matrimonial Platform",
    description: "Who we are, why we built Wedlock, and what we think marriage-focused matchmaking should look like in Australia today.",
    h1: "About Wedlock – Connecting Hearts Across Australia",
    ogImage: "https://wedlock.com.au/og-about.jpeg",
    siteName: "About Us",
  },
  "/mission": {
    title: "Our Mission | Online Matchmaking in Australia",
    description: "Discover Wedlock's mission to make Indian matrimony in Australia more meaningful by helping individuals find compatible life partners through genuine connections.",
    h1: "Our Mission – Connecting Hearts Through Trusted Matrimony Sites in Australia",
  },
  "/advice": {
    title: "Wedlock Advice — Practical Help for Finding a Match",
    description: "Practical guidance on building your profile, involving family, meeting safely, and working out whether someone is right for you.",
    h1: "Matrimonial Advice – Helpful Guidance for Finding Your Life Partner",
    ogImage: "https://wedlock.com.au/og-advice.jpeg",
    siteName: "Advice",
  },
  "/subscription-tiers": {
    title: "Wedlock Plans and Pricing — Free, Premium, Exclusive",
    description: "Start free. Premium is A$14.99 a month for unlimited messaging and advanced filters. No contract, and no sales calls, ever.",
    h1: "Matrimonial Membership Plans & Pricing in Australia",
    ogImage: "https://wedlock.com.au/og-plans.jpeg",
    siteName: "Wedlock Plans",
  },
  "/contact-us": {
    title: "Contact Wedlock — Speak to Our Melbourne-Based Team",
    description: "Questions about your profile, a plan or a payment? Call 1300 933 562 or send us an email, and a person in Australia will reply.",
    h1: "Contact Wedlock – We're Here to Help",
    ogImage: "https://wedlock.com.au/og-contact.jpeg",
    siteName: "Contact Us",
  },
  "/safety": {
    title: "Your Safety on Wedlock — How We Protect Our Members",
    description: "How we keep Wedlock safe: what we never share, how contact between members works, and how to report anyone who makes you uncomfortable.",
    h1: "Your Safety Matters – Safe and Secure Matrimony with Wedlock",
    ogImage: "https://wedlock.com.au/og-safety.jpeg",
    siteName: "Safety",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Data Protection & Privacy",
    description: "Read Wedlock's Privacy Policy to understand how we collect, use, store and protect your personal information when using our matrimonial platform in Australia.",
    h1: "Privacy Policy – Wedlock Australia",
  },
  "/terms-conditions": {
    title: "Terms & Conditions | Wedlock Matrimonial Platform Australia",
    description: "Read Wedlock's Terms and Conditions to understand the rules, user responsibilities, membership policies and guidelines for using our matrimonial platform in Australia.",
    h1: "Terms and Conditions – Wedlock Australia",
  },
  "/cookies-policy": {
    title: "Cookies Policy | Website Privacy & Cookies",
    description: "Learn how Wedlock uses cookies and tracking technologies to improve website functionality, enhance user experience and manage privacy preferences on our platform.",
    h1: "Cookies Policy – Wedlock Australia",
  },
  "/community-guidelines": {
    title: "Community Guidelines | Safe Matrimonial Community",
    description: "Explore Wedlock's community guidelines to understand user responsibilities, respectful behaviour, genuine profiles and safe interactions on our matrimonial platform in Australia.",
    h1: "Community Guidelines – Building a Respectful Matrimonial Community",
  },
  "/help": {
    title: "Help & Support | Wedlock Matrimonial Platform Australia",
    description: "Need help with Wedlock? Find assistance with your matrimonial account, membership plans, profile management and other questions about our platform in Australia.",
    h1: "Wedlock Help & Support – We're Here to Assist You",
  },
  "/blogs": {
    title: "The Wedlock Blog — On Marriage, Family and Community",
    description: "Stories and thinking on marriage, family and community in Australia today, written by the team behind Wedlock.",
    h1: "Matrimonial Blogs – Marriage Tips, Relationship Advice & Matchmaking Insights",
    ogImage: "https://wedlock.com.au/og-blogs.jpeg",
    siteName: "Matrimonial Blog",
  },
  "/faqs": {
    title: "Wedlock FAQs — Plans, Privacy, Safety and Payments",
    description: "Answers to what members ask most: how matching works, what each plan includes, joining from overseas, payments and refunds.",
    h1: "Matrimonial Questions & Answers – Helpful Guidance for Finding Your Life Partner",
    ogImage: "https://wedlock.com.au/og-faqs.jpeg",
    siteName: "FAQs",
  },
  "/plan": {
    title: "Membership Plans | Wedlock",
    description: "Compare the Standard, Premium and Exclusive plans on Wedlock.",
  },
  "/exclusive": {
    title: "Exclusive Matching | Wedlock",
    description: "Premium, hand-picked matchmaking with the Wedlock Exclusive plan.",
  },
  "/child-safety-policy": {
    title: "Child Safety Policy | Wedlock",
    description: "Wedlock's child safety standards.",
  },
  "/login": {
    title: "Login | Wedlock",
    description: "Log in to your Wedlock account.",
  },
};

// Private / account pages: shown with the default text but hidden from search engines.
export const NOINDEX_PREFIXES = [
  "/login", "/user-dashboard", "/profile", "/chat", "/chats", "/register", "/questions",
  "/create-password", "/forgot-password", "/change-password", "/verification",
  "/verify-otp", "/photoupload", "/personal-details", "/location-details",
  "/other-details", "/qualification-details", "/success", "/sucessfull",
  "/Payment-Success", "/cancel", "/suspended", "/delete-account",
];
