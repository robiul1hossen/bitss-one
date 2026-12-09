export const VOLUME_TIERS = [
  {
    id: "1000",
    label: "1,000 servers",
    minQty: 1000,
    partnerPct: 60,
    marginPct: 40,
  },
  {
    id: "3000",
    label: "3,000 servers",
    minQty: 3000,
    partnerPct: 50,
    marginPct: 50,
  },
  {
    id: "6000",
    label: "6,000 servers",
    minQty: 6000,
    partnerPct: 45,
    marginPct: 55,
  },
  {
    id: "10000",
    label: "10,000+ servers",
    minQty: 10000,
    partnerPct: 40,
    marginPct: 60,
  },
];

export const INDIVIDUAL_PLANS = [
  {
    id: "free",
    name: "Free",
    tagline: "Essential worry-free protection for small sites.",
    monthly: 0,
  },
  {
    id: "standard",
    name: "Standard",
    tagline: "Unlimited sites & total rule control.",
    monthly: 29.5,
  },
  {
    id: "standard-ssl",
    name: "Standard + SSL",
    tagline: "Standard power + hands-free SSL renewals.",
    monthly: 49.5,
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Real-time live defence for high-traffic apps.",
    monthly: 59.5,
    recommended: true,
  },
  {
    id: "premium-ssl",
    name: "Premium + SSL",
    tagline: "Ultimate all-in-one suite + automated SSL.",
    monthly: 79.5,
  },
];

export const ENTERPRISE_PLANS = [
  {
    id: "standard",
    name: "Standard",
    tagline: "Unlimited sites & total rule control.",
    tiers: { 1000: 17.7, 3000: 14.75, 6000: 13.28, 10000: 11.8 },
  },
  {
    id: "standard-ssl",
    name: "Standard + SSL",
    tagline: "Standard power + hands-free SSL renewals.",
    tiers: { 1000: 29.7, 3000: 24.75, 6000: 22.28, 10000: 19.8 },
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Real-time live defence for high-traffic apps.",
    recommended: true,
    tiers: { 1000: 35.7, 3000: 29.75, 6000: 26.78, 10000: 23.8 },
  },
  {
    id: "premium-ssl",
    name: "Premium + SSL",
    tagline: "Ultimate all-in-one suite + automated SSL.",
    tiers: { 1000: 47.7, 3000: 39.75, 6000: 35.78, 10000: 31.8 },
  },
];

export const FEATURE_ROWS = [
  {
    title: "Protected websites on your server",
    values: {
      free: { text: "Up to 2 websites" },
      standard: { text: "Unlimited" },
      "standard-ssl": { text: "Unlimited" },
      premium: { text: "Unlimited" },
      "premium-ssl": { text: "Unlimited" },
    },
  },
  {
    title: "Custom security rules tailored to your site",
    values: {
      free: { text: "Up to 5 rules" },
      standard: { text: "Unlimited" },
      "standard-ssl": { text: "Unlimited" },
      premium: { text: "Unlimited (Live)" },
      "premium-ssl": { text: "Unlimited (Live)" },
    },
  },
  {
    title: "Security Modes (Strict, Balanced, Relaxed) & Smart Whitelisting",
    values: {
      free: { text: "Balanced only" },
      standard: { check: true, text: "All 3 + Exceptions" },
      "standard-ssl": { check: true, text: "All 3 + Exceptions" },
      premium: { check: true, text: "All 3 + Exceptions" },
      "premium-ssl": { check: true, text: "All 3 + Exceptions" },
    },
  },
  {
    title: "24/7 Hack Shield",
    detail: "(SQL injection, malicious scripts & file theft)",
    values: {
      free: true,
      standard: true,
      "standard-ssl": true,
      premium: true,
      "premium-ssl": true,
    },
  },
  {
    title: "SMTP Email Guard to stop mail server spam & hijacking",
    values: {
      free: true,
      standard: true,
      "standard-ssl": true,
      premium: true,
      "premium-ssl": true,
    },
  },
  {
    title: "Deep Malware Scanner",
    detail: "(scans inside ZIP & compressed files)",
    values: {
      free: true,
      standard: true,
      "standard-ssl": true,
      premium: true,
      "premium-ssl": true,
    },
  },
  {
    title: "Brute-Force Login Lock, 2FA & IP-Locked Admin",
    detail: "(Dashboard & SSH)",
    values: {
      free: true,
      standard: true,
      "standard-ssl": true,
      premium: true,
      "premium-ssl": true,
    },
  },
  {
    title: "Anti-Flood Guard + Instant Block or Silent Monitor mode",
    values: {
      free: true,
      standard: true,
      "standard-ssl": true,
      premium: true,
      "premium-ssl": true,
    },
  },
  {
    title: "HTTPS on your server + SSL expiry alerts & Live Attack Reports",
    values: {
      free: true,
      standard: true,
      "standard-ssl": true,
      premium: true,
      "premium-ssl": true,
    },
  },
  {
    title: "Plesk & Barebone ready",
    detail: "— works even offline with no internet",
    values: {
      free: true,
      standard: true,
      "standard-ssl": true,
      premium: true,
      "premium-ssl": true,
    },
  },
  {
    title: "WAP Internal Firewall Server Access Protection",
    values: {
      free: false,
      standard: true,
      "standard-ssl": true,
      premium: true,
      "premium-ssl": true,
    },
  },
  {
    title: "Hands-Free Threat Updates",
    detail: "automatically delivered by BITSS",
    values: {
      free: false,
      standard: { check: true, text: "Auto" },
      "standard-ssl": { check: true, text: "Auto" },
      premium: { check: true, text: "Live Traffic" },
      "premium-ssl": { check: true, text: "Live Traffic" },
    },
  },
  {
    title: "Live-Traffic Filtering & Auto-Block Known Hackers / Proxies",
    values: {
      free: false,
      standard: false,
      "standard-ssl": false,
      premium: true,
      "premium-ssl": true,
    },
  },
  {
    title: "Invisible Bot Shield + Smart Traffic Limits",
    detail: "(country, user, site)",
    values: {
      free: false,
      standard: false,
      "standard-ssl": false,
      premium: true,
      "premium-ssl": true,
    },
  },
  {
    title: "App & API Fortress + Fake Sign-Up Blocker",
    detail: "(spam/disposable email)",
    values: {
      free: false,
      standard: false,
      "standard-ssl": false,
      premium: true,
      "premium-ssl": true,
    },
  },
  {
    title: "Custom Log Retention",
    detail: "+ automatic product upgrades",
    values: {
      free: false,
      standard: false,
      "standard-ssl": false,
      premium: true,
      "premium-ssl": true,
    },
  },
  {
    title: "100% Hands-Free SSL Renewals",
    detail: "+ custom renewal schedules per site",
    values: {
      free: false,
      standard: false,
      "standard-ssl": true,
      premium: false,
      "premium-ssl": true,
    },
  },
];

export const TERMS = [
  { id: "1", label: "1 month", months: 1, discount: 0 },
  { id: "6", label: "6 months", months: 6, discount: 0 },
  { id: "12", label: "12 months", months: 12, discount: 0.1 },
];
