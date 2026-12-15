import type { ReactNode } from "react";
import Link from "next/link";

import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Landmark,
  Wallet,
  Clock3,
  Scale,
  ArrowRight,
  ArrowDown,
  ExternalLink,
  Mail,
  Search,
  LockKeyhole,
  CircleDollarSign,
  ChartCandlestick,
  Ban,
  CreditCard,
  Globe2,
  FolderOpen,
  ListChecks,
  Info,
  BookOpen,
  Gavel,
  Building2,
} from "lucide-react";

import ArticleLayout from "@/app/components/editorial/ArticleLayout";

import {
  ArticleSection,
  SubHeading,
  Paragraph,
  Strong,
  Note,
  FAQItem,
} from "@/app/components/editorial/ArticleComponents";

import {
  createArticleMetadata,
  ArticleStructuredData,
  type ArticleSEOConfig,
} from "@/app/components/editorial/ArticleSEO";

import ComplaintTemplate from "@/app/components/editorial/ComplaintTemplate";

/* =========================================================
   ARTICLE CONFIGURATION
========================================================= */

export const revalidate = 3600;

const SLUG = "how-to-file-forex-broker-complaint";

const HERO_IMAGE =
  "/articles/how-to-file-forex-broker-complaint.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF = "/en/learn-trading";

const ARTICLE = {
  title:
    "How to File a Complaint Against a Forex Broker",

  seoTitle:
    "How to File a Forex Broker Complaint",

  shortTitle:
    "Forex Broker Complaints",

  titleMain:
    "How to File a Complaint Against",

  titleHighlight:
    "a Forex Broker",

  description:
    "Learn how to file a complaint against a forex broker, resolve withdrawal disputes, report forex scams and escalate complaints to financial regulators worldwide, with official complaint links and ready-to-copy templates.",

  subcategory: CATEGORY,

  articleType:
    "Forex Broker Complaints and Investor Protection Guide",

  breadcrumb:
    "Forex Broker Complaints",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-15",

  modified:
    "2026-12-15",

  heroAlt:
    "Forex broker complaint procedures, financial regulatory authorities, legal documents and international investor protection",

  heroCaption:
    "A practical international guide to filing forex broker complaints, resolving financial disputes and reporting suspected investment fraud.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  licenses: "/en/licenses",

  licenseSearch: "/en/licenses#license-search",

  verifyLicense:
    "/en/articles/how-to-verify-forex-broker-license",

  scamBrokers:
    "/en/articles/how-to-detect-scam-brokers",

  withdrawals:
    "/en/articles/how-to-withdraw-money-from-trading-account",

  compare: "/en/compare",

  brokers: "/en/brokers",

  fca: "/en/licenses/fca",

  asic: "/en/licenses/asic",

  cysec: "/en/licenses/cysec",

  fsa: "/en/licenses/fsa",

  fsca: "/en/licenses/fsca",

  scb: "/en/licenses/scb",
};

/* =========================================================
   OFFICIAL REGULATORY SOURCES
========================================================= */

const OFFICIAL = {
  /* United Kingdom */

  fca:
    "https://www.fca.org.uk/consumers/how-complain",

  fos:
    "https://www.financial-ombudsman.org.uk/",

  /* Australia */

  asic:
    "https://www.asic.gov.au/about-asic/contact-us/reporting-misconduct-to-asic/disputes-with-financial-firms",

  afca:
    "https://www.afca.org.au/",

  /* Cyprus */

  cysec:
    "https://www.cysec.gov.cy/en-GB/investor-protection/how-to-complain/",

  cyprusOmbudsman:
    "https://www.financialombudsman.gov.cy/",

  /* Malaysia */

  malaysia:
    "https://www.sc.com.my/investor-empowerment/lodge-a-complaint-whistleblowing/capital-market-service-related-complaints",

  fmos:
    "https://www.fmos.org.my/",

  /* Indonesia */

  ojk:
    "https://kontak157.ojk.go.id/",

  bankIndonesia:
    "https://www.bi.go.id/en/layanan/pengaduan-konsumen/default.aspx",

  /* Thailand */

  thailand:
    "https://www.sec.or.th/EN/pages/aboutus/seccomplaint.aspx",

  thailandForm:
    "https://web-complaintcenter.sec.or.th/complaint-center",

  /* Singapore */

  singapore:
    "https://www.mas.gov.sg/consumerfeedback-form/",

  fidrec:
    "https://www.fidrec.com.sg/",

  singaporeDisputes:
    "https://www.moneysense.gov.sg/resolving-a-dispute-with-a-financial-institution/",

  /* Vietnam */

  vietnam:
    "https://ssc.gov.vn/webcenter/portal/ssc/pages_r/m/introduction/contact",

  /* Philippines */

  philippines:
    "https://www.sec.gov.ph/investor-education-and-information/advisories/",

  philippinesReporting:
    "https://imessagemo.sec.gov.ph/",

  /* South Africa */

  southAfrica:
    "https://www.fsca.co.za/Consumers/",

  southAfricaOmbud:
    "https://www.fsca.co.za/FAQs/",

  /* Kenya */

  kenya:
    "https://www.cma.or.ke/complaints-procedure/",

  /* Nigeria */

  nigeria:
    "https://sec.gov.ng/enforcements/information-for-harmed-investors/",

  nigeriaForex:
    "https://sec.gov.ng/for-investors/keep-track-of-circulars/public-notice-online-retail-foreign-exchange-forex-trading/",

  nigeriaReport:
    "https://www.sec.gov.ng/for-investors/whistleblowing/",

  /* Ghana */

  ghana:
    "https://sec.gov.gh/complaint/",

  ghanaFAQ:
    "https://sec.gov.gh/frequently-asked-questions/",

  /* International and Offshore Regulators */

  seychelles:
    "https://fsaseychelles.sc/complaint-handling",

  mauritius:
    "https://www.fscmauritius.org/media-corner/consumer-protection/complaints-handling",

  bahamas:
    "https://scb.gov.bs/complaints/",

  bvi:
    "https://www.bvifsc.vg/contact-us",

  /* Fraud Prevention */

  scamReport:
    "https://www.fca.org.uk/consumers/report-scam",

  recoveryScams:
    "https://www.fca.org.uk/consumers/recovery-room-scams",
};

/* =========================================================
   REGULATOR DATA
========================================================= */

type Regulator = {
  id: string;
  flag: string;
  code: string;
  name: string;
  country: string;

  group:
    | "major"
    | "asia"
    | "africa"
    | "international";

  responseTime: string;
  disputeBody: string;
  description: string;
  limitation: string;

  officialUrl: string;
  officialLabel?: string;

  licenseHref?: string;

  escalationUrl?: string;
  escalationLabel?: string;
};

const REGULATORS: Regulator[] = [

  /* =====================================================
     UNITED KINGDOM, AUSTRALIA AND CYPRUS
  ===================================================== */

  {
    id: "fca",

    flag: "🇬🇧",

    code: "FCA",

    name: "Financial Conduct Authority",

    country: "United Kingdom",

    group: "major",

    responseTime: "Usually 8 weeks",

    disputeBody: "Financial Ombudsman Service",

    description:
      "Submit a formal written complaint to the UK-regulated financial firm first. If the complaint remains unresolved or the applicable response period expires, eligible customers may refer their dispute to the Financial Ombudsman Service.",

    limitation:
      "The general eight-week response period has exceptions. Complaints must usually be referred to the Ombudsman within six months of the firm's final response.",

    officialUrl: OFFICIAL.fca,

    licenseHref: LINKS.fca,

    escalationUrl: OFFICIAL.fos,

    escalationLabel: "Financial Ombudsman",
  },

  {
    id: "asic",

    flag: "🇦🇺",

    code: "ASIC",

    name: "Australian Securities and Investments Commission",

    country: "Australia",

    group: "major",

    responseTime: "Depends on complaint type",

    disputeBody: "AFCA",

    description:
      "Use the broker's internal dispute resolution procedure first. If the matter remains unresolved, eligible customers may lodge a complaint with the Australian Financial Complaints Authority, provided the firm and dispute fall within its jurisdiction.",

    limitation:
      "Reporting misconduct to ASIC is different from pursuing individual compensation. ASIC does not generally resolve individual contractual disputes.",

    officialUrl: OFFICIAL.asic,

    licenseHref: LINKS.asic,

    escalationUrl: OFFICIAL.afca,

    escalationLabel: "File with AFCA",
  },

  {
    id: "cysec",

    flag: "🇨🇾",

    code: "CySEC",

    name: "Cyprus Securities and Exchange Commission",

    country: "Cyprus",

    group: "major",

    responseTime: "Usually 2 months",

    disputeBody: "Financial Ombudsman",

    description:
      "Submit a complaint to the Cyprus Investment Firm and obtain its complaint reference number. The firm's complaint procedure generally requires acknowledgement within five days and a response within two months, potentially extended to three months under applicable conditions.",

    limitation:
      "CySEC does not adjudicate individual compensation claims. Check the Cyprus Financial Ombudsman's eligibility requirements and filing deadlines.",

    officialUrl: OFFICIAL.cysec,

    licenseHref: LINKS.cysec,

    escalationUrl: OFFICIAL.cyprusOmbudsman,

    escalationLabel: "Financial Ombudsman",
  },

  /* =====================================================
     SOUTHEAST ASIA
  ===================================================== */

  {
    id: "ojk",

    flag: "🇮🇩",

    code: "OJK",

    name: "Indonesia Financial Services Authority",

    country: "Indonesia",

    group: "asia",

    responseTime: "Depends on the product",

    disputeBody: "APPK / LAPS SJK / Bank Indonesia",

    description:
      "For financial services falling within OJK's jurisdiction, submit a complaint through its consumer protection channels after contacting the provider. Eligible disputes may also be referred to LAPS SJK. Foreign exchange derivatives within Bank Indonesia's jurisdiction require the appropriate Bank Indonesia complaint procedure.",

    limitation:
      "Indonesia transferred certain financial derivatives oversight responsibilities from Bappebti to OJK and Bank Indonesia in January 2025. Identify the product and responsible authority before filing.",

    officialUrl: OFFICIAL.ojk,

    officialLabel: "OJK Complaint Portal",

    escalationUrl: OFFICIAL.bankIndonesia,

    escalationLabel: "Bank Indonesia",
  },

  {
    id: "sc-malaysia",

    flag: "🇲🇾",

    code: "SC",

    name: "Securities Commission Malaysia",

    country: "Malaysia",

    group: "asia",

    responseTime: "Applicable complaint rules",

    disputeBody: "FMOS",

    description:
      "Contact the financial service provider before escalating an unresolved dispute. Securities Commission Malaysia accepts complaints involving capital market services within its jurisdiction. Eligible financial consumers may seek independent dispute resolution through the Financial Markets Ombudsman Service.",

    limitation:
      "FMOS eligibility depends on the institution, financial product, claim type and applicable limits. An offshore forex broker is not automatically covered.",

    officialUrl: OFFICIAL.malaysia,

    escalationUrl: OFFICIAL.fmos,

    escalationLabel: "File with FMOS",
  },

  {
    id: "sec-thailand",

    flag: "🇹🇭",

    code: "SEC",

    name: "Securities and Exchange Commission Thailand",

    country: "Thailand",

    group: "asia",

    responseTime: "Depends on the complaint",

    disputeBody: "SEC Complaint Center",

    description:
      "Thailand's SEC accepts complaints and reports involving securities and derivatives activities within its jurisdiction. Provide relevant transaction records, correspondence and details of the financial service provider.",

    limitation:
      "Foreign exchange and payment-related matters may fall under different authorities, including the Bank of Thailand. Regulatory complaints do not automatically result in compensation.",

    officialUrl: OFFICIAL.thailand,

    escalationUrl: OFFICIAL.thailandForm,

    escalationLabel: "Complaint Center",
  },

  {
    id: "mas",

    flag: "🇸🇬",

    code: "MAS",

    name: "Monetary Authority of Singapore",

    country: "Singapore",

    group: "asia",

    responseTime: "Applicable dispute rules",

    disputeBody: "FIDReC",

    description:
      "Raise the complaint directly with the financial institution. If the dispute remains unresolved, eligible consumers may approach the Financial Industry Disputes Resolution Centre. Suspected regulatory breaches or misconduct can be reported separately to MAS.",

    limitation:
      "MAS does not generally adjudicate individual compensation disputes. FIDReC coverage depends on the institution's participation and applicable eligibility requirements.",

    officialUrl: OFFICIAL.singapore,

    officialLabel: "Report Misconduct to MAS",

    escalationUrl: OFFICIAL.fidrec,

    escalationLabel: "File with FIDReC",
  },

  {
    id: "ssc-vietnam",

    flag: "🇻🇳",

    code: "SSC",

    name: "State Securities Commission of Vietnam",

    country: "Vietnam",

    group: "asia",

    responseTime: "Confirm with authority",

    disputeBody: "Relevant financial authority",

    description:
      "Contact the State Securities Commission regarding securities-related matters within its jurisdiction. Where the complaint involves suspected fraud, unauthorized foreign exchange activities or an offshore trading platform, contact the relevant local authorities and payment provider.",

    limitation:
      "The State Securities Commission's remit does not automatically extend to every offshore forex or CFD broker. Confirm the responsible authority before submitting a claim.",

    officialUrl: OFFICIAL.vietnam,

    officialLabel: "Official SSC Contact",
  },

  {
    id: "sec-philippines",

    flag: "🇵🇭",

    code: "SEC",

    name: "Securities and Exchange Commission Philippines",

    country: "Philippines",

    group: "asia",

    responseTime: "Depends on investigation",

    disputeBody: "SEC Reporting Channels",

    description:
      "Report suspected unauthorized investment solicitation, misleading financial promotions or fraudulent investment platforms through the Philippines SEC's official communication channels. Retain proof of payments and the identity of the persons or entities involved.",

    limitation:
      "Company registration alone does not establish authorization to provide forex trading services. Verify the specific activity and applicable regulatory permissions.",

    officialUrl: OFFICIAL.philippines,

    officialLabel: "SEC Investor Advisories",

    escalationUrl: OFFICIAL.philippinesReporting,

    escalationLabel: "Report to SEC",
  },

  /* =====================================================
     AFRICAN MARKETS
  ===================================================== */

  {
    id: "south-africa",

    flag: "🇿🇦",

    code: "FSCA",

    name: "Financial Sector Conduct Authority",

    country: "South Africa",

    group: "africa",

    responseTime: "Depends on dispute type",

    disputeBody: "Relevant Financial Ombud",

    description:
      "Report suspected regulatory misconduct to the FSCA when the financial service provider and activity fall within its jurisdiction. Individual contractual disputes may require referral to the relevant financial ombud, including the FAIS Ombud where applicable.",

    limitation:
      "An FSCA licence does not automatically authorize every derivatives activity. Check the entity's permissions and the appropriate dispute resolution body's jurisdiction.",

    officialUrl: OFFICIAL.southAfrica,

    licenseHref: LINKS.fsca,

    escalationUrl: OFFICIAL.southAfricaOmbud,

    escalationLabel: "Ombud Information",
  },

  {
    id: "cma-kenya",

    flag: "🇰🇪",

    code: "CMA",

    name: "Capital Markets Authority",

    country: "Kenya",

    group: "africa",

    responseTime: "Applicable CMA procedure",

    disputeBody: "CMA Complaints Handling",

    description:
      "Kenya's Capital Markets Authority receives complaints involving activities within its regulatory jurisdiction. Traders dealing with locally licensed online forex brokers should document their dispute and use the applicable complaints procedure.",

    limitation:
      "A broker accessible to Kenyan residents is not necessarily licensed by CMA Kenya. Check the exact legal entity, authorization and applicable complaint requirements.",

    officialUrl: OFFICIAL.kenya,

    officialLabel: "CMA Complaint Procedure",
  },

  {
    id: "sec-nigeria",

    flag: "🇳🇬",

    code: "SEC",

    name: "Securities and Exchange Commission Nigeria",

    country: "Nigeria",

    group: "africa",

    responseTime: "Depends on jurisdiction",

    disputeBody: "SEC Investor Protection",

    description:
      "Use SEC Nigeria's investor protection channels to report suspected unauthorized investment schemes or capital market misconduct. For suspected fraud, contact your bank and relevant law enforcement authorities promptly.",

    limitation:
      "Do not assume that leveraged retail forex trading is covered by Nigeria's capital market dispute procedures. Check the latest SEC notices and regulatory framework.",

    officialUrl: OFFICIAL.nigeria,

    officialLabel: "Investor Complaint Information",

    escalationUrl: OFFICIAL.nigeriaReport,

    escalationLabel: "Report Misconduct",
  },

  {
    id: "sec-ghana",

    flag: "🇬🇭",

    code: "SEC",

    name: "Securities and Exchange Commission Ghana",

    country: "Ghana",

    group: "africa",

    responseTime: "Check applicable procedure",

    disputeBody: "SEC Complaints Handling",

    description:
      "Submit the complaint to the relevant market operator first. If the matter remains unresolved and falls within the Commission's jurisdiction, use SEC Ghana's official complaint form and provide supporting evidence of the investment.",

    limitation:
      "SEC Ghana's capital market complaint procedure does not automatically cover offshore forex brokers or every foreign exchange product.",

    officialUrl: OFFICIAL.ghana,

    officialLabel: "File a Complaint",
  },

  /* =====================================================
     INTERNATIONAL AND OFFSHORE REGULATORS
  ===================================================== */

  {
    id: "seychelles",

    flag: "🇸🇨",

    code: "FSA",

    name: "Financial Services Authority Seychelles",

    country: "Seychelles",

    group: "international",

    responseTime: "21 business days",

    disputeBody: "FSA Complaint Handling",

    description:
      "Submit a formal complaint to the regulated financial service provider. The official complaint procedure requires allowing the provider 21 business days to determine the complaint before escalating it to the Authority.",

    limitation:
      "The FSA accepts complaints subject to its jurisdiction and documentation requirements. Regulatory investigation does not guarantee compensation.",

    officialUrl: OFFICIAL.seychelles,

    licenseHref: LINKS.fsa,
  },

  {
    id: "mauritius",

    flag: "🇲🇺",

    code: "FSC",

    name: "Financial Services Commission Mauritius",

    country: "Mauritius",

    group: "international",

    responseTime: "Depends on jurisdiction",

    disputeBody: "Ombudsperson / FSC",

    description:
      "Review whether the complaint falls within the jurisdiction of the Ombudsperson for Financial Services. Complaints outside that jurisdiction may be submitted to the FSC where the Commission has the relevant authority.",

    limitation:
      "Not every licence, financial product or customer category is covered by the same dispute resolution mechanism.",

    officialUrl: OFFICIAL.mauritius,
  },

  {
    id: "bahamas",

    flag: "🇧🇸",

    code: "SCB",

    name: "Securities Commission of The Bahamas",

    country: "The Bahamas",

    group: "international",

    responseTime: "Depends on investigation",

    disputeBody: "SCB Complaint Handling",

    description:
      "Submit complaints concerning suspected violations of financial legislation administered by the Securities Commission, including relevant unauthorized activities and improper financial practices.",

    limitation:
      "A regulatory investigation does not automatically create an enforceable compensation award or guarantee the recovery of trading funds.",

    officialUrl: OFFICIAL.bahamas,

    licenseHref: LINKS.scb,
  },

  {
    id: "bvi",

    flag: "🇻🇬",

    code: "FSC BVI",

    name: "British Virgin Islands Financial Services Commission",

    country: "British Virgin Islands",

    group: "international",

    responseTime: "Confirm with authority",

    disputeBody: "Financial Services Commission",

    description:
      "Start with the financial service provider's complaint procedure. Contact the BVI Financial Services Commission through its official channels to determine the appropriate route for reporting suspected regulatory misconduct.",

    limitation:
      "Do not assume that the Commission acts as an independent arbitration service or guarantees the settlement of individual financial claims.",

    officialUrl: OFFICIAL.bvi,

    officialLabel: "Contact the Regulator",
  },
];

/* =========================================================
   TARGET MARKETS
========================================================= */

const TARGET_MARKETS = [
  {
    country: "United Kingdom",
    flag: "🇬🇧",
    code: "GB",
    regulators: ["fca"],
  },
  {
    country: "Australia",
    flag: "🇦🇺",
    code: "AU",
    regulators: ["asic"],
  },
  {
    country: "Indonesia",
    flag: "🇮🇩",
    code: "ID",
    regulators: ["ojk"],
  },
  {
    country: "Malaysia",
    flag: "🇲🇾",
    code: "MY",
    regulators: ["sc-malaysia"],
  },
  {
    country: "Thailand",
    flag: "🇹🇭",
    code: "TH",
    regulators: ["sec-thailand"],
  },
  {
    country: "Vietnam",
    flag: "🇻🇳",
    code: "VN",
    regulators: ["ssc-vietnam"],
  },
  {
    country: "Philippines",
    flag: "🇵🇭",
    code: "PH",
    regulators: ["sec-philippines"],
  },
  {
    country: "Singapore",
    flag: "🇸🇬",
    code: "SG",
    regulators: ["mas"],
  },
  {
    country: "South Africa",
    flag: "🇿🇦",
    code: "ZA",
    regulators: ["south-africa"],
  },
  {
    country: "Kenya",
    flag: "🇰🇪",
    code: "KE",
    regulators: ["cma-kenya"],
  },
  {
    country: "Nigeria",
    flag: "🇳🇬",
    code: "NG",
    regulators: ["sec-nigeria"],
  },
  {
    country: "Ghana",
    flag: "🇬🇭",
    code: "GH",
    regulators: ["sec-ghana"],
  },
];

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  ...REGULATORS.map((regulator) => ({
    title: `${regulator.code} — ${regulator.name}`,

    url: regulator.officialUrl,
  })),

  {
    title:
      "Financial Ombudsman Service — United Kingdom",

    url: OFFICIAL.fos,
  },
  {
    title:
      "Australian Financial Complaints Authority — AFCA",

    url: OFFICIAL.afca,
  },
  {
    title:
      "Financial Ombudsman — Cyprus",

    url: OFFICIAL.cyprusOmbudsman,
  },
  {
    title:
      "Financial Markets Ombudsman Service — Malaysia",

    url: OFFICIAL.fmos,
  },
  {
    title:
      "Bank Indonesia — Consumer Protection and Complaints",

    url: OFFICIAL.bankIndonesia,
  },
  {
    title:
      "Financial Industry Disputes Resolution Centre — Singapore",

    url: OFFICIAL.fidrec,
  },
  {
    title:
      "MoneySense Singapore — Resolving Financial Disputes",

    url: OFFICIAL.singaporeDisputes,
  },
  {
    title:
      "SEC Nigeria — Online Retail Foreign Exchange Trading",

    url: OFFICIAL.nigeriaForex,
  },
  {
    title:
      "SEC Ghana — Investor Complaint Procedures",

    url: OFFICIAL.ghanaFAQ,
  },
  {
    title:
      "FCA — Report a Financial Scam",

    url: OFFICIAL.scamReport,
  },
  {
    title:
      "FCA — Recovery Room Scams",

    url: OFFICIAL.recoveryScams,
  },
];

/* =========================================================
   SEO CONFIGURATION
========================================================= */

const ARTICLE_SEO: ArticleSEOConfig = {
  language: "en",

  slug: SLUG,

  title: ARTICLE.title,

  seoTitle: ARTICLE.seoTitle,

  description: ARTICLE.description,

  category: CATEGORY,

  categoryName: CATEGORY,

  categoryHref: CATEGORY_HREF,

  author: ARTICLE.author,

  published: ARTICLE.published,

  modified: ARTICLE.modified,

  image: HERO_IMAGE,

  imageAlt: ARTICLE.heroAlt,

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  indexable: true,

  tags: [
    "Forex Broker Complaints",
    "Investor Protection",
    "Forex Regulation",
    "Financial Disputes",
    "Withdrawal Problems",
    "Forex Scams",
    "Financial Ombudsman",
    "Broker Regulation",
    "Fund Recovery",
    "Consumer Protection",
  ],

  keywords: [
    "how to file a complaint against a forex broker",
    "forex broker complaint",
    "how to report a forex broker",
    "forex broker withdrawal problems",
    "forex broker refuses withdrawal",
    "forex broker not paying withdrawals",
    "forex broker closed my account",
    "how to report a forex scam",
    "forex fraud complaint",
    "recover money from forex broker",
    "forex broker dispute resolution",
    "forex broker complaint letter",
    "forex broker complaint template",
    "financial regulator forex complaint",
    "regulated forex broker complaints",
    "unregulated forex broker complaint",
    "forex broker compensation",
    "FCA forex broker complaint",
    "ASIC forex broker complaint",
    "AFCA forex complaint",
    "CySEC complaint procedure",
    "FSA Seychelles broker complaint",
    "forex broker complaint UK",
    "forex broker complaint Australia",
    "forex broker complaint Indonesia",
    "OJK forex complaint",
    "forex broker complaint Malaysia",
    "FMOS Malaysia complaint",
    "forex broker complaint Thailand",
    "forex broker complaint Vietnam",
    "forex broker complaint Philippines",
    "forex broker complaint Singapore",
    "MAS forex complaint",
    "FIDReC financial complaint",
    "forex broker complaint South Africa",
    "FSCA broker complaint",
    "forex broker complaint Kenya",
    "CMA Kenya forex complaint",
    "forex broker complaint Nigeria",
    "forex broker complaint Ghana",
    "offshore forex broker complaints",
    "forex scam recovery",
    "investment recovery scams",
    "forex trading investor protection",
  ],

  about: [
    {
      "@type": "Thing",

      name: "Forex Broker Complaints",
    },
    {
      "@type": "Thing",

      name: "Investor Protection",
    },
    {
      "@type": "Thing",

      name: "Financial Dispute Resolution",
    },
    {
      "@type": "Thing",

      name: "Forex Trading Regulation",
    },
    {
      "@type": "Thing",

      name: "Financial Fraud",
    },
    {
      "@type": "Thing",

      name: "Financial Ombudsman",
    },
    {
      "@type": "Thing",

      name: "Forex Withdrawal Disputes",
    },
    {
      "@type": "Thing",

      name: "Consumer Protection",
    },
    {
      "@type": "Thing",

      name: "Investment Fraud Recovery",
    },
  ],

  sources,
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "how-to-complain",

    label: "How to File a Forex Broker Complaint",
  },
  {
    id: "valid-complaints",

    label: "When Can You File a Complaint?",
  },
  {
    id: "dispute-vs-fraud",

    label: "Financial Disputes vs. Forex Fraud",
  },
  {
    id: "complaint-steps",

    label: "Steps to File a Formal Complaint",
  },
  {
    id: "required-documents",

    label: "Required Documents and Evidence",
  },
  {
    id: "complaint-templates",

    label: "Forex Broker Complaint Templates",
  },
  {
    id: "withdrawal-complaints",

    label: "Forex Broker Withdrawal Problems",
  },
  {
    id: "regulated-broker-complaints",

    label: "Complaints Against Regulated Brokers",
  },
  {
    id: "regulator-complaints",

    label: "International Forex Complaint Directory",
  },
  {
    id: "uk-australia-complaints",

    label: "Complaints in the UK and Australia",
  },
  {
    id: "southeast-asia-complaints",

    label: "Complaints in Southeast Asia",
  },
  {
    id: "african-market-complaints",

    label: "Complaints in African Markets",
  },
  {
    id: "unregulated-brokers",

    label: "Complaints Against Unregulated Brokers",
  },
  {
    id: "recover-money",

    label: "Can You Recover Money from a Broker?",
  },
  {
    id: "recovery-scams",

    label: "Beware of Forex Recovery Scams",
  },
  {
    id: "complaint-duration",

    label: "How Long Do Broker Complaints Take?",
  },
  {
    id: "practical-cases",

    label: "Practical Forex Complaint Examples",
  },
  {
    id: "avoid-future-problems",

    label: "How to Avoid Future Broker Disputes",
  },
  {
    id: "conclusion",

    label: "Conclusion",
  },
  {
    id: "faq",

    label: "Frequently Asked Questions and Sources",
  },
];

/* =========================================================
   END OF PART 1
   PART 2 — SHARED COMPONENTS AND VISUAL DESIGN
========================================================= */
/* =========================================================
   SHARED COMPONENTS
========================================================= */

function InternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-bold text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function PanelHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 bg-[#102747] px-4 py-3.5 text-white">
      {children}

      <span className="text-[14px] font-black sm:text-[16px]">
        {title}
      </span>
    </div>
  );
}

/* =========================================================
   REAL COUNTRY FLAGS
========================================================= */

function FlagBadge({
  flag,
  size = "md",
}: {
  flag: string;
  size?: "sm" | "md";
}) {
  const countryCode = Array.from(flag)
    .map((character) =>
      String.fromCharCode(
        (character.codePointAt(0) ?? 0) - 127462 + 97
      )
    )
    .join("");

  if (!/^[a-z]{2}$/.test(countryCode)) {
    return null;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/${countryCode}.svg`}
      alt={`${countryCode.toUpperCase()} flag`}
      loading="lazy"
      decoding="async"
      className={`inline-block shrink-0 rounded-[3px] object-contain ${
        size === "sm"
          ? "h-[17px] w-[25px] sm:h-[21px] sm:w-[31px]"
          : "h-[25px] w-[37px] sm:h-[30px] sm:w-[45px]"
      }`}
    />
  );
}

/* =========================================================
   OFFICIAL BUTTON
========================================================= */

function OfficialButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-[36px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 py-1.5 text-center text-[11px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:min-h-[43px] sm:py-2 sm:text-[12px]"
    >
      {children}

      <ExternalLink
        size={15}
        className="shrink-0"
      />
    </a>
  );
}

function WarningBox({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="!my-5 rounded-xl border border-amber-200 bg-amber-50 p-3 sm:p-4">
      <div className="flex items-center gap-2 text-[13px] font-black text-amber-900 sm:text-[14px]">
        <AlertTriangle
          size={21}
          className="shrink-0"
        />

        {title}
      </div>

      <div className="mt-2 text-[12px] leading-6 text-amber-900 sm:text-[13px] sm:leading-7">
        {children}
      </div>
    </div>
  );
}

function StaticChecklist({
  items,
}: {
  items: string[];
}) {
  return (
    <div className="!my-5 space-y-2">
      {items.map((item) => (
        <div
          key={item}
          className="flex items-start gap-2.5 rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-2.5 sm:p-3"
        >
          <CheckCircle2
            size={18}
            className="mt-1 shrink-0 text-[#14876b]"
          />

          <span className="text-[12px] leading-6 text-slate-700 sm:text-[13px] sm:leading-7">
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   COMPLAINT DECISION FLOW
========================================================= */

function ComplaintDecisionFlow() {
  const paths = [
    {
      title: "Financial Dispute",

      subtitle:
        "A regulated or potentially regulated broker",

      icon: ShieldCheck,

      color: "#176ac8",

      panel: "border-blue-200 bg-[#f1f7fd]",

      steps: [
        "Identify the broker's legal entity",
        "Document the dispute and amount",
        "Submit a formal written complaint",
        "Escalate to the appropriate authority",
      ],
    },
    {
      title: "Suspected Forex Fraud",

      subtitle:
        "An unlicensed or suspicious trading platform",

      icon: ShieldAlert,

      color: "#c34b45",

      panel: "border-red-200 bg-red-50",

      steps: [
        "Stop sending additional payments",
        "Preserve documents and evidence",
        "Contact your bank or payment provider",
        "Report the incident to authorities",
      ],
    },
  ];

  return (
    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white"
    >
      <PanelHeader title="Experiencing a Problem with Your Forex Broker?">
        <Scale
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="p-3 sm:p-5">
        <div className="mx-auto max-w-sm rounded-xl border border-[#dce6ef] bg-[#f3f7fb] p-3.5 text-center">
          <div className="text-[15px] font-black text-[#102747]">
            Identify the Nature of the Problem
          </div>

          <div className="mt-1 text-[12px] leading-6 text-slate-600">
            Follow the procedure appropriate to your situation.
          </div>
        </div>

        <div className="flex justify-center py-2.5">
          <ArrowDown
            size={23}
            className="text-slate-400"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {paths.map((path) => {
            const Icon = path.icon;

            return (
              <div
                key={path.title}
                className={`min-w-0 overflow-hidden rounded-xl border ${path.panel}`}
              >
                <div
                  className="flex items-center gap-2 px-3.5 py-3 text-white"
                  style={{
                    backgroundColor: path.color,
                  }}
                >
                  <Icon
                    size={22}
                    className="shrink-0"
                  />

                  <span className="text-[14px] font-black">
                    {path.title}
                  </span>
                </div>

                <div className="p-3">
                  <div className="mb-3 text-[12px] font-bold leading-6 text-slate-600">
                    {path.subtitle}
                  </div>

                  <div className="space-y-2">
                    {path.steps.map((step, index) => (
                      <div
                        key={step}
                        className="flex items-center gap-2 rounded-lg border border-white bg-white/90 p-2.5"
                      >
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[12px] font-black text-white"
                          style={{
                            backgroundColor: path.color,
                          }}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="text-[12px] font-bold leading-6 text-slate-700">
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center py-2.5">
          <ArrowDown
            size={23}
            className="text-slate-400"
          />
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
          <div className="flex items-center justify-center gap-2 text-[14px] font-black text-[#14876b]">
            <Gavel size={20} className="shrink-0" />

            Dispute Resolution or Compensation
          </div>

          <div className="mt-1 text-[12px] leading-7 text-slate-700">
            Subject to jurisdiction, evidence and eligibility.
            Recovery of funds is not guaranteed.
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   COMMON TYPES OF FOREX BROKER COMPLAINTS
========================================================= */

const COMPLAINT_TYPES = [
  {
    title: "Withdrawal Refusal",

    icon: Wallet,

    description:
      "Unexplained delays or rejection of a withdrawal request that meets the published conditions.",

    evidence:
      "Withdrawal reference, submission date, status and correspondence.",
  },
  {
    title: "Trade Execution Issues",

    icon: ChartCandlestick,

    description:
      "Suspected execution errors or orders processed contrary to the broker's stated execution policy.",

    evidence:
      "Trade ID, execution time, platform logs and price records.",
  },
  {
    title: "Trading Account Closure",

    icon: LockKeyhole,

    description:
      "Account suspension, closure or restricted access to funds without adequate explanation.",

    evidence:
      "Closure notice, client agreement and account statement.",
  },
  {
    title: "Undisclosed Trading Fees",

    icon: CircleDollarSign,

    description:
      "Commissions, financing charges or fees that may contradict the agreed account conditions.",

    evidence:
      "Fee schedule, account history and details of deductions.",
  },
  {
    title: "Financial Fraud",

    icon: ShieldAlert,

    description:
      "Impersonation of regulated brokers, misleading investment claims or suspicious payment requests.",

    evidence:
      "Payment receipts, website addresses and communications.",
  },
  {
    title: "Unauthorized Trading",

    icon: Ban,

    description:
      "Trades placed without valid authorization or outside the scope of an agreed mandate.",

    evidence:
      "Trading records, authorization agreements and correspondence.",
  },
];

function ComplaintTypeCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {COMPLAINT_TYPES.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf3fd] text-[#176ac8] sm:h-10 sm:w-10">
                <Icon size={23} />
              </span>

              <div className="min-w-0 text-[13px] font-black text-[#102747] sm:text-[15px]">
                {item.title}
              </div>

              <span className="ml-auto shrink-0 text-[11px] font-bold text-slate-400">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <p className="!mb-0 !mt-2 text-[12px] leading-6 text-slate-700 sm:!mt-3 sm:text-[13px] sm:leading-7">
              {item.description}
            </p>

            <div className="mt-2 rounded-lg bg-[#f3f7fb] p-2.5 sm:mt-3 sm:p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-black text-[#176ac8]">
                <FileText
                  size={15}
                  className="shrink-0"
                />

                Required Evidence
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {item.evidence}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   FINANCIAL DISPUTE VS FOREX FRAUD
========================================================= */

function DisputeComparison() {
  const rows = [
    {
      title: "Nature of the Issue",

      dispute:
        "A disagreement concerning financial services or contractual obligations.",

      fraud:
        "Suspected deception or misappropriation of funds.",
    },
    {
      title: "First Action",

      dispute:
        "Document the dispute and contact the broker formally.",

      fraud:
        "Stop payments and contact your bank immediately.",
    },
    {
      title: "Escalation",

      dispute:
        "Financial regulator or independent dispute resolution body.",

      fraud:
        "Law enforcement and relevant financial authorities.",
    },
    {
      title: "Key Evidence",

      dispute:
        "Client agreements, account statements and trade records.",

      fraud:
        "Payment records, communications and beneficiary information.",
    },
    {
      title: "Fund Recovery",

      dispute:
        "Depends on liability, eligibility and the outcome of the dispute.",

      fraud:
        "Depends on tracing funds and available legal remedies.",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="Financial Disputes vs. Suspected Fraud">
        <Scale
          size={21}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      {/* Desktop and Tablet */}

      <div className="hidden md:block">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr>
              <th className="w-[25%] bg-[#edf3f9] p-3 text-[13px] font-black text-[#102747]">
                Comparison
              </th>

              <th className="w-[37.5%] bg-blue-50 p-3 text-[13px] font-black text-[#176ac8]">
                Financial Dispute
              </th>

              <th className="w-[37.5%] bg-red-50 p-3 text-[13px] font-black text-[#c34b45]">
                Suspected Fraud
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.title}
                className={`border-t border-slate-200 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <th
                  scope="row"
                  className="p-3 align-top text-[13px] font-black leading-7 text-[#102747]"
                >
                  {row.title}
                </th>

                <td className="border-l border-slate-100 p-3 align-top text-[13px] leading-7 text-slate-700">
                  {row.dispute}
                </td>

                <td className="border-l border-slate-100 p-3 align-top text-[13px] leading-7 text-slate-700">
                  {row.fraud}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}

      <div className="divide-y divide-slate-200 md:hidden">
        {rows.map((row) => (
          <div key={row.title}>
            <div className="bg-[#edf3f9] px-3 py-2 text-[12px] font-black text-[#102747]">
              {row.title}
            </div>

            <div className="grid grid-cols-2">
              <div className="min-w-0 border-r border-slate-200 bg-[#f7fbff] p-3">
                <div className="mb-1 text-[11px] font-black text-[#176ac8]">
                  Financial Dispute
                </div>

                <div className="break-words text-[12px] leading-6 text-slate-700">
                  {row.dispute}
                </div>
              </div>

              <div className="min-w-0 bg-red-50/50 p-3">
                <div className="mb-1 text-[11px] font-black text-[#c34b45]">
                  Suspected Fraud
                </div>

                <div className="break-words text-[12px] leading-6 text-slate-700">
                  {row.fraud}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   SEVEN STEPS TO FILE A FORMAL COMPLAINT
========================================================= */

const COMPLAINT_STEPS = [
  {
    title: "Identify the Broker's Legal Entity",

    icon: Building2,

    description:
      "Locate the legal company name and licence number in your client agreement or account opening documents. Verify the information against the official regulatory register.",
  },
  {
    title: "Document the Problem",

    icon: FolderOpen,

    description:
      "Organize the events chronologically, identify the disputed amount and collect payment records, trading statements and relevant transaction references.",
  },
  {
    title: "Submit a Formal Written Complaint",

    icon: Mail,

    description:
      "Use the broker's official compliance or complaints department. Clearly describe the facts, relevant evidence and the resolution you are requesting.",
  },
  {
    title: "Obtain a Complaint Reference",

    icon: FileText,

    description:
      "Request written acknowledgement and a complaint reference number. Keep copies of your submission, attachments and proof of delivery.",
  },
  {
    title: "Review the Response Deadline",

    icon: Clock3,

    description:
      "Check the complaint handling period applicable to the broker's legal entity, financial product and jurisdiction.",
  },
  {
    title: "Escalate the Complaint",

    icon: Landmark,

    description:
      "If the dispute remains unresolved, check the relevant regulator or independent dispute resolution service and submit the required supporting documents.",
  },
  {
    title: "Evaluate Available Legal Remedies",

    icon: Gavel,

    description:
      "Some disputes may require mediation, arbitration or court proceedings. Seek qualified legal assistance for complex or cross-border claims when necessary.",
  },
];

function ComplaintSteps() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="7 Steps to File a Formal Forex Complaint">
        <ListChecks
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="p-3 sm:p-4">
        {COMPLAINT_STEPS.map((step, index) => {
          const Icon = step.icon;

          return (
            <div key={step.title}>
              <div className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#176ac8] text-white sm:h-10 sm:w-10">
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start gap-2 text-[13px] font-black leading-6 text-[#102747] sm:text-[14px] sm:leading-7">
                    <span className="shrink-0 text-[#176ac8]">
                      {String(index + 1).padStart(2, "0")}.
                    </span>

                    {step.title}
                  </div>

                  <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
                    {step.description}
                  </div>
                </div>
              </div>

              {index !== COMPLAINT_STEPS.length - 1 && (
                <div className="flex w-[48px] justify-center py-1.5 sm:w-[54px]">
                  <ArrowDown
                    size={19}
                    className="text-slate-400"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   LEGAL ENTITY VISUALIZATION
========================================================= */

function LegalEntityDiagram() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="Which Regulatory Licence Covers Your Trading Account?">
        <Building2
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="p-3 sm:p-5">
        <div className="mx-auto max-w-sm rounded-xl bg-[#102747] p-4 text-center text-white">
          <Building2
            size={27}
            className="mx-auto mb-2"
          />

          <div className="text-[15px] font-black sm:text-[16px]">
            Global Forex Broker Brand
          </div>

          <div className="mt-1 text-[12px] text-slate-300">
            Hypothetical financial group
          </div>
        </div>

        <div className="flex justify-center py-2">
          <ArrowDown
            size={22}
            className="text-slate-400"
          />
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {[
            {
              flag: "🇬🇧",

              code: "FCA",

              country: "United Kingdom",

              active: false,
            },
            {
              flag: "🇨🇾",

              code: "CySEC",

              country: "Cyprus",

              active: false,
            },
            {
              flag: "🇸🇨",

              code: "FSA",

              country: "Seychelles",

              active: true,
            },
          ].map((item) => (
            <div
              key={item.code}
              className={`min-w-0 rounded-xl border p-2.5 text-center sm:p-4 ${
                item.active
                  ? "border-emerald-300 bg-emerald-50"
                  : "border-slate-200 bg-[#f8fafc]"
              }`}
            >
              <div className="flex items-center justify-center">
                <FlagBadge flag={item.flag} />
              </div>

              <div className="mt-1 text-[16px] font-black text-[#102747] sm:text-[22px]">
                {item.code}
              </div>

              <div className="mt-1 break-words text-[10px] leading-5 text-slate-600 sm:text-[12px]">
                {item.country}
              </div>

              <div
                className={`mt-2 rounded-md px-1 py-1.5 text-[10px] font-bold leading-5 ${
                  item.active
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {item.active
                  ? "Your Contracting Entity"
                  : "Other Group Entity"}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center py-2">
          <ArrowDown
            size={22}
            className="text-[#14876b]"
          />
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 sm:p-4 text-center">
          <div className="flex items-center justify-center gap-2 text-[13px] font-black text-[#14876b] sm:text-[14px]">
            <ShieldCheck
              size={21}
              className="shrink-0"
            />

            This Account Falls Under FSA Seychelles
          </div>

          <div className="mt-1 text-[12px] leading-6 text-slate-700 sm:leading-7">
            FCA or CySEC protections do not automatically
            extend to the account simply because other
            entities within the group hold those licences.
          </div>
        </div>

        <div className="mt-3 text-[11px] leading-6 text-slate-500">
          Hypothetical example for educational purposes,
          not a description of any particular forex broker.
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   REQUIRED DOCUMENTS
========================================================= */

const DOCUMENTS = [
  {
    title: "Client Agreement",

    text:
      "Identifies the contracting company and applicable legal terms.",
  },
  {
    title: "Legal Entity and Licence",

    text:
      "Establishes the relevant financial regulator and jurisdiction.",
  },
  {
    title: "Trading Account Number",

    text:
      "Connects the complaint to the affected trading account.",
  },
  {
    title: "Deposit and Payment Records",

    text:
      "Provides evidence of payments and beneficiary details.",
  },
  {
    title: "Withdrawal Requests",

    text:
      "Documents withdrawal dates, delays and rejected requests.",
  },
  {
    title: "Broker Correspondence",

    text:
      "Records explanations, responses and commitments.",
  },
  {
    title: "Trading Account Statements",

    text:
      "Shows balances, transactions and disputed amounts.",
  },
  {
    title: "MT4 or MT5 Platform Logs",

    text:
      "Documents trade references, order times and execution details.",
  },
  {
    title: "Original Written Complaint",

    text:
      "Demonstrates that the internal complaint procedure was used.",
  },
  {
    title: "Final Response and Reference",

    text:
      "Supports escalation to an eligible dispute resolution service.",
  },
];

function DocumentsChecklist() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="Forex Broker Complaint Documents Checklist">
        <FolderOpen
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-2 sm:p-4 lg:grid-cols-3">
        {DOCUMENTS.map((item, index) => (
          <div
            key={item.title}
            className={`flex min-w-0 items-start gap-2 rounded-lg border border-slate-200 bg-[#f8fafc] p-2.5 sm:p-3 ${
              index === DOCUMENTS.length - 1
                ? "lg:col-span-3"
                : ""
            }`}
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#eaf3fd] text-[10px] font-black text-[#176ac8] sm:h-7 sm:w-7 sm:text-[11px]">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="min-w-0">
              <div className="break-words text-[11px] font-black leading-5 text-[#102747] sm:text-[13px] sm:leading-6">
                {item.title}
              </div>

              <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[11px]">
                {item.text}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-start gap-2 border-t border-slate-200 bg-[#f3f7fb] p-3.5">
        <LockKeyhole
          size={18}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <div className="text-[12px] leading-6 text-slate-600 sm:leading-7">
          Never share account passwords, verification codes,
          PINs or card security codes. Submit sensitive
          documents only through verified official channels.
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   COMPLAINT TEMPLATES
========================================================= */

const TEMPLATE_EN = `Subject: Formal Complaint – Trading Account [Account Number]

Dear Compliance and Complaints Department,

I am submitting a formal complaint regarding an issue with my trading account.

Legal entity: [Company Legal Name]
Trading account number: [Account Number]
Country of residence: [Country]
Date of incident: [Date]
Disputed amount: [Amount and Currency]

Complaint details:
[Describe the facts in chronological order]

Supporting evidence:
[List the relevant documents, payment records, trading statements and correspondence]

Requested resolution:
[Describe the requested outcome and the basis of your claim]

Please acknowledge receipt of this complaint, provide a complaint reference number and issue a written response within the applicable regulatory timeframe.

Kind regards,
[Full Name]`;

const TEMPLATE_WITHDRAWAL = `Subject: Formal Withdrawal Complaint – Account [Account Number]

Dear Compliance and Complaints Department,

I am submitting a formal complaint concerning an unresolved withdrawal request from my trading account.

Legal entity: [Company Legal Name]
Account number: [Account Number]
Withdrawal reference: [Reference Number]
Withdrawal amount: [Amount and Currency]
Request submitted on: [Date]
Current withdrawal status: [Status]

Details:
[Explain the delay, rejection or other withdrawal issue and summarize your previous communications with the company]

Supporting documents:
[List withdrawal confirmations, account statements and previous correspondence]

Requested resolution:
Please review the withdrawal request, provide a written explanation of any outstanding requirements or restrictions, and confirm the applicable processing procedure.

If the request cannot be processed, please explain the relevant contractual or regulatory basis, to the extent permitted by law.

Please register this matter as a formal complaint and provide a complaint reference number.

Kind regards,
[Full Name]`;

const TEMPLATE_ESCALATION = `Subject: Complaint Escalation Against [Broker Legal Entity]

Dear Sir or Madam,

I would like to seek assistance regarding an unresolved complaint against the following financial services provider.

Legal entity: [Company Legal Name]
Licence number: [Licence Number]
Trading account number: [Account Number]
Country of residence: [Country]
Disputed amount: [Amount and Currency]

Original complaint submitted on: [Date]
Complaint reference number: [Reference Number]

Summary of the dispute:
[Describe the issue and relevant events]

Broker's response:
[Summarize the final response or explain that no response has been received]

Requested resolution:
[Describe the resolution or compensation sought and the basis of your claim]

Supporting documents:
- Client agreement
- Original written complaint
- Broker's response, if available
- Account statements
- Relevant payment and transaction records

Please confirm whether this matter falls within your jurisdiction and advise me of the applicable complaint or dispute resolution procedure.

Kind regards,
[Full Name]`;

/* =========================================================
   REGULATOR CARD
   FINAL RESPONSIVE DESIGN
========================================================= */

function RegulatorCard({
  regulator,
}: {
  regulator: Regulator;
}) {
  return (
    <div
      id={`regulator-${regulator.id}`}
      className="flex h-full min-w-0 scroll-mt-28 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white md:rounded-2xl"
    >
      {/* Header */}

      <div className="flex items-center gap-2 bg-[#102747] px-3 py-2 text-white md:items-start md:justify-between md:gap-3 md:p-4">
        <div className="md:hidden">
          <FlagBadge flag={regulator.flag} />
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-between gap-2 md:block">
          <div className="shrink-0 text-left text-[16px] font-black leading-none md:text-[24px]">
            {regulator.code}
          </div>

          <div className="min-w-0 break-words text-right text-[10px] leading-5 text-slate-300 md:mt-1 md:text-left md:text-[12px]">
            {regulator.country}
          </div>
        </div>

        <div className="hidden md:block">
          <FlagBadge flag={regulator.flag} />
        </div>
      </div>

      {/* Card Content */}

      <div className="flex flex-1 flex-col p-2.5 md:p-4">
        <h3 className="!m-0 break-words text-[12px] font-black leading-6 text-[#102747] md:text-[14px] md:leading-7">
          {regulator.name}
        </h3>

        {/* Response Time and Dispute Body */}

        <div className="mt-2 grid grid-cols-2 divide-x divide-slate-200 rounded-lg border border-[#dce6ef] bg-[#f3f7fb] p-2 md:mt-3 md:block md:divide-x-0 md:rounded-xl md:p-3">
          <div className="min-w-0 pr-2 md:pr-0">
            <div className="flex items-center gap-1 text-[9px] font-bold leading-5 text-slate-500 md:gap-1.5 md:text-[11px]">
              <Clock3
                size={13}
                className="shrink-0"
              />

              Response Period
            </div>

            <div className="mt-1 break-words text-[13px] font-black leading-6 text-[#176ac8] md:text-[18px] md:leading-8">
              {regulator.responseTime}
            </div>
          </div>

          <div className="min-w-0 pl-2 md:mt-2 md:border-t md:border-slate-200 md:pl-0 md:pt-2">
            <div className="flex items-center gap-1 text-[9px] font-bold leading-5 text-slate-500 md:gap-1.5 md:text-[11px]">
              <Scale
                size={13}
                className="shrink-0"
              />

              Dispute Resolution
            </div>

            <div className="mt-1 break-words text-[10px] font-black leading-5 text-[#102747] md:text-[12px] md:leading-6">
              {regulator.disputeBody}
            </div>
          </div>
        </div>

        {/* Description */}

        <p className="!mb-0 !mt-2 break-words text-[11px] leading-[1.85] text-slate-700 md:!mt-3 md:text-[13px] md:leading-7">
          {regulator.description}
        </p>

        {/* Regulatory Limitation */}

        <div className="mt-2 shrink-0 rounded-lg border border-amber-100 bg-amber-50 p-2 md:mt-3 md:p-3">
          <div className="flex items-start gap-1.5 md:gap-2">
            <Info
              size={14}
              className="mt-0.5 shrink-0 text-amber-700 md:h-[17px] md:w-[17px]"
            />

            <div className="min-w-0 break-words text-[10px] leading-[1.8] text-amber-900 md:text-[11px] md:leading-6">
              {regulator.limitation}
            </div>
          </div>
        </div>

        {/* Unified Action Buttons */}

        <div className="mt-auto grid grid-cols-2 gap-1.5 pt-2 md:gap-2 md:pt-4">
          <div className="col-span-2">
            <OfficialButton href={regulator.officialUrl}>
              {regulator.officialLabel ||
                "Official Complaint Procedure"}
            </OfficialButton>
          </div>

          {regulator.escalationUrl && (
            <a
              href={regulator.escalationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] min-w-0 items-center justify-center gap-1 rounded-lg border border-[#cbdcec] px-1.5 py-1.5 text-center text-[10px] font-black leading-4 !text-[#176ac8] !no-underline transition hover:bg-blue-50 md:min-h-[48px] md:gap-1.5 md:px-2 md:text-[11px] md:leading-5"
            >
              <span className="min-w-0 break-words">
                {regulator.escalationLabel ||
                  "Escalate Complaint"}
              </span>

              <ExternalLink
                size={12}
                className="shrink-0 md:h-[14px] md:w-[14px]"
              />
            </a>
          )}

          <Link
            href={
              regulator.licenseHref ||
              LINKS.licenseSearch
            }
            className={`flex min-h-[44px] min-w-0 items-center justify-center gap-1 rounded-lg border border-transparent bg-[#f3f7fb] px-1.5 py-1.5 text-center text-[10px] font-bold leading-4 !text-[#102747] !no-underline transition hover:bg-blue-50 md:min-h-[48px] md:gap-1.5 md:px-2 md:text-[11px] md:leading-5 ${
              !regulator.escalationUrl
                ? "col-span-2"
                : ""
            }`}
          >
            <span className="min-w-0 break-words">
              {regulator.licenseHref
                ? "Licence Details"
                : "Search Licences"}
            </span>

            <ArrowRight
              size={13}
              className="shrink-0 md:h-[15px] md:w-[15px]"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   REGULATOR GRID
   BALANCED DESKTOP, TABLET AND MOBILE LAYOUT
========================================================= */

function RegulatorGrid({
  group,
  ids,
}: {
  group?: Regulator["group"];
  ids?: string[];
}) {
  const regulators = REGULATORS.filter((regulator) =>
    ids
      ? ids.includes(regulator.id)
      : regulator.group === group
  );

  const count = regulators.length;

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 md:grid-cols-2 xl:grid-cols-6">
      {regulators.map((regulator, index) => {
        const isLast = index === count - 1;

        const tabletClass =
          count % 2 !== 0 && isLast
            ? "md:col-span-2"
            : "md:col-span-1";

        const desktopClass =
          count === 1
            ? "xl:col-span-6"
            : count === 3 || count === 6
              ? "xl:col-span-2"
              : count === 5
                ? index < 3
                  ? "xl:col-span-2"
                  : "xl:col-span-3"
                : count % 2 !== 0 && isLast
                  ? "xl:col-span-6"
                  : "xl:col-span-3";

        return (
          <div
            key={regulator.id}
            className={`min-w-0 ${tabletClass} ${desktopClass}`}
          >
            <RegulatorCard regulator={regulator} />
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   QUICK REGULATORY DIRECTORY
========================================================= */

function RegulatorDirectory() {
  const targetIds = new Set(
    TARGET_MARKETS.flatMap((market) => market.regulators)
  );

  const orderedRegulators = [
    ...REGULATORS.filter((regulator) =>
      targetIds.has(regulator.id)
    ),

    ...REGULATORS.filter(
      (regulator) => !targetIds.has(regulator.id)
    ),
  ];

  const count = orderedRegulators.length;

  return (
    <div className="!my-4 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white sm:!my-6">
      <PanelHeader title="Quick International Complaint Directory">
        <Globe2
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-6 gap-1.5 p-2.5 md:grid-cols-10 md:gap-2 md:p-4">
        {orderedRegulators.map((regulator, index) => {
          const mobileRemainder = count % 3;

          const desktopRemainder = count % 5;

          const isMobileLastRow =
            mobileRemainder !== 0 &&
            index >= count - mobileRemainder;

          const isDesktopLastRow =
            desktopRemainder !== 0 &&
            index >= count - desktopRemainder;

          const mobileClass =
            isMobileLastRow && mobileRemainder === 2
              ? "col-span-3"
              : isMobileLastRow && mobileRemainder === 1
                ? "col-span-6"
                : "col-span-2";

          const desktopClass =
            isDesktopLastRow && desktopRemainder === 2
              ? "md:col-span-5"
              : isDesktopLastRow && desktopRemainder === 1
                ? "md:col-span-10"
                : "md:col-span-2";

          return (
            <a
              key={regulator.id}
              href={`#regulator-${regulator.id}`}
              title={regulator.name}
              aria-label={`${regulator.code} - ${regulator.country}`}
              className={`flex min-h-[40px] min-w-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-[#f8fafc] px-2 py-2 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:min-h-[48px] sm:gap-2 sm:px-3 ${mobileClass} ${desktopClass}`}
            >
              <span className="flex w-[25px] shrink-0 items-center justify-center sm:w-[31px]">
                <FlagBadge
                  flag={regulator.flag}
                  size="sm"
                />
              </span>

              <span className="min-w-0 flex-1 whitespace-nowrap text-center text-[10px] font-black leading-5 text-[#102747] sm:text-[12px] xl:text-[14px]">
                {regulator.code}
              </span>
            </a>
          );
        })}
      </div>

      <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600">
        Select the authority responsible for the legal
        entity holding your trading account, rather than
        assuming that your country of residence determines
        the applicable regulatory framework.
      </div>
    </div>
  );
}

/* =========================================================
   LICENCE SEARCH CTA
========================================================= */

function LicenseSearchCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl bg-[#102747] p-4 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#b8d8ff] sm:h-12 sm:w-12">
          <Search size={27} />
        </span>

        <div className="min-w-0">
          <div className="text-[16px] font-black leading-7 !text-white sm:text-[20px] sm:leading-8">
            Identify the Regulator Responsible for Your Account
          </div>

          <div className="mt-1 text-[12px] leading-6 text-slate-300 sm:leading-7">
            Search the Broker Alarab regulatory licence
            database by broker name or licence number,
            then confirm the information through the
            official regulatory register.
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <Link
          href={LINKS.licenseSearch}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9] sm:text-[13px]"
        >
          <Search
            size={18}
            className="shrink-0"
          />

          Search Broker Licences
        </Link>

        <Link
          href={LINKS.verifyLicense}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-white px-3 text-center text-[12px] font-black !text-[#102747] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >
          <ShieldCheck
            size={18}
            className="shrink-0"
          />

          How to Verify a Broker Licence
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   WITHDRAWAL COMPLAINT CHECKS
========================================================= */

function WithdrawalChecks() {
  const items = [
    {
      title: "Withdrawal Pending",

      action:
        "Check the stated processing period and request a written explanation of the delay.",

      style: "border-blue-200 bg-blue-50",

      iconColor: "text-[#176ac8]",

      icon: Clock3,
    },
    {
      title: "Incomplete Verification",

      action:
        "Review identity and source-of-funds requirements. Submit documents only through secure official channels.",

      style: "border-slate-200 bg-[#f8fafc]",

      iconColor: "text-slate-600",

      icon: FileText,
    },
    {
      title: "Unexplained Rejection",

      action:
        "Request the contractual or regulatory basis for rejection, then submit a formal complaint if necessary.",

      style: "border-amber-200 bg-amber-50",

      iconColor: "text-amber-700",

      icon: AlertTriangle,
    },
    {
      title: "Payment to Release Funds",

      action:
        "Do not send additional money to suspicious platforms claiming that a payment is required to unlock your balance.",

      style: "border-red-200 bg-red-50",

      iconColor: "text-[#c34b45]",

      icon: ShieldAlert,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className={`rounded-xl border p-3 sm:p-4 ${item.style}`}
          >
            <div className="flex items-center gap-2 text-[13px] font-black text-[#102747] sm:text-[14px]">
              <Icon
                size={22}
                className={`shrink-0 ${item.iconColor}`}
              />

              {item.title}
            </div>

            <div className="mt-2 text-[12px] leading-6 text-slate-700 sm:text-[13px] sm:leading-7">
              {item.action}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   EMERGENCY ACTIONS FOR SUSPECTED FOREX FRAUD
========================================================= */

function FraudEmergencyCard() {
  const actions = [
    {
      icon: Ban,

      title: "Stop Sending Additional Money",

      text:
        "Do not pay suspicious taxes, release fees or additional deposits requested by the platform.",
    },
    {
      icon: CreditCard,

      title: "Contact Your Bank or Payment Provider",

      text:
        "Request an immediate review of the payment and ask about available dispute, recall or tracing procedures.",
    },
    {
      icon: FolderOpen,

      title: "Preserve the Original Evidence",

      text:
        "Keep payment records, communications, website addresses and beneficiary information.",
    },
    {
      icon: LockKeyhole,

      title: "Secure Your Accounts and Devices",

      text:
        "Remove unauthorized remote access and change compromised passwords using a trusted device.",
    },
    {
      icon: ShieldAlert,

      title: "Report the Incident",

      text:
        "Contact the relevant law enforcement, cybercrime or financial regulatory authorities.",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-red-200 bg-white">
      <div className="flex items-center gap-2 bg-[#b73535] px-4 py-3 text-white sm:py-4">
        <ShieldAlert
          size={25}
          className="shrink-0"
        />

        <span className="text-[14px] font-black sm:text-[17px]">
          What to Do If You Suspect Forex Fraud
        </span>
      </div>

      <div className="divide-y divide-red-100 p-3 sm:p-4">
        {actions.map((action, index) => {
          const Icon = action.icon;

          return (
            <div
              key={action.title}
              className="flex items-start gap-3 px-1 py-2.5 sm:py-3"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#c34b45] sm:h-10 sm:w-10">
                <Icon size={22} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-black text-[#102747] sm:text-[14px]">
                  {index + 1}. {action.title}
                </div>

                <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
                  {action.text}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-red-50 px-4 py-3 text-[12px] font-bold leading-7 text-red-800">
        Do not wait for an internal complaint deadline
        to expire when there are strong indications of
        fraud or unauthorized transactions.
      </div>
    </div>
  );
}

/* =========================================================
   AVAILABLE FUND RECOVERY OPTIONS
========================================================= */

function RecoveryOptions() {
  const options = [
    {
      title: "Settlement with the Broker",

      icon: Scale,

      description:
        "The broker may correct an account error, process an eligible withdrawal or agree to a settlement.",

      limitation:
        "Depends on the facts, evidence and outcome of the complaint review.",
    },
    {
      title: "Financial Dispute Resolution",

      icon: Landmark,

      description:
        "An independent dispute resolution body may investigate the complaint or assist with a settlement.",

      limitation:
        "Subject to jurisdiction, eligibility requirements and applicable award limits.",
    },
    {
      title: "Payment Dispute or Recall",

      icon: CreditCard,

      description:
        "Your payment provider may offer a transaction dispute, chargeback or transfer recall procedure.",

      limitation:
        "Availability depends on payment method, circumstances and applicable deadlines.",
    },
    {
      title: "Legal Proceedings",

      icon: Gavel,

      description:
        "Civil claims, arbitration or criminal investigations may be relevant depending on the circumstances.",

      limitation:
        "Cross-border claims may involve legal expenses and difficulties enforcing decisions.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {options.map((option) => {
        const Icon = option.icon;

        return (
          <div
            key={option.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2 text-[13px] font-black text-[#102747] sm:text-[14px]">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf3fd] text-[#176ac8]">
                <Icon size={21} />
              </span>

              {option.title}
            </div>

            <div className="mt-2 text-[12px] leading-6 text-slate-700 sm:mt-3 sm:text-[13px] sm:leading-7">
              {option.description}
            </div>

            <div className="mt-2 border-t border-slate-200 pt-2 text-[11px] leading-6 text-slate-500 sm:mt-3">
              {option.limitation}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   REGULATORY COMPLAINT TIMEFRAMES
========================================================= */

function ComplaintTimeframes() {
  const rows = [
    {
      flag: "🇬🇧",

      title: "FCA",

      amount: "8",

      unit: "Weeks",

      description:
        "General response period for regulated firms, subject to exceptions.",
    },
    {
      flag: "🇨🇾",

      title: "CySEC",

      amount: "2",

      unit: "Months",

      description:
        "Usual response period, potentially extended to three months.",
    },
    {
      flag: "🇸🇨",

      title: "FSA",

      amount: "21",

      unit: "Business Days",

      description:
        "Provider complaint handling period before escalation.",
    },
  ];

  return (
    <div className="!my-4 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white sm:!my-6">
      <PanelHeader title="Examples of Regulatory Complaint Deadlines">
        <Clock3
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-1 gap-2 p-2.5 md:grid-cols-3 md:gap-3 md:p-4">
        {rows.map((row) => (
          <div
            key={row.title}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 md:p-4"
          >
            <div className="flex items-center justify-between gap-2 md:flex-wrap">
              <div className="flex items-center gap-2">
                <FlagBadge
                  flag={row.flag}
                  size="sm"
                />

                <span className="text-[14px] font-black text-[#102747] sm:text-[16px]">
                  {row.title}
                </span>
              </div>

              <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                <span className="text-[23px] font-black leading-none text-[#176ac8] md:text-[30px]">
                  {row.amount}
                </span>

                <span className="text-[10px] font-bold text-[#176ac8] md:text-[12px]">
                  {row.unit}
                </span>
              </div>
            </div>

            <div className="mt-2 text-[11px] leading-5 text-slate-600 md:text-[12px] md:leading-7">
              {row.description}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2 text-[10px] leading-5 text-slate-600 sm:text-[11px]">
        These periods relate to complaint responses or
        escalation requirements. They are not guaranteed
        deadlines for resolving disputes or recovering money.
      </div>
    </div>
  );
}

/* =========================================================
   INTERNATIONAL PRACTICAL COMPLAINT CASES
========================================================= */

const CASES = [
  {
    flag: "🇲🇾",

    country: "Malaysia",

    title: "A Rejected $5,000 Withdrawal",

    amount: "$5,000",

    color: "#176ac8",

    issue:
      "A Malaysian trader requests a withdrawal of available funds, but the forex broker repeatedly delays processing without providing a clear explanation.",

    steps: [
      "Review withdrawal conditions and available account funds.",

      "Preserve the withdrawal reference and correspondence.",

      "Identify the legal entity and applicable regulator.",

      "Submit a formal complaint and escalate when eligible.",
    ],

    result:
      "The broker may process the withdrawal or provide a legitimate reason for the delay. If the dispute remains unresolved, the applicable dispute resolution procedure should be examined.",
  },
  {
    flag: "🇦🇺",

    country: "Australia",

    title: "Closure of an Account Holding $12,000",

    amount: "$12,000",

    color: "#102747",

    issue:
      "An Australian trader receives an account closure notice while the latest account statement still shows a remaining balance.",

    steps: [
      "Request written clarification and review the client agreement.",

      "Obtain a final trading account statement.",

      "Identify any disputed transactions or outstanding obligations.",

      "Refer an eligible unresolved complaint to AFCA if the contracting entity is covered.",
    ],

    result:
      "The broker may have valid contractual or regulatory reasons for closing the account, but the treatment of remaining funds must be assessed against the relevant terms and legal obligations.",
  },
  {
    flag: "🇮🇩",

    country: "Indonesia",

    title: "A Fake Platform Demanding Release Fees",

    amount: null,

    color: "#c34b45",

    issue:
      "An Indonesian trader is asked to make an additional payment described as a tax or security deposit before a suspicious trading platform will release the displayed balance.",

    steps: [
      "Stop sending any additional payments.",

      "Preserve payment receipts, messages and website information.",

      "Contact the bank or payment provider immediately.",

      "Report the incident to the relevant Indonesian authorities.",
    ],

    result:
      "A balance displayed on a suspicious trading platform is not proof that real, recoverable funds exist.",
  },
];

function PracticalCases() {
  return (
    <div className="!my-6 space-y-4">
      {CASES.map((item, index) => (
        <div
          key={item.title}
          className="overflow-hidden rounded-2xl border border-[#dce6ef] bg-white"
        >
          <div
            className="flex items-center gap-3 px-4 py-3 text-white sm:py-3.5"
            style={{
              backgroundColor: item.color,
            }}
          >
            <FlagBadge flag={item.flag} />

            <div className="min-w-0 flex-1">
              <div className="text-[11px] text-white/80">
                Case {index + 1} — {item.country}
              </div>

              <div className="mt-0.5 text-[13px] font-black leading-6 sm:text-[16px] sm:leading-7">
                {item.title}
              </div>
            </div>
          </div>

          <div className="p-3 sm:p-4">
            {item.amount && (
              <div className="mb-3 rounded-xl bg-[#f3f7fb] p-2.5 text-center sm:p-3">
                <div className="text-[11px] font-bold text-slate-500">
                  Hypothetical Disputed Amount
                </div>

                <div className="mt-1 text-[25px] font-black text-[#102747] sm:text-[29px]">
                  {item.amount}
                </div>
              </div>
            )}

            <div className="text-[12px] leading-6 text-slate-700 sm:text-[13px] sm:leading-7">
              {item.issue}
            </div>

            <div className="mt-3 space-y-2 sm:mt-4">
              {item.steps.map((step, stepIndex) => (
                <div
                  key={step}
                  className="flex items-start gap-2 rounded-lg bg-[#f8fafc] p-2.5"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#eaf3fd] text-[11px] font-black text-[#176ac8]">
                    {stepIndex + 1}
                  </span>

                  <div className="text-[12px] leading-6 text-slate-700">
                    {step}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-lg border border-[#dce6ef] bg-[#f3f7fb] p-3">
              <div className="text-[12px] font-black text-[#102747]">
                Possible Outcome
              </div>

              <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:leading-7">
                {item.result}
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="text-[11px] leading-6 text-slate-500">
        All scenarios are hypothetical examples for
        educational purposes. They do not refer to
        actual brokers, real customers or guaranteed outcomes.
      </div>
    </div>
  );
}

/* =========================================================
   RELATED INVESTOR PROTECTION GUIDES
========================================================= */

function RelatedProtectionGuides() {
  const guides = [
    {
      title: "How to Identify Forex Broker Scams",

      href: LINKS.scamBrokers,

      icon: ShieldAlert,

      text:
        "Recognize fraudulent platforms, cloned licences and misleading investment claims.",
    },
    {
      title: "How to Verify a Forex Broker Licence",

      href: LINKS.verifyLicense,

      icon: ShieldCheck,

      text:
        "Check legal entities, licence numbers and authorized financial activities.",
    },
    {
      title: "Forex Broker Withdrawal Guide",

      href: LINKS.withdrawals,

      icon: Wallet,

      text:
        "Understand withdrawal requirements, processing times and common restrictions.",
    },
    {
      title: "FCA Regulation and Investor Protection",

      href: LINKS.fca,

      icon: Landmark,

      text:
        "Explore the UK regulatory framework and the scope of FCA authorization.",
    },
    {
      title: "ASIC Regulation and Investor Protection",

      href: LINKS.asic,

      icon: Scale,

      text:
        "Understand Australia's financial regulatory framework and licensing requirements.",
    },
    {
      title: "Forex Broker Regulatory Licences",

      href: LINKS.licenses,

      icon: Search,

      text:
        "Explore international financial authorities and broker legal entities.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {guides.map((guide) => {
        const Icon = guide.icon;

        return (
          <Link
            key={guide.href}
            href={guide.href}
            className="group flex min-w-0 items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf3fd] text-[#176ac8] sm:h-10 sm:w-10">
              <Icon size={22} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-[12px] font-black leading-6 text-[#102747] group-hover:text-[#176ac8] sm:text-[13px]">
                {guide.title}
              </span>

              <span className="mt-1 block text-[11px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {guide.text}
              </span>
            </span>

            <ArrowRight
              size={16}
              className="mt-1 shrink-0 text-[#176ac8]"
            />
          </Link>
        );
      })}
    </div>
  );
}

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-5 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="Official Regulatory Sources and Complaint Channels">
        <BookOpen
          size={21}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="divide-y divide-slate-100">
        {sources.map((source, index) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-3 py-2.5 !no-underline transition hover:bg-blue-50 sm:px-3.5 sm:py-3"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#eaf3fd] text-[10px] font-black text-[#176ac8] sm:h-7 sm:w-7 sm:text-[11px]">
              {index + 1}
            </span>

            <span className="min-w-0 flex-1 break-words text-[11px] font-bold leading-5 text-[#102747] sm:text-[13px] sm:leading-6">
              {source.title}
            </span>

            <ExternalLink
              size={15}
              className="shrink-0 text-[#176ac8]"
            />
          </a>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   END OF PART 2
   PART 3 — FAQ AND COMPLETE ARTICLE CONTENT
========================================================= */
/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "How do I file a complaint against a forex broker?",

    answer:
      "Identify the broker's legal entity and regulatory licence, document the dispute and submit a formal written complaint to its compliance or complaints department. Request a complaint reference number and written response. If the dispute remains unresolved, check whether you can escalate it to the relevant financial regulator or independent dispute resolution service.",
  },
  {
    question:
      "Where can I complain if my forex broker refuses withdrawals?",

    answer:
      "Start by reviewing the broker's withdrawal conditions and requesting a written explanation. Submit a formal complaint to the broker and identify the regulatory authority responsible for your account. If there are indications of fraud, contact your bank or payment provider and the relevant authorities immediately.",
  },
  {
    question:
      "Can I file a complaint against a regulated forex broker?",

    answer:
      "Yes. Regulation does not eliminate the possibility of financial disputes or operational errors. Clients may complain about withdrawals, trade execution, account closures, undisclosed fees or unauthorized transactions, subject to the applicable regulatory framework.",
  },
  {
    question:
      "How do I complain about an FCA-regulated forex broker?",

    answer:
      "Submit a formal complaint directly to the FCA-regulated firm. If the complaint remains unresolved or the applicable response deadline expires, eligible customers may refer the dispute to the Financial Ombudsman Service. Reporting misconduct to the FCA is a separate regulatory process.",
  },
  {
    question:
      "How do I complain about a forex broker in Australia?",

    answer:
      "Use the financial firm's internal dispute resolution procedure first. Eligible customers may escalate unresolved disputes to the Australian Financial Complaints Authority, or AFCA. Suspected regulatory misconduct may also be reported to ASIC.",
  },
  {
    question:
      "How do I file a complaint with CySEC?",

    answer:
      "Submit a written complaint to the Cyprus Investment Firm and obtain its complaint reference number. You may report the complaint to CySEC and check whether an unresolved financial dispute can be referred to the Cyprus Financial Ombudsman. CySEC does not generally adjudicate individual compensation claims.",
  },
  {
    question:
      "How do I report a forex broker in Malaysia?",

    answer:
      "Identify the financial institution and the applicable regulatory authority. Complaints involving capital market activities may be reported to Securities Commission Malaysia. Eligible disputes involving participating financial institutions may be referred to the Financial Markets Ombudsman Service, or FMOS.",
  },
  {
    question:
      "Where can I report a forex broker in Indonesia?",

    answer:
      "The appropriate authority depends on the product and legal entity. Following Indonesia's 2025 regulatory transition, certain financial derivatives fall under OJK or Bank Indonesia. Use the applicable consumer complaint channel and report suspected investment fraud to the relevant authorities.",
  },
  {
    question:
      "How do I complain about a forex broker in Thailand?",

    answer:
      "Contact Thailand's SEC for suspected misconduct involving securities or derivatives within its jurisdiction. Foreign exchange-related matters may involve other authorities, including the Bank of Thailand. Contact your payment provider and local authorities immediately if fraud is suspected.",
  },
  {
    question:
      "How do I complain about a forex broker in Singapore?",

    answer:
      "Raise the complaint with the financial institution first. Eligible unresolved disputes may be referred to FIDReC. Suspected regulatory breaches can be reported to MAS, although MAS does not generally resolve individual compensation disputes.",
  },
  {
    question:
      "Can I report an offshore forex broker in Vietnam or the Philippines?",

    answer:
      "Yes, suspected unauthorized investment activities or fraud may be reported to the relevant local authorities. However, local regulators may not have jurisdiction over every offshore forex broker. Identify the contracting entity and contact your bank or payment provider if funds are at risk.",
  },
  {
    question:
      "How do I report a forex broker in South Africa?",

    answer:
      "Verify the broker's legal entity and regulatory permissions. Report suspected misconduct to the FSCA where appropriate. Individual disputes may need to be referred to the relevant financial ombud, depending on the product, service and applicable jurisdiction.",
  },
  {
    question:
      "How do I file a forex broker complaint in Kenya?",

    answer:
      "Check whether the broker is licensed by Kenya's Capital Markets Authority. Submit a formal complaint to the broker and use the CMA complaint procedure where the matter falls within its jurisdiction. Offshore entities may require a different complaint route.",
  },
  {
    question:
      "Where can traders in Nigeria and Ghana report forex fraud?",

    answer:
      "Suspected unauthorized investment schemes may be reported to the relevant securities regulator or law enforcement authorities. Contact your bank promptly if fraud is suspected. SEC Nigeria and SEC Ghana do not automatically have jurisdiction over every international retail forex broker.",
  },
  {
    question:
      "Can I complain about a forex broker regulated in Seychelles?",

    answer:
      "Yes, provided the entity and complaint fall within the jurisdiction of the Seychelles Financial Services Authority. Its complaint procedure requires allowing the financial service provider 21 business days to determine the complaint before escalation, subject to the applicable requirements.",
  },
  {
    question:
      "How long does a forex broker complaint take?",

    answer:
      "Complaint handling periods differ between jurisdictions and financial products. The FCA generally requires firms to respond within eight weeks, subject to exceptions. Other regulators apply different timeframes. Independent dispute resolution or legal proceedings may take additional time.",
  },
  {
    question:
      "Can I recover trading losses from a forex broker?",

    answer:
      "Ordinary trading losses do not automatically create a right to compensation. A claim may be possible if evidence establishes a relevant contractual breach, regulatory violation or other legal responsibility that caused financial harm.",
  },
  {
    question:
      "Can I recover money from a fraudulent forex broker?",

    answer:
      "Recovery may be possible in some cases, but it is not guaranteed. The outcome depends on the payment method, speed of reporting, availability of evidence, ability to trace funds and applicable legal remedies.",
  },
  {
    question:
      "Do I need a lawyer to file a forex broker complaint?",

    answer:
      "Many internal complaints and independent financial dispute resolution procedures can be used without a lawyer. Qualified legal advice may be appropriate for complex disputes, substantial financial claims or cross-border enforcement proceedings.",
  },
  {
    question:
      "Can I complain about slippage or stop-loss execution?",

    answer:
      "Yes, you can request a review of trade execution if you believe the broker failed to follow its execution policy or contractual obligations. However, slippage can occur naturally during changing market conditions and is not, by itself, proof of manipulation.",
  },
  {
    question:
      "Are forex recovery companies legitimate?",

    answer:
      "Some legal and professional services may be legitimate, but guaranteed recovery claims, unexpected requests for release fees and impersonation of regulators are serious warning signs. Independently verify the provider's credentials, fees and legal authority before engaging its services.",
  },
  {
    question:
      "Does Broker Alarab provide fund recovery services?",

    answer:
      "No. Broker Alarab provides educational information, broker reviews and regulatory licence resources. It does not represent clients in legal proceedings, receive compensation claims on their behalf, hold client funds or guarantee financial recovery.",
  },
];

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData() {
  const schema = {
    "@context": "https://schema.org",

    "@type": "FAQPage",

    mainEntity: FAQs.map((faq) => ({
      "@type": "Question",

      name: faq.question,

      acceptedAnswer: {
        "@type": "Answer",

        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default function ForexBrokerComplaintPage() {
  return (
    <ArticleLayout
      language="en"
      slug={SLUG}
      title={ARTICLE.titleMain}
      titleHighlight={ARTICLE.titleHighlight}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType={ARTICLE.articleType}
      breadcrumbTitle={ARTICLE.breadcrumb}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={ARTICLE.heroAlt}
      heroImageCaption={ARTICLE.heroCaption}
      contents={contents}
      structuredData={
        <>
          <ArticleStructuredData config={ARTICLE_SEO} />

          <FAQStructuredData />
        </>
      }
      introduction={
        <>
          <Paragraph>
            Is your forex broker refusing to process a
            withdrawal? Has your trading account been
            suspended without a clear explanation? Or do
            you believe that your trades were executed
            contrary to the broker's published trading
            conditions? Filing a formal forex broker
            complaint may help you establish what happened
            and identify the available options for
            resolving the dispute.
          </Paragraph>

          <Paragraph>
            Complaints against forex and CFD brokers are
            not limited to investment scams. Disputes may
            also arise with regulated financial institutions
            over withdrawals, account closures, trading
            fees, order execution and the handling of
            client funds.
          </Paragraph>

          <Paragraph>
            This international guide explains how to file
            a complaint against a forex broker, identify
            the responsible financial regulator, prepare
            supporting evidence and escalate unresolved
            disputes. It includes ready-to-copy complaint
            templates and official regulatory resources
            for traders across Europe, Australia,
            Southeast Asia and Africa.
          </Paragraph>
        </>
      }
    >

      {/* =================================================
          SECTION 01
          HOW TO FILE A FOREX BROKER COMPLAINT
      ================================================= */}

      <ArticleSection
        id="how-to-complain"
        eyebrow="Forex Broker Complaint Guide"
        title="How to File a Complaint Against a Forex Broker"
      >
        <Paragraph>
          The first step in filing a forex broker
          complaint is to determine whether you are
          dealing with a financial dispute involving a
          legitimate company or a potentially fraudulent
          investment platform.
        </Paragraph>

        <Paragraph>
          When the dispute involves a regulated financial
          institution, the usual procedure is to submit
          a formal complaint directly to the company.
          If the matter cannot be resolved internally,
          eligible customers may be able to escalate it
          to a financial ombudsman, dispute resolution
          service or regulatory authority.
        </Paragraph>

        <Paragraph>
          Suspected forex fraud requires a different
          approach. Protecting your remaining funds,
          contacting your payment provider and preserving
          evidence should take priority over waiting for
          a response from a suspicious platform.
        </Paragraph>

        <ComplaintDecisionFlow />

        <SubHeading>
          Who Is Responsible for Your Trading Account?
        </SubHeading>

        <Paragraph>
          The brand displayed on a trading platform is
          not necessarily the legal entity responsible
          for receiving deposits, holding client funds
          or executing trades. International brokerage
          groups may operate through several licensed
          subsidiaries across different jurisdictions.
        </Paragraph>

        <Paragraph>
          Before submitting a complaint, review your
          client agreement, account opening documents
          and deposit confirmations to identify the
          company with which you actually contracted.
        </Paragraph>

        <Note title="Filing a Complaint Does Not Guarantee Compensation">
          A formal complaint creates a documented
          record of your dispute. However, the outcome
          depends on the available evidence, legal
          responsibility, regulatory jurisdiction and
          eligibility for any applicable dispute
          resolution mechanism.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
          TYPES OF VALID FOREX BROKER COMPLAINTS
      ================================================= */}

      <ArticleSection
        id="valid-complaints"
        eyebrow="Common Forex Trading Disputes"
        title="When Can You File a Complaint Against a Forex Broker?"
      >
        <Paragraph>
          Traders may submit complaints when they believe
          that a broker has failed to deliver an agreed
          financial service, applied incorrect account
          conditions or acted contrary to relevant
          contractual or regulatory obligations.
        </Paragraph>

        <Paragraph>
          You do not necessarily need to establish a
          regulatory violation before requesting a formal
          investigation. A complaint may be used to ask
          the company to explain its conduct and review
          the circumstances surrounding a disputed
          transaction.
        </Paragraph>

        <ComplaintTypeCards />

        <SubHeading>
          Can Trading Losses Justify a Broker Complaint?
        </SubHeading>

        <Paragraph>
          Forex and CFD trading involves market risk.
          Losses caused by adverse price movements,
          leverage, widening spreads or the application
          of published margin requirements do not
          automatically establish broker misconduct.
        </Paragraph>

        <Paragraph>
          During periods of limited liquidity or
          increased market volatility, execution prices
          may differ from the prices requested by
          traders. This is commonly known as slippage.
          Such differences should be evaluated against
          the broker's execution policy and the actual
          market conditions at the time of the trade.
        </Paragraph>

        <Paragraph>
          A legitimate complaint may arise where there
          is evidence of an execution error, unauthorized
          trading, misleading information or a failure
          to follow applicable contractual obligations.
        </Paragraph>

        <WarningBox title="Trading Losses Are Not Automatically Compensable">
          Losing money in a trading account is different
          from suffering financial harm caused by a
          broker's misconduct. A compensation claim
          generally requires evidence connecting the
          alleged wrongdoing to the financial loss.
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 03
          FINANCIAL DISPUTES VS FOREX FRAUD
      ================================================= */}

      <ArticleSection
        id="dispute-vs-fraud"
        eyebrow="Financial Dispute or Investment Scam"
        title="What Is the Difference Between a Financial Dispute and Forex Fraud?"
      >
        <Paragraph>
          A financial dispute may arise from a
          disagreement between a trader and a broker
          concerning account conditions, payment
          processing, trade execution or another
          financial service.
        </Paragraph>

        <Paragraph>
          Forex fraud, by contrast, may involve deliberate
          deception, unauthorized investment solicitation,
          impersonation of licensed companies or the
          misappropriation of deposited funds.
        </Paragraph>

        <DisputeComparison />

        <Paragraph>
          A delayed withdrawal does not necessarily mean
          that a broker is fraudulent. However, repeated
          requests for additional payments, unverifiable
          regulatory licences, personal bank accounts
          and guaranteed investment returns may indicate
          more serious risks.
        </Paragraph>

        <Paragraph>
          Some fraudulent platforms display fictitious
          profits to encourage customers to deposit more
          money. The apparent trading balance may not
          correspond to funds held with a legitimate
          financial institution.
        </Paragraph>

        <Paragraph>
          For additional information, read our guide on{" "}
          <InternalLink href={LINKS.scamBrokers}>
            how to identify forex broker scams
          </InternalLink>
          , which explains cloned licences, suspicious
          investment offers and other common warning
          signs.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 04
          FORMAL COMPLAINT PROCEDURE
      ================================================= */}

      <ArticleSection
        id="complaint-steps"
        eyebrow="Step-by-Step Complaint Process"
        title="7 Steps to File a Formal Forex Broker Complaint"
      >
        <Paragraph>
          A structured complaint is generally more useful
          than a series of informal support messages.
          It provides the company and any subsequent
          dispute resolution authority with a clear
          record of the events, disputed amounts and
          requested resolution.
        </Paragraph>

        <ComplaintSteps />

        <SubHeading>
          What Should You Request in Your Complaint?
        </SubHeading>

        <Paragraph>
          Clearly identify the action you want the broker
          to take. Depending on the circumstances, this
          could involve reviewing a rejected withdrawal,
          correcting an account error, investigating a
          disputed trade or explaining an unexpected
          account restriction.
        </Paragraph>

        <Paragraph>
          If you are seeking compensation, explain how
          the disputed amount was calculated and why you
          believe the broker is responsible for the loss.
          Distinguish between deposited funds, realized
          trading results, fees and other amounts.
        </Paragraph>

        <SubHeading>
          What If the Broker Does Not Respond?
        </SubHeading>

        <Paragraph>
          Keep evidence showing when your complaint was
          submitted and whether the company acknowledged
          it. Check the applicable complaint handling
          deadline and any conditions for escalating
          the dispute.
        </Paragraph>

        <Paragraph>
          Do not assume that a complaint must be accepted
          simply because the company has failed to
          respond. However, the absence of a response may
          be relevant when determining whether an
          independent dispute resolution process is
          available.
        </Paragraph>

        <Note title="Keep Proof of Your Formal Complaint">
          A routine conversation with customer support
          may not always constitute a formal complaint.
          Use the company's designated complaints
          procedure and retain your submission,
          acknowledgement and reference number.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 05
          REQUIRED DOCUMENTS AND EVIDENCE
      ================================================= */}

      <ArticleSection
        id="required-documents"
        eyebrow="Preparing Your Complaint File"
        title="Documents Required to File a Forex Broker Complaint"
      >
        <Paragraph>
          Financial regulators and dispute resolution
          bodies may require different information
          depending on the nature of the complaint.
          Preparing an organized evidence file can help
          establish the relevant facts and reduce
          unnecessary delays.
        </Paragraph>

        <DocumentsChecklist />

        <SubHeading>
          Evidence Required for Trade Execution Disputes
        </SubHeading>

        <Paragraph>
          If the complaint involves a trading order,
          retain the trade reference number, instrument,
          order type, position size, requested price,
          executed price and the exact time of the
          transaction.
        </Paragraph>

        <Paragraph>
          Where available, preserve MetaTrader 4,
          MetaTrader 5 or other trading platform logs
          showing the submission and execution of the
          disputed order.
        </Paragraph>

        <Paragraph>
          Remember that the trading platform may use a
          different server timezone from your local
          timezone. Comparing records without accounting
          for these differences may produce misleading
          conclusions.
        </Paragraph>

        <SubHeading>
          Evidence Required for Withdrawal Disputes
        </SubHeading>

        <Paragraph>
          Include the original withdrawal confirmation,
          payment method, requested amount, submission
          date and the latest available status. Retain
          any correspondence concerning additional
          verification requirements or reasons for
          rejection.
        </Paragraph>

        <Paragraph>
          Preserve original files and communications
          without modifying their contents. Sensitive
          personal information should only be shared
          through verified official complaint channels
          where necessary.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 06
          READY-TO-COPY COMPLAINT TEMPLATES
      ================================================= */}

      <ArticleSection
        id="complaint-templates"
        eyebrow="Free Forex Broker Complaint Templates"
        title="Forex Broker Complaint Letter Templates"
      >
        <Paragraph>
          The following templates provide a practical
          starting point for submitting a written
          complaint to a forex broker or escalating an
          unresolved dispute.
        </Paragraph>

        <Paragraph>
          Replace the information in brackets with
          accurate details relating to your account.
          Include only relevant facts and supporting
          documents, and avoid making allegations
          that cannot be supported by evidence.
        </Paragraph>

        <SubHeading>
          General Forex Broker Complaint Template
        </SubHeading>

        <Paragraph>
          Use this template for account-related disputes,
          unexpected fees, execution issues, unauthorized
          transactions or other financial service
          complaints.
        </Paragraph>

        <ComplaintTemplate
          title="Formal Forex Broker Complaint"
          text={TEMPLATE_EN}
          language="en"
          direction="ltr"
        />

        <SubHeading>
          Forex Broker Withdrawal Complaint Template
        </SubHeading>

        <Paragraph>
          If your broker has delayed, rejected or failed
          to explain a withdrawal request, use the
          following template to request a formal review.
        </Paragraph>

        <ComplaintTemplate
          title="Formal Withdrawal Complaint"
          text={TEMPLATE_WITHDRAWAL}
          language="en"
          direction="ltr"
        />

        <SubHeading>
          Financial Regulator Complaint Escalation Template
        </SubHeading>

        <Paragraph>
          The following template can be adapted when
          escalating an unresolved complaint to a
          regulatory authority, financial ombudsman
          or independent dispute resolution service.
        </Paragraph>

        <ComplaintTemplate
          title="Regulatory Complaint Escalation"
          text={TEMPLATE_ESCALATION}
          language="en"
          direction="ltr"
        />

        <Note title="Use the Official Form Where Required">
          These templates are educational examples,
          not approved government complaint forms.
          Some authorities require submissions through
          a dedicated online portal. Always follow the
          current instructions published by the
          relevant authority.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 07
          FOREX BROKER WITHDRAWAL PROBLEMS
      ================================================= */}

      <ArticleSection
        id="withdrawal-complaints"
        eyebrow="Withdrawal Disputes and Payment Problems"
        title="What to Do If Your Forex Broker Refuses to Pay Withdrawals"
      >
        <Paragraph>
          Withdrawal problems are a common reason for
          complaints against forex and CFD brokers.
          However, the appropriate response depends on
          why the withdrawal has been delayed or
          rejected.
        </Paragraph>

        <Paragraph>
          Start by checking whether the requested
          amount is actually available for withdrawal.
          Open positions, margin requirements, unsettled
          transactions and payment verification
          procedures may affect the amount that can
          be withdrawn.
        </Paragraph>

        <WithdrawalChecks />

        <SubHeading>
          Legitimate Reasons for Withdrawal Delays
        </SubHeading>

        <StaticChecklist
          items={[
            "Outstanding identity or address verification.",
            "Payment method ownership verification.",
            "Source-of-funds or other compliance reviews.",
            "Insufficient available funds after margin requirements.",
            "Processing delays involving banks or payment providers.",
            "Restrictions imposed by applicable contractual or legal obligations.",
          ]}
        />

        <Paragraph>
          A regulated financial institution may be
          required to conduct anti-money laundering
          and customer due diligence checks. In some
          circumstances, legal restrictions may limit
          the information the institution can disclose
          about a particular review.
        </Paragraph>

        <Paragraph>
          Nevertheless, you can use the broker's
          complaints procedure to request an assessment
          of how the account or withdrawal request has
          been handled.
        </Paragraph>

        <SubHeading>
          Warning Signs of a Fraudulent Withdrawal Process
        </SubHeading>

        <WarningBox title="Do Not Send Additional Money to Unlock a Suspicious Account">
          Requests for unexpected taxes, insurance
          payments, security deposits or account
          activation fees to release an apparent
          trading balance may indicate fraud.
          Independently verify such demands and contact
          your bank or the relevant authorities before
          making any further payments.
        </WarningBox>

        <Paragraph>
          For further information about standard
          withdrawal procedures, see our{" "}
          <InternalLink href={LINKS.withdrawals}>
            forex broker withdrawal guide
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 08
          REGULATED FOREX BROKER COMPLAINTS
      ================================================= */}

      <ArticleSection
        id="regulated-broker-complaints"
        eyebrow="Broker Regulation and Legal Entities"
        title="How to File a Complaint Against a Regulated Forex Broker"
      >
        <Paragraph>
          International forex broker brands often operate
          through multiple legal entities. These entities
          may hold licences in the United Kingdom,
          Australia, Cyprus, South Africa, Seychelles
          or other jurisdictions.
        </Paragraph>

        <Paragraph>
          The regulatory protections available to an
          individual trader depend on the contracting
          entity, the financial service provided and
          the rules that apply to that account.
        </Paragraph>

        <LegalEntityDiagram />

        <Paragraph>
          For example, a brokerage group may hold both
          FCA and Seychelles FSA licences. If your
          account was opened under its Seychelles
          subsidiary, you should not assume that you
          have access to the same UK dispute resolution
          mechanisms as customers of its FCA-regulated
          entity.
        </Paragraph>

        <SubHeading>
          How to Identify the Correct Regulatory Licence
        </SubHeading>

        <StaticChecklist
          items={[
            "Locate the legal company name in your client agreement.",
            "Identify the licence number associated with that company.",
            "Check the official regulator's register.",
            "Confirm that the licence covers the relevant financial activity.",
            "Match the broker's website and contact details against official records.",
            "Review the complaint handling and dispute resolution terms applicable to your account.",
          ]}
        />

        <LicenseSearchCTA />

        <Paragraph>
          A regulatory licence should be checked at
          entity level, rather than relying on logos
          or general statements displayed on a broker's
          homepage.
        </Paragraph>

        <Paragraph>
          Our guide on{" "}
          <InternalLink href={LINKS.verifyLicense}>
            how to verify a forex broker licence
          </InternalLink>{" "}
          explains the steps involved in identifying
          authorized financial firms and checking
          their regulatory permissions.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 09
          INTERNATIONAL REGULATOR DIRECTORY
      ================================================= */}

      <ArticleSection
        id="regulator-complaints"
        eyebrow="Global Financial Regulators"
        title="International Forex Broker Complaint Directory"
      >
        <Paragraph>
          Financial regulators perform different
          functions depending on their jurisdiction.
          Some investigate regulatory breaches and
          unauthorized financial activities, while
          others operate alongside independent
          organizations that resolve individual
          consumer disputes.
        </Paragraph>

        <Paragraph>
          The following directory covers the principal
          authorities relevant to international forex
          traders, including local regulatory bodies
          and jurisdictions commonly used by global
          brokerage groups.
        </Paragraph>

        <RegulatorDirectory />

        <SubHeading>
          European Regulation: Complaints Under CySEC
        </SubHeading>

        <Paragraph>
          Cyprus is an important regulatory jurisdiction
          for international investment firms. Traders
          dealing with a Cyprus Investment Firm should
          distinguish between reporting a complaint to
          CySEC and seeking an individual financial
          remedy through an eligible dispute resolution
          mechanism.
        </Paragraph>

        <RegulatorGrid ids={["cysec"]} />

        <SubHeading>
          Offshore and International Forex Broker Complaints
        </SubHeading>

        <Paragraph>
          Retail traders in Southeast Asia and Africa
          frequently encounter brokers operating through
          internationally licensed subsidiaries.
          Understanding the complaint procedures of
          these entities is particularly important when
          the trading account is not covered by a
          domestic regulatory licence.
        </Paragraph>

        <RegulatorGrid group="international" />

        <Note title="Regulatory Enforcement Is Different from Compensation">
          A regulator may investigate a complaint,
          sanction a financial institution or restrict
          its activities without issuing an individual
          compensation award. Separate legal or
          dispute resolution procedures may be required
          to pursue a financial remedy.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 10
          UNITED KINGDOM AND AUSTRALIA
      ================================================= */}

      <ArticleSection
        id="uk-australia-complaints"
        eyebrow="UK and Australian Forex Regulation"
        title="How to File Forex Broker Complaints in the UK and Australia"
      >
        <Paragraph>
          The United Kingdom and Australia have
          established financial regulatory frameworks
          that include internal complaint handling
          procedures and independent financial dispute
          resolution services.
        </Paragraph>

        <Paragraph>
          Access to these mechanisms depends on the
          contracting institution, the financial
          service provided, the circumstances of the
          complaint and the applicable eligibility
          requirements.
        </Paragraph>

        <RegulatorGrid ids={["fca", "asic"]} />

        <SubHeading>
          Filing a Forex Broker Complaint in the United Kingdom
        </SubHeading>

        <Paragraph>
          Traders dealing with an FCA-regulated financial
          firm should first use the company's formal
          complaint procedure. The firm will generally
          have up to eight weeks to provide a response,
          although some complaint categories have
          different deadlines.
        </Paragraph>

        <Paragraph>
          If the complaint remains unresolved, eligible
          customers may refer their dispute to the
          Financial Ombudsman Service. Reporting
          suspected misconduct directly to the FCA is
          a separate process and does not ordinarily
          replace an individual compensation claim.
        </Paragraph>

        <Paragraph>
          Learn more about the responsibilities of the{" "}
          <InternalLink href={LINKS.fca}>
            Financial Conduct Authority
          </InternalLink>{" "}
          and the importance of verifying the broker's
          specific FCA authorization.
        </Paragraph>

        <SubHeading>
          Filing a Forex Broker Complaint in Australia
        </SubHeading>

        <Paragraph>
          Australian financial services firms generally
          maintain internal dispute resolution
          procedures. If the internal process does
          not resolve an eligible complaint, customers
          may be able to seek assistance from AFCA.
        </Paragraph>

        <Paragraph>
          ASIC investigates regulatory misconduct and
          supervises financial market participants,
          while AFCA provides external dispute
          resolution within its applicable jurisdiction.
        </Paragraph>

        <Paragraph>
          Traders should verify whether their broker
          operates through an Australian legal entity
          with the relevant permissions, rather than
          assuming that an international group licence
          applies to every account.
        </Paragraph>

        <Paragraph>
          For more details, see our{" "}
          <InternalLink href={LINKS.asic}>
            ASIC regulatory licence guide
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 11
          SOUTHEAST ASIA
      ================================================= */}

      <ArticleSection
        id="southeast-asia-complaints"
        eyebrow="Southeast Asian Forex Markets"
        title="How to Report a Forex Broker in Southeast Asia"
      >
        <Paragraph>
          Forex trading regulations and financial
          complaint procedures differ considerably
          across Southeast Asia. Traders in Indonesia,
          Malaysia, Thailand, Vietnam, the Philippines
          and Singapore should identify both the local
          regulatory framework and the legal entity
          responsible for their trading account.
        </Paragraph>

        <Paragraph>
          Accessing an international trading website
          does not necessarily establish that the
          broker is authorized to provide its services
          within a particular country.
        </Paragraph>

        <RegulatorGrid group="asia" />

        <SubHeading>
          How to File a Forex Broker Complaint in Indonesia
        </SubHeading>

        <Paragraph>
          Indonesia's financial regulatory framework
          underwent an important transition on
          January 10, 2025, when oversight of certain
          financial derivatives and digital financial
          assets was transferred from Bappebti to OJK
          and Bank Indonesia.
        </Paragraph>

        <Paragraph>
          The applicable authority depends on the
          financial product and its underlying assets.
          Traders should confirm whether the complaint
          falls under OJK, Bank Indonesia or another
          relevant institution before submitting it.
        </Paragraph>

        <Paragraph>
          For eligible disputes involving financial
          service providers within OJK's jurisdiction,
          the consumer complaint process and relevant
          financial dispute resolution mechanisms may
          be available.
        </Paragraph>

        <Paragraph>
          If the broker is an offshore entity, verify
          its international licence separately and
          report any suspected fraudulent activities
          through the appropriate Indonesian authorities.
        </Paragraph>

        <OfficialButton href="https://ojk.go.id/en/berita-dan-kegiatan/siaran-pers/Pages/Bappebti-Transfers-Regulation-and-Supervision-Duties-on-Digital-Financial-Assets-Crypto-Assets-and-Derivatives-to-OJK-BI.aspx">
          Indonesia's Official Regulatory Transition Notice
        </OfficialButton>

        <SubHeading>
          How to File a Forex Broker Complaint in Malaysia
        </SubHeading>

        <Paragraph>
          Malaysian traders can contact Securities
          Commission Malaysia regarding complaints
          involving capital market activities within
          its regulatory jurisdiction.
        </Paragraph>

        <Paragraph>
          The Financial Markets Ombudsman Service,
          known as FMOS, was established in January
          2025 through the consolidation of the
          Ombudsman for Financial Services and the
          Securities Industry Dispute Resolution Center.
        </Paragraph>

        <Paragraph>
          FMOS provides an independent dispute
          resolution route for eligible financial
          complaints. Its jurisdiction depends on
          the financial institution, product, nature
          of the claim and applicable eligibility
          rules.
        </Paragraph>

        <Paragraph>
          A forex broker operating from an offshore
          jurisdiction is not automatically covered
          by Malaysian dispute resolution arrangements.
          Check the legal entity before assuming
          that a local complaint mechanism applies.
        </Paragraph>

        <SubHeading>
          How to Report a Forex Broker in Thailand
        </SubHeading>

        <Paragraph>
          Thailand's Securities and Exchange Commission
          provides complaint and reporting channels for
          matters involving securities and derivatives
          within its regulatory jurisdiction.
        </Paragraph>

        <Paragraph>
          Depending on the activity, foreign exchange
          transactions and payment-related matters may
          also involve the Bank of Thailand or other
          authorities.
        </Paragraph>

        <Paragraph>
          Traders encountering unauthorized investment
          solicitation or suspicious withdrawal
          demands should preserve evidence and contact
          the appropriate local authorities and
          payment provider.
        </Paragraph>

        <SubHeading>
          How to Report a Forex Broker in Vietnam
        </SubHeading>

        <Paragraph>
          Traders in Vietnam should distinguish between
          regulated securities activities and offshore
          forex platforms that may operate outside
          the domestic financial licensing framework.
        </Paragraph>

        <Paragraph>
          The State Securities Commission is a relevant
          contact for matters within its securities
          jurisdiction, but it should not be assumed
          to supervise every international forex or
          CFD provider.
        </Paragraph>

        <Paragraph>
          Where an offshore platform is suspected of
          fraud or unauthorized financial activity,
          contact the relevant local authorities and
          your bank or payment service provider.
        </Paragraph>

        <SubHeading>
          How to Report a Forex Broker in the Philippines
        </SubHeading>

        <Paragraph>
          The Philippines Securities and Exchange
          Commission publishes investor advisories
          and accepts reports concerning activities
          within its jurisdiction, including suspected
          unauthorized investment solicitation.
        </Paragraph>

        <Paragraph>
          Traders should verify whether a company has
          permission to provide the specific investment
          service being offered. Ordinary corporate
          registration is not equivalent to a licence
          to provide regulated financial services.
        </Paragraph>

        <Paragraph>
          Suspected investment fraud may also require
          contacting local law enforcement authorities
          and the institution that processed the
          relevant payments.
        </Paragraph>

        <SubHeading>
          How to File a Forex Broker Complaint in Singapore
        </SubHeading>

        <Paragraph>
          In Singapore, consumers should generally
          raise a financial complaint directly with
          the institution concerned before approaching
          an external dispute resolution body.
        </Paragraph>

        <Paragraph>
          Eligible unresolved disputes may be referred
          to the Financial Industry Disputes Resolution
          Centre, known as FIDReC. Suspected regulatory
          misconduct can be reported separately to
          the Monetary Authority of Singapore.
        </Paragraph>

        <Paragraph>
          MAS does not generally adjudicate individual
          compensation disputes. Traders should confirm
          whether their financial institution and
          complaint fall within FIDReC's jurisdiction.
        </Paragraph>

        <Note title="Local Residence Does Not Establish Regulatory Coverage">
          A trader residing in Malaysia, Indonesia,
          Thailand, Vietnam, the Philippines or Singapore
          may hold an account with an offshore legal
          entity. In such cases, the complaint procedure
          associated with that entity may differ
          substantially from the domestic financial
          dispute resolution framework.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 12
          AFRICAN FOREX MARKETS
      ================================================= */}

      <ArticleSection
        id="african-market-complaints"
        eyebrow="African Forex Trading Markets"
        title="How to File Forex Broker Complaints in Africa"
      >
        <Paragraph>
          South Africa, Kenya, Nigeria and Ghana have
          different financial regulatory arrangements.
          Traders should identify whether their broker
          is locally authorized, regulated through an
          international entity or operating without
          the necessary permissions.
        </Paragraph>

        <RegulatorGrid group="africa" />

        <SubHeading>
          How to Report a Forex Broker in South Africa
        </SubHeading>

        <Paragraph>
          The Financial Sector Conduct Authority
          supervises financial sector conduct within
          its jurisdiction. Traders may report suspected
          regulatory misconduct through the appropriate
          FSCA channels.
        </Paragraph>

        <Paragraph>
          Individual compensation claims or contractual
          disputes may require referral to a financial
          ombud or another competent dispute resolution
          body.
        </Paragraph>

        <Paragraph>
          It is important to check whether the financial
          service provider is authorized for the
          particular activity involved. An FSCA licence
          should not be interpreted as permission to
          conduct every type of forex or derivatives
          business.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href={LINKS.fsca}>
            FSCA regulatory licence guide
          </InternalLink>{" "}
          provides further information about verifying
          financial institutions in South Africa.
        </Paragraph>

        <SubHeading>
          How to File a Forex Broker Complaint in Kenya
        </SubHeading>

        <Paragraph>
          Kenya's Capital Markets Authority regulates
          relevant capital market activities, including
          licensed online foreign exchange brokers.
        </Paragraph>

        <Paragraph>
          Traders should verify the broker's local
          legal entity and licence before relying on
          CMA complaint procedures.
        </Paragraph>

        <Paragraph>
          Where the company and financial activity fall
          within CMA's jurisdiction, customers can use
          the applicable complaint procedure to report
          an unresolved dispute.
        </Paragraph>

        <Paragraph>
          An international forex broker accepting
          customers from Kenya is not necessarily
          licensed by CMA Kenya. Traders with offshore
          accounts may need to pursue the regulatory
          route applicable to the contracting entity.
        </Paragraph>

        <SubHeading>
          How to Report a Forex Broker in Nigeria
        </SubHeading>

        <Paragraph>
          Nigerian traders encountering unauthorized
          investment solicitation or suspicious online
          trading platforms should consult the latest
          notices published by the Securities and
          Exchange Commission Nigeria.
        </Paragraph>

        <Paragraph>
          SEC Nigeria has issued public warnings
          concerning online retail foreign exchange
          trading and unauthorized investment
          activities.
        </Paragraph>

        <Paragraph>
          A complaint involving an offshore leveraged
          forex account should not automatically be
          treated as an eligible domestic capital
          market dispute. Verify the financial product,
          regulatory authorization and responsible
          authority.
        </Paragraph>

        <Paragraph>
          If fraud is suspected, contact your bank and
          the relevant law enforcement authorities
          without waiting for the platform to respond.
        </Paragraph>

        <OfficialButton href={OFFICIAL.nigeriaForex}>
          SEC Nigeria — Retail Forex Trading Notice
        </OfficialButton>

        <SubHeading>
          How to File a Forex Broker Complaint in Ghana
        </SubHeading>

        <Paragraph>
          SEC Ghana provides a formal complaint channel
          for relevant capital market matters.
          Its complaint procedure directs investors
          to raise the issue with the market operator
          first.
        </Paragraph>

        <Paragraph>
          If the dispute remains unresolved and falls
          within the Commission's jurisdiction, the
          investor may submit a complaint with the
          supporting documentation.
        </Paragraph>

        <Paragraph>
          As with other international markets,
          offshore forex accounts may not be covered
          by domestic capital market dispute procedures.
          Verify the legal entity and the regulatory
          framework governing the account.
        </Paragraph>

        <Note title="Verify the Broker's Actual Local Authorization">
          Local payment options, advertising campaigns
          and customer support do not establish that
          an international forex broker is licensed
          in your country. Verify the contracting
          entity and the scope of its financial
          permissions independently.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 13
          UNREGULATED AND FRAUDULENT BROKERS
      ================================================= */}

      <ArticleSection
        id="unregulated-brokers"
        eyebrow="Reporting Forex Fraud"
        title="How to File a Complaint Against an Unregulated Forex Broker"
      >
        <Paragraph>
          Complaints against unregulated or fraudulent
          forex brokers can be more difficult to
          resolve because there may be no legitimate
          financial institution, identifiable legal
          entity or established regulatory dispute
          resolution mechanism.
        </Paragraph>

        <Paragraph>
          Fraudulent platforms may impersonate licensed
          brokers, use cloned regulatory information or
          create fictitious investment accounts that
          display apparently profitable trading
          results.
        </Paragraph>

        <FraudEmergencyCard />

        <SubHeading>
          Payments Made by Credit or Debit Card
        </SubHeading>

        <Paragraph>
          Contact the card issuer and explain the
          circumstances of the disputed transactions.
          Ask whether a payment dispute or chargeback
          procedure is available.
        </Paragraph>

        <Paragraph>
          Eligibility depends on the transaction,
          card scheme rules, applicable deadlines
          and supporting evidence. A chargeback is
          not a guaranteed method of recovering
          legitimate trading losses.
        </Paragraph>

        <SubHeading>
          Payments Made by Bank Transfer
        </SubHeading>

        <Paragraph>
          Ask your bank whether a transfer recall,
          beneficiary investigation or fraud reporting
          procedure is available.
        </Paragraph>

        <Paragraph>
          Retain the transaction reference number,
          transfer date, payment amount, beneficiary
          name and any other relevant banking records.
        </Paragraph>

        <SubHeading>
          Payments Made Using Cryptocurrency
        </SubHeading>

        <Paragraph>
          Cryptocurrency transactions generally cannot
          be reversed through the blockchain itself.
          Preserve the transaction hash, wallet address,
          network details and any exchange records
          associated with the payment.
        </Paragraph>

        <Paragraph>
          This information may help financial
          institutions, exchanges and law enforcement
          authorities investigate the transaction.
          It does not guarantee that the assets can
          be recovered.
        </Paragraph>

        <OfficialButton href={OFFICIAL.scamReport}>
          FCA Guidance on Reporting Financial Scams
        </OfficialButton>
      </ArticleSection>

      {/* =================================================
          SECTION 14
          FUND RECOVERY AND COMPENSATION
      ================================================= */}

      <ArticleSection
        id="recover-money"
        eyebrow="Financial Remedies and Compensation"
        title="Can You Recover Money from a Forex Broker?"
      >
        <Paragraph>
          Recovering money from a forex broker depends
          on the nature of the financial claim.
          Recovering an available account balance is
          different from seeking compensation for a
          disputed trade or attempting to recover
          funds transferred to a fraudulent platform.
        </Paragraph>

        <RecoveryOptions />

        <SubHeading>
          Can a Financial Ombudsman Award Compensation?
        </SubHeading>

        <Paragraph>
          Some independent financial dispute resolution
          services may assess complaints and issue
          decisions or facilitate settlements within
          their legal powers.
        </Paragraph>

        <Paragraph>
          Eligibility, compensation limits, enforcement
          arrangements and the types of disputes
          covered differ between jurisdictions.
          Traders should review the applicable rules
          before assuming that a particular remedy
          is available.
        </Paragraph>

        <SubHeading>
          Do Investor Compensation Schemes Protect Trading Accounts?
        </SubHeading>

        <Paragraph>
          Some regulatory systems provide compensation
          arrangements for eligible customers of
          financial institutions that fail to meet
          certain financial obligations.
        </Paragraph>

        <Paragraph>
          These arrangements are subject to specific
          conditions, exclusions and compensation
          limits. They should not be confused with
          guarantees against normal market losses or
          the risks associated with leveraged trading.
        </Paragraph>

        <SubHeading>
          Can You Recover Profits Displayed on a Fake Trading Platform?
        </SubHeading>

        <Paragraph>
          An apparent balance on a fraudulent website
          does not establish that the displayed funds
          actually exist.
        </Paragraph>

        <Paragraph>
          When documenting a potential investment
          fraud claim, distinguish between amounts
          you actually transferred, payments you
          received and figures displayed on the
          suspicious platform.
        </Paragraph>

        <WarningBox title="There Is No Guaranteed Forex Recovery Method">
          The availability of compensation depends on
          evidence, legal responsibility, jurisdiction,
          recoverable assets and applicable procedures.
          Be cautious of anyone promising guaranteed
          recovery before independently reviewing
          your circumstances.
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 15
          FOREX RECOVERY SCAMS
      ================================================= */}

      <ArticleSection
        id="recovery-scams"
        eyebrow="Secondary Investment Fraud"
        title="Beware of Forex Fund Recovery Scams"
      >
        <Paragraph>
          Individuals who have lost money through
          investment fraud may subsequently be
          contacted by businesses claiming that
          they can recover the missing funds.
        </Paragraph>

        <Paragraph>
          These schemes are sometimes described as
          recovery room scams. Fraudsters may claim
          to represent regulators, financial
          institutions, law firms or specialist
          asset recovery organizations.
        </Paragraph>

        <Paragraph>
          They may also claim that money has already
          been located but cannot be released until
          the victim pays another fee.
        </Paragraph>

        <div className="!my-5 overflow-hidden rounded-xl border border-red-200 bg-white">
          <div className="flex items-center gap-2 bg-red-50 px-3 py-3 text-[13px] font-black text-[#c34b45] sm:px-4 sm:text-[14px]">
            <ShieldAlert
              size={22}
              className="shrink-0"
            />

            Warning Signs of Fund Recovery Scams
          </div>

          <div className="divide-y divide-red-100">
            {[
              "Guaranteed recovery before reviewing your case.",
              "Unexpected fees required to release supposedly recovered funds.",
              "Claims of special access to regulators or banking systems.",
              "Requests for banking passwords or remote access to your device.",
              "Email addresses and websites impersonating official institutions.",
              "Pressure to make immediate payments without independent verification.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 px-3 py-2.5 sm:px-4 sm:py-3"
              >
                <AlertTriangle
                  size={17}
                  className="mt-1 shrink-0 text-[#c34b45]"
                />

                <span className="text-[12px] leading-6 text-slate-700 sm:text-[13px] sm:leading-7">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Paragraph>
          Legitimate lawyers and professional service
          providers may charge fees. The existence of
          an upfront professional fee does not, by
          itself, establish fraud.
        </Paragraph>

        <Paragraph>
          However, you should independently verify
          the provider's identity, professional
          credentials, scope of service and contractual
          terms. Do not rely on claims of guaranteed
          outcomes or supposed privileged access to
          financial regulators.
        </Paragraph>

        <OfficialButton href={OFFICIAL.recoveryScams}>
          Official FCA Warning About Recovery Room Scams
        </OfficialButton>
      </ArticleSection>

      {/* =================================================
          SECTION 16
          REGULATORY COMPLAINT TIMEFRAMES
      ================================================= */}

      <ArticleSection
        id="complaint-duration"
        eyebrow="Complaint Processing Deadlines"
        title="How Long Does a Forex Broker Complaint Take?"
      >
        <Paragraph>
          The time required to process a forex broker
          complaint depends on the financial
          institution, jurisdiction, product and
          complexity of the dispute.
        </Paragraph>

        <Paragraph>
          Some regulatory frameworks establish
          separate deadlines for acknowledging a
          complaint, issuing a final response and
          referring an unresolved matter to an
          external dispute resolution service.
        </Paragraph>

        <ComplaintTimeframes />

        <SubHeading>
          Complaint Response Periods vs. Escalation Deadlines
        </SubHeading>

        <Paragraph>
          The deadline for a broker to respond to
          a complaint is not necessarily the same
          as the deadline for referring that complaint
          to an independent dispute resolution body.
        </Paragraph>

        <Paragraph>
          In the United Kingdom, eligible customers
          generally need to refer their complaint
          to the Financial Ombudsman Service within
          six months of the firm's final response,
          subject to applicable rules and exceptions.
        </Paragraph>

        <Paragraph>
          Cyprus, Australia, Malaysia, Singapore and
          other jurisdictions have their own
          complaint and referral requirements.
          Check the official procedures before
          relying on a particular deadline.
        </Paragraph>

        <SubHeading>
          What Happens After the Broker Issues a Final Response?
        </SubHeading>

        <Paragraph>
          Review whether the final response addresses
          your original complaint, supporting evidence
          and requested resolution.
        </Paragraph>

        <Paragraph>
          If you disagree with the outcome, retain
          the response and determine whether an
          external dispute resolution mechanism or
          other legal remedy is available.
        </Paragraph>

        <Note title="A Complaint Deadline Is Not a Fund Recovery Deadline">
          A broker may complete its internal review
          without agreeing to the requested
          compensation. External dispute resolution,
          regulatory investigations and legal
          proceedings can require additional time.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 17
          PRACTICAL INTERNATIONAL EXAMPLES
      ================================================= */}

      <ArticleSection
        id="practical-cases"
        eyebrow="International Forex Complaint Examples"
        title="Practical Examples of Forex Broker Complaints"
      >
        <Paragraph>
          The following hypothetical scenarios
          illustrate how complaint procedures may
          differ depending on the trader's location,
          contracting entity and the nature of the
          financial problem.
        </Paragraph>

        <PracticalCases />

        <Paragraph>
          Each scenario requires an evidence-based
          assessment. A delayed withdrawal, account
          closure and fraudulent payment demand
          should not automatically be treated as
          equivalent situations.
        </Paragraph>

        <Paragraph>
          The common priorities are to preserve
          relevant records, identify the responsible
          legal entity and use the appropriate
          complaint or reporting mechanism.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 18
          PREVENTING FUTURE BROKER DISPUTES
      ================================================= */}

      <ArticleSection
        id="avoid-future-problems"
        eyebrow="Investor Protection and Risk Prevention"
        title="How to Avoid Future Problems with Forex Brokers"
      >
        <Paragraph>
          Not every financial dispute can be prevented.
          However, independently reviewing a broker's
          legal entity, regulatory permissions and
          account conditions before depositing funds
          can reduce avoidable risks.
        </Paragraph>

        <StaticChecklist
          items={[
            "Verify the exact contracting entity using the official regulatory register.",
            "Check that the licence authorizes the specific financial activity.",
            "Confirm that the broker's website and contact details match official records.",
            "Read the client agreement, execution policy and margin requirements.",
            "Review deposit, withdrawal and verification procedures before opening an account.",
            "Understand trading commissions, spreads, financing charges and account fees.",
            "Keep copies of the applicable legal documents and account opening confirmations.",
            "Identify the available complaint and dispute resolution procedures.",
            "Avoid sending investment payments to personal or unverifiable accounts.",
            "Never share trading passwords, banking credentials or verification codes.",
          ]}
        />

        <SubHeading>
          Does a Successful Withdrawal Prove That a Broker Is Safe?
        </SubHeading>

        <Paragraph>
          A successfully processed withdrawal may
          provide useful information about the
          platform's payment process, but it does
          not establish that the broker is properly
          regulated or financially reliable.
        </Paragraph>

        <Paragraph>
          Some fraudulent investment schemes allow
          initial withdrawals to build confidence
          before encouraging larger deposits.
          Independent regulatory verification remains
          essential.
        </Paragraph>

        <SubHeading>
          Related Forex Regulation and Investor Protection Guides
        </SubHeading>

        <RelatedProtectionGuides />

        <Paragraph>
          Broker Alarab's regulatory licence resources
          are designed to help traders identify
          financial authorities and understand the
          importance of verifying individual broker
          legal entities.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 19
          EDITORIAL CONCLUSION
      ================================================= */}

      <ArticleSection
        id="conclusion"
        eyebrow="Broker Alarab Editorial Conclusion"
        title="What Is the Best Way to Resolve a Forex Broker Dispute?"
      >
        <Paragraph>
          Resolving a forex broker dispute begins
          with understanding the nature of the
          complaint, identifying the responsible
          legal entity and preparing accurate
          supporting evidence.
        </Paragraph>

        <Paragraph>
          For disputes involving regulated financial
          institutions, a formal written complaint
          is generally an important first step.
          Eligible unresolved disputes may then be
          referred to the relevant financial ombudsman,
          dispute resolution service or regulatory
          authority.
        </Paragraph>

        <Paragraph>
          When forex fraud is suspected, preventing
          further financial harm and contacting the
          relevant payment providers and authorities
          should take priority over waiting for a
          suspicious platform to respond.
        </Paragraph>

        <Paragraph>
          International traders should remember that
          the protections associated with a regulatory
          licence depend on the actual legal entity,
          financial product and applicable rules.
          A brokerage group's international licences
          do not automatically extend the same
          protections to every customer.
        </Paragraph>

        <Paragraph>
          No complaint procedure guarantees that all
          funds will be recovered. Likewise, ordinary
          market losses do not automatically create
          an entitlement to compensation.
        </Paragraph>

        <LicenseSearchCTA />

        <Note title="Broker Alarab's Role in Investor Protection">
          Broker Alarab provides educational resources,
          regulatory licence information and broker
          research to help traders understand their
          options. We do not offer legal representation,
          handle individual compensation claims or
          provide guaranteed fund recovery services.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 20
          FREQUENTLY ASKED QUESTIONS AND SOURCES
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="Forex Broker Complaints FAQ"
        title="Frequently Asked Questions About Forex Broker Complaints"
      >
        <div className="space-y-3">
          {FAQs.map((faq) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
            >
              {faq.answer}
            </FAQItem>
          ))}
        </div>

        <SubHeading>
          Official Regulatory Sources and Complaint Procedures
        </SubHeading>

        <Paragraph>
          The following official regulatory authorities
          and financial dispute resolution organizations
          provide information about complaint handling,
          reporting suspected misconduct and applicable
          consumer protection procedures.
        </Paragraph>

        <Paragraph>
          Regulatory rules, submission forms and
          eligibility requirements may change.
          Always review the current instructions
          published by the relevant authority
          before submitting a financial complaint.
        </Paragraph>

        <ArticleSources />

        {/* Additional Regulatory Reference */}

        <div className="!my-4 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
          <div className="flex items-start gap-2.5">
            <Landmark
              size={19}
              className="mt-1 shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0">
              <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
                Indonesia Financial Regulatory Transition
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                Official information regarding the
                transfer of financial derivatives
                regulatory responsibilities from
                Bappebti to OJK and Bank Indonesia.
              </div>

              <a
                href="https://ojk.go.id/en/berita-dan-kegiatan/siaran-pers/Pages/Bappebti-Transfers-Regulation-and-Supervision-Duties-on-Digital-Financial-Assets-Crypto-Assets-and-Derivatives-to-OJK-BI.aspx"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-bold !text-[#176ac8] hover:underline"
              >
                Read Official OJK Announcement

                <ExternalLink
                  size={13}
                  className="shrink-0"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Editorial Information */}

        <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
          <div className="flex items-start gap-2.5">
            <Info
              size={19}
              className="mt-1 shrink-0 text-slate-500"
            />

            <p className="!mb-0 text-[11px] leading-6 text-slate-600 sm:text-[12px] sm:leading-7">
              Editorial update: December 15, 2026.
              This guide covers international financial
              complaint procedures across the United
              Kingdom, Australia, Southeast Asia,
              Africa and selected offshore regulatory
              jurisdictions. Complaint eligibility,
              response periods and available remedies
              may vary according to the legal entity,
              financial product and applicable
              regulatory framework.
            </p>
          </div>
        </div>

        {/* Legal Disclaimer */}

        <div className="!mt-3 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
          <AlertTriangle
            size={22}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="text-[11px] leading-6 text-amber-900 sm:text-[12px] sm:leading-7">
            <strong>Legal Disclaimer: </strong>

            This article is provided for educational
            and informational purposes only. It does
            not constitute legal, investment or
            financial advice and does not guarantee
            complaint acceptance, compensation or
            recovery of funds. Readers should consult
            the relevant official authorities or
            qualified legal professionals when
            appropriate.
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}

/* =========================================================
   END OF PART 3
   END OF ARTICLE
========================================================= */