import "server-only";

export interface TickAtlasEventMapping {
  country: string;
  currency: string;
  ar: string;
  en: string;
  guide: string | null;
  importance: 1 | 2 | 3;
  measure: string;
}

export const TICKATLAS_EVENT_MAPPINGS:
  Record<string, TickAtlasEventMapping> = {

  // UNITED STATES

  "3696bf6c27b4f8d5": {
    country: "US",
    currency: "USD",
    ar: "قرار الفائدة الأمريكية",
    en: "Federal Reserve Interest Rate Decision",
    guide: "fed_rate",
    importance: 3,
    measure: "main",
  },

  "122c272a72e3a8d8": {
    country: "US",
    currency: "USD",
    ar: "بيان لجنة السوق المفتوحة الفيدرالية",
    en: "FOMC Statement",
    guide: null,
    importance: 3,
    measure: "statement",
  },

  "4c4db126f4d29c76": {
    country: "US",
    currency: "USD",
    ar: "المؤتمر الصحفي للاحتياطي الفيدرالي",
    en: "FOMC Press Conference",
    guide: null,
    importance: 3,
    measure: "conference",
  },

  "3f361dc9af43a91d": {
    country: "US",
    currency: "USD",
    ar: "التوقعات الاقتصادية للاحتياطي الفيدرالي",
    en: "FOMC Economic Projections",
    guide: null,
    importance: 3,
    measure: "projections",
  },

  "b8e6473d4dc0adb2": {
    country: "US",
    currency: "USD",
    ar: "مؤشر أسعار المستهلكين الأمريكي (سنوي)",
    en: "US Consumer Price Index (y/y)",
    guide: "cpi",
    importance: 3,
    measure: "yoy",
  },

  "0ace1893dd35e442": {
    country: "US",
    currency: "USD",
    ar: "مؤشر أسعار المستهلكين الأمريكي (شهري)",
    en: "US Consumer Price Index (m/m)",
    guide: "cpi",
    importance: 3,
    measure: "mom",
  },

  "ed7ca5080b24541b": {
    country: "US",
    currency: "USD",
    ar: "مؤشر أسعار المستهلكين الأساسي الأمريكي (سنوي)",
    en: "US Core CPI (y/y)",
    guide: "core_cpi",
    importance: 3,
    measure: "yoy",
  },

  "0e49528f2c4bcc31": {
    country: "US",
    currency: "USD",
    ar: "مؤشر أسعار المستهلكين الأساسي الأمريكي (شهري)",
    en: "US Core CPI (m/m)",
    guide: "core_cpi",
    importance: 3,
    measure: "mom",
  },

  "ddeb4c900f649ce1": {
    country: "US",
    currency: "USD",
    ar: "مؤشر أسعار المنتجين الأمريكي (شهري)",
    en: "US Producer Price Index (m/m)",
    guide: "ppi",
    importance: 3,
    measure: "mom",
  },

  "8a9d9d56f422f01f": {
    country: "US",
    currency: "USD",
    ar: "مؤشر أسعار المنتجين الأساسي الأمريكي (شهري)",
    en: "US Core PPI (m/m)",
    guide: "ppi",
    importance: 3,
    measure: "mom",
  },

  "05bb7f77cd2a53c4": {
    country: "US",
    currency: "USD",
    ar: "مبيعات التجزئة الأمريكية (شهري)",
    en: "US Retail Sales (m/m)",
    guide: "retail_sales",
    importance: 3,
    measure: "mom",
  },

  "b251e2bacc9318c5": {
    country: "US",
    currency: "USD",
    ar: "مبيعات التجزئة الأساسية الأمريكية (شهري)",
    en: "US Core Retail Sales (m/m)",
    guide: "retail_sales",
    importance: 3,
    measure: "mom",
  },

  "2a6fb4076704bcc5": {
    country: "US",
    currency: "USD",
    ar: "التغير في مخزونات النفط الخام الأمريكية",
    en: "US Crude Oil Inventories",
    guide: "crude_oil_inventories",
    importance: 3,
    measure: "main",
  },

  "c72f9e489d90a2c3": {
    country: "US",
    currency: "USD",
    ar: "مخزونات الغاز الطبيعي الأمريكية",
    en: "US Natural Gas Storage Change",
    guide: null,
    importance: 2,
    measure: "main",
  },

  "cf0a94070e380b38": {
    country: "US",
    currency: "USD",
    ar: "التغير في وظائف القطاع الخاص الأمريكي ADP",
    en: "US ADP Employment Change",
    guide: null,
    importance: 3,
    measure: "main",
  },

  "6a83dfce3c56611b": {
    country: "US",
    currency: "USD",
    ar: "مؤشر ثقة المستهلك الأمريكي",
    en: "US CB Consumer Confidence",
    guide: "consumer_confidence",
    importance: 3,
    measure: "main",
  },

  "fe83e39c4792f524": {
    country: "US",
    currency: "USD",
    ar: "مبيعات المنازل القائمة الأمريكية",
    en: "US Existing Home Sales",
    guide: null,
    importance: 2,
    measure: "main",
  },

  // CANADA

  "71881499a7c1c8af": {
    country: "CA",
    currency: "CAD",
    ar: "قرار الفائدة الكندية",
    en: "Bank of Canada Interest Rate Decision",
    guide: "boc_rate",
    importance: 3,
    measure: "main",
  },

  "5d16c5ac9bfb67b2": {
    country: "CA",
    currency: "CAD",
    ar: "بيان السياسة النقدية لبنك كندا",
    en: "BoC Rate Statement",
    guide: null,
    importance: 3,
    measure: "statement",
  },

  "c9d1fd6fc9f413e6": {
    country: "CA",
    currency: "CAD",
    ar: "مؤشر أسعار المستهلكين الكندي (شهري)",
    en: "Canada CPI (m/m)",
    guide: "cpi",
    importance: 3,
    measure: "mom",
  },

  // UNITED KINGDOM

  "e7287c2033da976d": {
    country: "GB",
    currency: "GBP",
    ar: "قرار الفائدة البريطانية",
    en: "Bank of England Interest Rate Decision",
    guide: "boe_rate",
    importance: 3,
    measure: "main",
  },

  "1f31250b3b97d959": {
    country: "GB",
    currency: "GBP",
    ar: "مؤشر أسعار المستهلكين البريطاني (سنوي)",
    en: "UK CPI (y/y)",
    guide: "cpi",
    importance: 3,
    measure: "yoy",
  },

  "2aac1fd850dd2315": {
    country: "GB",
    currency: "GBP",
    ar: "مؤشر أسعار المستهلكين البريطاني (شهري)",
    en: "UK CPI (m/m)",
    guide: "cpi",
    importance: 3,
    measure: "mom",
  },

  "b03eab0085bfa0c0": {
    country: "GB",
    currency: "GBP",
    ar: "الناتج المحلي الإجمالي البريطاني (شهري)",
    en: "UK GDP (m/m)",
    guide: "gdp",
    importance: 3,
    measure: "mom",
  },

  "55c7bddbe6f24fff": {
    country: "GB",
    currency: "GBP",
    ar: "الناتج المحلي الإجمالي البريطاني (ربع سنوي)",
    en: "UK GDP (q/q)",
    guide: "gdp",
    importance: 3,
    measure: "qoq",
  },

  "424b615619faec52": {
    country: "GB",
    currency: "GBP",
    ar: "الناتج المحلي الإجمالي البريطاني (سنوي)",
    en: "UK GDP (y/y)",
    guide: "gdp",
    importance: 3,
    measure: "yoy",
  },

  // EUROZONE

  "402a3ae1cfaa0933": {
    country: "EU",
    currency: "EUR",
    ar: "قرار الفائدة الرئيسي للبنك المركزي الأوروبي",
    en: "ECB Interest Rate Decision",
    guide: "ecb_rate",
    importance: 3,
    measure: "main",
  },

  "48a34f80b37f1371": {
    country: "EU",
    currency: "EUR",
    ar: "سعر الفائدة على تسهيلات الإيداع الأوروبية",
    en: "ECB Deposit Facility Rate",
    guide: "ecb_rate",
    importance: 3,
    measure: "deposit-rate",
  },

  "9b0dd7fd7ab476b7": {
    country: "EU",
    currency: "EUR",
    ar: "سعر الفائدة على تسهيلات الإقراض الهامشي",
    en: "ECB Marginal Lending Facility Rate",
    guide: "ecb_rate",
    importance: 2,
    measure: "lending-rate",
  },

  "4278d2c1b82b104c": {
    country: "EU",
    currency: "EUR",
    ar: "المؤتمر الصحفي للبنك المركزي الأوروبي",
    en: "ECB Monetary Policy Press Conference",
    guide: null,
    importance: 3,
    measure: "conference",
  },

  "30504b89d6a229c9": {
    country: "EU",
    currency: "EUR",
    ar: "بيان السياسة النقدية للبنك المركزي الأوروبي",
    en: "ECB Monetary Policy Statement",
    guide: null,
    importance: 3,
    measure: "statement",
  },

  // SWITZERLAND

  "d8aa325bc4b75d55": {
    country: "CH",
    currency: "CHF",
    ar: "قرار الفائدة السويسرية",
    en: "SNB Interest Rate Decision",
    guide: "snb_rate",
    importance: 3,
    measure: "main",
  },

  "552c8e70f46cea20": {
    country: "CH",
    currency: "CHF",
    ar: "تقييم السياسة النقدية السويسرية",
    en: "SNB Monetary Policy Assessment",
    guide: null,
    importance: 3,
    measure: "statement",
  },

  "291b39653f634b31": {
    country: "CH",
    currency: "CHF",
    ar: "المؤتمر الصحفي للبنك الوطني السويسري",
    en: "SNB Press Conference",
    guide: null,
    importance: 3,
    measure: "conference",
  },

  // JAPAN

  "aa2d2ae627b45ef6": {
    country: "JP",
    currency: "JPY",
    ar: "قرار الفائدة اليابانية",
    en: "Bank of Japan Interest Rate Decision",
    guide: "boj_rate",
    importance: 3,
    measure: "main",
  },

  "1a6636fe3085db4c": {
    country: "JP",
    currency: "JPY",
    ar: "المؤتمر الصحفي لبنك اليابان",
    en: "BoJ Press Conference",
    guide: null,
    importance: 3,
    measure: "conference",
  },

  "7ec6291d1ce32d7e": {
    country: "JP",
    currency: "JPY",
    ar: "بيان السياسة النقدية لبنك اليابان",
    en: "BoJ Monetary Policy Statement",
    guide: null,
    importance: 3,
    measure: "statement",
  },

  // AUSTRALIA

  "34473c8de61b1811": {
    country: "AU",
    currency: "AUD",
    ar: "التغير في التوظيف الأسترالي",
    en: "Australia Employment Change",
    guide: null,
    importance: 3,
    measure: "main",
  },

  "5948b1729e170bbd": {
    country: "AU",
    currency: "AUD",
    ar: "معدل البطالة الأسترالي",
    en: "Australia Unemployment Rate",
    guide: "unemployment_rate",
    importance: 3,
    measure: "main",
  },

  // NEW ZEALAND

  "e46dc66c142cb5d4": {
    country: "NZ",
    currency: "NZD",
    ar: "الناتج المحلي الإجمالي النيوزيلندي (ربع سنوي)",
    en: "New Zealand GDP (q/q)",
    guide: "gdp",
    importance: 3,
    measure: "qoq",
  },

  // CHINA

  "7d0819c74fd03722": {
    country: "CN",
    currency: "CNY",
    ar: "الإنتاج الصناعي الصيني (سنوي)",
    en: "China Industrial Production (y/y)",
    guide: null,
    importance: 2,
    measure: "yoy",
  },

};

// ==========================================
// EXTENDED ECONOMIC INDICATOR DICTIONARY
// ==========================================

type ExtendedMapping = [
  seriesId: string,
  ar: string,
  en: string,
  guide: string | null,
  importance: 1 | 2 | 3,
  measure: string
];

function registerMappings(
  country: string,
  currency: string,
  items: ExtendedMapping[]
) {
  for (const [
    seriesId,
    ar,
    en,
    guide,
    importance,
    measure,
  ] of items) {

    TICKATLAS_EVENT_MAPPINGS[seriesId] = {
      country,
      currency,
      ar,
      en,
      guide,
      importance,
      measure,
    };

  }
}

// ==========================================
// UNITED STATES
// ==========================================

registerMappings("US", "USD", [

  ["cb23d56ee5f598a1",
    "مبيعات المنازل القائمة الأمريكية (شهري)",
    "US Existing Home Sales (m/m)",
    null, 2, "mom"],

  ["3ad167548833a9ec",
    "التغير في مخزونات النفط في كوشينغ",
    "US Cushing Crude Oil Inventories",
    null, 2, "main"],

  ["a1603cb7f28e82e8",
    "التضخم الأساسي الأمريكي غير المعدل موسميًا (شهري)",
    "US Core CPI NSA (m/m)",
    "core_cpi", 2, "nsa-mom"],

  ["a802c792a916b4e1",
    "مستوى مؤشر أسعار المستهلكين الأمريكي",
    "US CPI Index Level",
    "cpi", 2, "index"],

  ["8273d34dd673164d",
    "تقرير العرض والطلب الزراعي العالمي WASDE",
    "WASDE Report",
    null, 2, "statement"],

  ["b1d3d81ae13e35b5",
    "مزاد سندات الخزانة الأمريكية لأجل 30 عامًا",
    "US 30-Year Bond Auction",
    null, 2, "main"],

  ["2b81e7708e6c944d",
    "رصيد الميزانية الفيدرالية الأمريكية",
    "US Federal Budget Balance",
    null, 2, "main"],

  ["c2125b9b170055c9",
    "عدد منصات حفر النفط الأمريكية",
    "Baker Hughes US Oil Rig Count",
    null, 2, "main"],

  ["d940930b304bd249",
    "إجمالي منصات الحفر الأمريكية",
    "Baker Hughes US Total Rig Count",
    null, 2, "main"],

  ["a79b41197b56a6cc",
    "خطاب عضو الاحتياطي الفيدرالي والر",
    "Fed Governor Waller Speech",
    null, 2, "speech"],

  ["3f69d3957e392560",
    "خطاب عضو الاحتياطي الفيدرالي كوك",
    "Fed Governor Cook Speech",
    null, 2, "speech"],

  ["24b9bc5831249ea2",
    "صافي مراكز المضاربين على الذهب CFTC",
    "CFTC Gold Non-Commercial Net Positions",
    null, 2, "main"],

  ["96166570b0ed57e2",
    "صافي مراكز المضاربين على ناسداك 100",
    "CFTC Nasdaq 100 Non-Commercial Net Positions",
    null, 2, "main"],

  ["e1c05cbe989f18fc",
    "صافي مراكز المضاربين على النفط الخام",
    "CFTC Crude Oil Non-Commercial Net Positions",
    null, 2, "main"],

  ["5806f5dc3ac9fd3d",
    "صافي مراكز المضاربين على مؤشر S&P 500",
    "CFTC S&P 500 Non-Commercial Net Positions",
    null, 2, "main"],

  ["33425379e667fee4",
    "مؤشر إمباير ستيت الصناعي في نيويورك",
    "NY Empire State Manufacturing Index",
    null, 2, "main"],

  ["a7a125eee73fc84c",
    "صافي معاملات الأوراق المالية طويلة الأجل",
    "US TIC Net Long-Term Transactions",
    null, 2, "main"],

  ["feb406a57dd8b187",
    "مجموعة مبيعات التجزئة الأمريكية المرجعية (شهري)",
    "US Retail Sales Control Group (m/m)",
    "retail_sales", 3, "mom"],

  ["84c0dac319aee609",
    "الإنتاج الصناعي الأمريكي (شهري)",
    "US Industrial Production (m/m)",
    null, 2, "mom"],

  ["ac4dbfd4433afde2",
    "الإنتاج الصناعي الأمريكي (سنوي)",
    "US Industrial Production (y/y)",
    null, 2, "yoy"],

  ["ea8415c7077ddaf7",
    "مخزونات الأعمال الأمريكية (شهري)",
    "US Business Inventories (m/m)",
    null, 2, "mom"],

  ["172e32280d028bb1",
    "مخزونات التجزئة الأمريكية (شهري)",
    "US Retail Inventories (m/m)",
    null, 2, "mom"],

  ["0ad81cf4cb27855a",
    "مخزونات التجزئة باستثناء السيارات (شهري)",
    "US Retail Inventories ex Autos (m/m)",
    null, 2, "mom"],

  ["5c0b3ef70bac666c",
    "المنازل الأمريكية التي بدأ بناؤها",
    "US Housing Starts",
    null, 2, "main"],

  ["958ce1828bf3b1c2",
    "تصاريح البناء الأمريكية",
    "US Building Permits",
    null, 2, "main"],

  ["1ba0b9374006a980",
    "مؤشر أسعار الصادرات الأمريكية (شهري)",
    "US Export Price Index (m/m)",
    null, 2, "mom"],

  ["b73105860d29efa5",
    "مؤشر أسعار الواردات الأمريكية (شهري)",
    "US Import Price Index (m/m)",
    null, 2, "mom"],

  ["bdacaca8039c84a1",
    "التغير في المنازل التي بدأ بناؤها (شهري)",
    "US Housing Starts (m/m)",
    null, 2, "mom"],

  ["e31203a8fbd36e3c",
    "مؤشر التوظيف الصناعي لفيلادلفيا",
    "Philadelphia Fed Employment Index",
    null, 2, "main"],

  ["f3cefe263eea6568",
    "مؤشر فيلادلفيا الصناعي",
    "Philadelphia Fed Manufacturing Index",
    null, 3, "main"],

  ["9584235207082eb1",
    "مبيعات المنازل المعلقة الأمريكية (شهري)",
    "US Pending Home Sales (m/m)",
    null, 2, "mom"],

  ["157e8b6fe48b302c",
    "الحساب الجاري الأمريكي",
    "US Current Account",
    null, 2, "main"],

  ["c2f71f264658eb53",
    "مؤشر ميشيغان لتوقعات المستهلكين",
    "Michigan Consumer Expectations",
    null, 2, "main"],

  ["2ebc546bb15cfc9e",
    "مؤشر ميشيغان لثقة المستهلكين",
    "Michigan Consumer Sentiment",
    null, 3, "main"],

  ["895a43ee204c2607",
    "توقعات ميشيغان للتضخم لخمس سنوات",
    "Michigan 5-Year Inflation Expectations",
    null, 2, "main"],

  ["9cddc156ccc220fa",
    "توقعات ميشيغان للتضخم",
    "Michigan Inflation Expectations",
    null, 3, "main"],

  ["355ed47781d94c73",
    "مؤشر المؤشرات الاقتصادية الرائدة الأمريكي (شهري)",
    "US CB Leading Economic Index (m/m)",
    null, 2, "mom"],

  ["b5bfd74d7a4f5cfd",
    "مزاد سندات الخزانة المحمية من التضخم لأجل خمس سنوات",
    "US 5-Year TIPS Auction",
    null, 2, "main"],

]);

// ==========================================
// CANADA
// ==========================================

registerMappings("CA", "CAD", [

  ["e15761c7be0be23b",
    "تصاريح البناء الكندية (شهري)",
    "Canada Building Permits (m/m)",
    null, 2, "mom"],

  ["57de942cc330fe2b",
    "مؤشر التضخم الأساسي الكندي (شهري)",
    "Canada Core CPI (m/m)",
    "core_cpi", 3, "mom"],

  ["c38d561daff19812",
    "مؤشر التضخم الأساسي الكندي (سنوي)",
    "Canada Core CPI (y/y)",
    "core_cpi", 3, "yoy"],

  ["40c4ce6838da5bf3",
    "المنازل التي بدأ بناؤها في كندا",
    "Canada Housing Starts",
    null, 2, "main"],

  ["4eeb6d0c0218c385",
    "تجارة الجملة الكندية (شهري)",
    "Canada Wholesale Trade (m/m)",
    null, 2, "mom"],

  ["dac9acbf79ff5d41",
    "خطاب محافظ بنك كندا ماكلم",
    "BoC Governor Macklem Speech",
    null, 3, "speech"],

  ["e3a55c60b986499e",
    "مؤشر أسعار المواد الخام الكندي (شهري)",
    "Canada Raw Materials Price Index (m/m)",
    null, 2, "mom"],

  ["0bd0f53d2b827f76",
    "مشتريات الأجانب من الأوراق المالية الكندية",
    "Canada Foreign Securities Purchases",
    null, 2, "main"],

  ["3d9a65aa838c9958",
    "مبيعات التجزئة الكندية (شهري)",
    "Canada Retail Sales (m/m)",
    "retail_sales", 3, "mom"],

  ["7087393f959f71bd",
    "مبيعات التجزئة الأساسية الكندية (شهري)",
    "Canada Core Retail Sales (m/m)",
    "retail_sales", 3, "mom"],

  ["7070c9bb1e99f73f",
    "مؤشر أسعار المنازل الجديدة الكندي (شهري)",
    "Canada New Housing Price Index (m/m)",
    null, 2, "mom"],

]);

// ==========================================
// UNITED KINGDOM
// ==========================================

registerMappings("GB", "GBP", [

  ["30cf5fec68f27804",
    "الإنتاج الصناعي البريطاني (شهري)",
    "UK Industrial Production (m/m)",
    null, 2, "mom"],

  ["1264c7fb40dd189a",
    "الإنتاج التصنيعي البريطاني (شهري)",
    "UK Manufacturing Production (m/m)",
    null, 2, "mom"],

  ["30779dc816d63cb6",
    "الناتج المحلي البريطاني لثلاثة أشهر",
    "UK GDP (3m/3m)",
    "gdp", 2, "3m3m"],

  ["4550f5976a7d525b",
    "الميزان التجاري البريطاني",
    "UK Trade Balance",
    null, 2, "main"],

  ["21615e7801ae4915",
    "الميزان التجاري البريطاني خارج الاتحاد الأوروبي",
    "UK Trade Balance Non-EU",
    null, 2, "main"],

  ["d954aafbde062522",
    "صافي مراكز المضاربين على الجنيه الإسترليني",
    "CFTC GBP Non-Commercial Net Positions",
    null, 2, "main"],

  ["47b2e1820194d036",
    "متوسط الأجور الأسبوعية البريطانية (سنوي)",
    "UK Average Weekly Earnings (y/y)",
    "average_earnings", 3, "yoy"],

  ["c44aa3937c211de8",
    "التغير في عدد طالبي إعانات البطالة البريطانية",
    "UK Claimant Count Change",
    null, 3, "main"],

  ["1642612105eb1817",
    "معدل البطالة البريطاني",
    "UK Unemployment Rate",
    "unemployment_rate", 3, "main"],

  ["20345eb347dd6440",
    "التغير في التوظيف البريطاني خلال ثلاثة أشهر",
    "UK Employment Change (3 months)",
    null, 3, "3m"],

  ["b180496746321f55",
    "أسعار مدخلات المنتجين البريطانيين (شهري)",
    "UK PPI Input (m/m)",
    "ppi", 2, "mom"],

  ["aa0a535cec19ffae",
    "التضخم البريطاني شامل تكاليف السكن (شهري)",
    "UK CPIH (m/m)",
    "cpi", 2, "mom"],

  ["573526324e1ff117",
    "التضخم البريطاني شامل تكاليف السكن (سنوي)",
    "UK CPIH (y/y)",
    "cpi", 2, "yoy"],

  ["b3310045f0f7992d",
    "مؤشر مديري المشتريات المركب البريطاني",
    "UK Composite PMI",
    null, 2, "main"],

  ["bd68b22b401126a2",
    "مؤشر مديري المشتريات الصناعي البريطاني",
    "UK Manufacturing PMI",
    "manufacturing_pmi", 2, "main"],

  ["62038123b5a94838",
    "مؤشر مديري المشتريات الخدمي البريطاني",
    "UK Services PMI",
    "services_pmi", 2, "main"],

  ["e7e3606ea371a15f",
    "محضر اجتماع لجنة السياسة النقدية البريطانية",
    "BoE MPC Meeting Minutes",
    null, 3, "statement"],

  ["9ab1e71578cd0a85",
    "أصوات أعضاء بنك إنجلترا لصالح خفض الفائدة",
    "BoE MPC Votes to Cut",
    null, 2, "vote-cut"],

  ["6e4fa4125d52a6ad",
    "أصوات أعضاء بنك إنجلترا لصالح رفع الفائدة",
    "BoE MPC Votes to Hike",
    null, 2, "vote-hike"],

  ["1fbd80136d36ca8f",
    "أصوات أعضاء بنك إنجلترا لصالح تثبيت الفائدة",
    "BoE MPC Votes to Hold",
    null, 2, "vote-hold"],

  ["5440ce350f15a16c",
    "مبيعات التجزئة البريطانية (سنوي)",
    "UK Retail Sales (y/y)",
    "retail_sales", 2, "yoy"],

  ["30d2ca62ce593e17",
    "مبيعات التجزئة الأساسية البريطانية (شهري)",
    "UK Core Retail Sales (m/m)",
    "retail_sales", 2, "mom"],

  ["e41440eb0e29eea8",
    "مبيعات التجزئة البريطانية (شهري)",
    "UK Retail Sales (m/m)",
    "retail_sales", 3, "mom"],

  ["d19c43fe5bd46320",
    "مبيعات التجزئة الأساسية البريطانية (سنوي)",
    "UK Core Retail Sales (y/y)",
    "retail_sales", 2, "yoy"],

  ["5206f03941e9b162",
    "استثمارات الأعمال البريطانية (ربع سنوي)",
    "UK Business Investment (q/q)",
    null, 2, "qoq"],

  ["50a08332e43f2ba2",
    "الحساب الجاري البريطاني",
    "UK Current Account",
    null, 2, "main"],

]);

// ==========================================
// EUROZONE
// ==========================================

registerMappings("EU", "EUR", [

  ["1071b6d8b003d220",
    "خطاب رئيسة البنك المركزي الأوروبي لاغارد",
    "ECB President Lagarde Speech",
    null, 3, "speech"],

  ["71a62a001bda27e9",
    "خطاب عضو البنك المركزي الأوروبي لين",
    "ECB Executive Board Member Lane Speech",
    null, 2, "speech"],

  ["53dffa5159c293ad",
    "خطاب عضو البنك المركزي الأوروبي إلدرسون",
    "ECB Executive Board Member Elderson Speech",
    null, 2, "speech"],

  ["41d43b429df8cf61",
    "اجتماع مجموعة اليورو",
    "Eurogroup Meeting",
    null, 2, "statement"],

  ["1fae934782099630",
    "صافي مراكز المضاربين على اليورو",
    "CFTC EUR Non-Commercial Net Positions",
    null, 2, "main"],

  ["d14b3c1cb4a3110a",
    "قمة قادة الاتحاد الأوروبي",
    "EU Leaders Summit",
    null, 3, "statement"],

]);

// ==========================================
// GERMANY
// ==========================================

registerMappings("DE", "EUR", [

  ["d4972789e20b22a2",
    "خطاب عضو البنك المركزي الألماني ماوديرر",
    "Bundesbank Executive Board Member Mauderer Speech",
    null, 2, "speech"],

  ["512d8f92776a0ac3",
    "مؤشر إيفو لتوقعات الأعمال الألمانية",
    "Germany Ifo Business Expectations",
    null, 2, "main"],

  ["435cf9cfed6b4fd1",
    "مؤشر إيفو لوضع الأعمال الحالي في ألمانيا",
    "Germany Ifo Current Business Situation",
    null, 2, "main"],

  ["2d6008b1c226a306",
    "مؤشر إيفو لمناخ الأعمال الألماني",
    "Germany Ifo Business Climate",
    null, 3, "main"],

  ["08fcfd72f0f12cc8",
    "مؤشر GfK لثقة المستهلك الألماني",
    "Germany GfK Consumer Climate",
    null, 2, "main"],

]);

// ==========================================
// JAPAN
// ==========================================

registerMappings("JP", "JPY", [

  ["438f90bb952ca489",
    "مؤشر ظروف الأعمال للشركات الصناعية اليابانية الكبرى",
    "Japan BSI Large Manufacturing",
    null, 2, "main"],

  ["2852476853f83e5f",
    "صافي مراكز المضاربين على الين الياباني",
    "CFTC JPY Non-Commercial Net Positions",
    null, 2, "main"],

  ["b115684be9202f36",
    "مؤشر تانكان للإنفاق الرأسمالي للشركات الكبرى",
    "Japan Tankan Large All Industry Capex",
    null, 2, "main"],

  ["4d090d322eb85cf0",
    "مؤشر تانكان لتوقعات الشركات الصناعية الكبرى",
    "Japan Tankan Large Manufacturing Outlook",
    null, 2, "main"],

  ["4e2861d5892a6e6c",
    "مؤشر تانكان للشركات الصناعية اليابانية الكبرى",
    "Japan Tankan Large Manufacturing Index",
    null, 3, "main"],

  ["6b8fa2dfaa7b0b44",
    "مؤشر تانكان للشركات غير الصناعية الكبرى",
    "Japan Tankan Large Non-Manufacturing Index",
    null, 2, "main"],

  ["c879ec03e2509693",
    "الإنتاج الصناعي الياباني (شهري)",
    "Japan Industrial Production (m/m)",
    null, 2, "mom"],

  ["2ac9a47cdf74124f",
    "الميزان التجاري الياباني المعدل موسميًا",
    "Japan Adjusted Trade Balance",
    null, 2, "sa"],

  ["5b5b7ec444425ae6",
    "الميزان التجاري الياباني",
    "Japan Trade Balance",
    null, 2, "main"],

  ["33b70975d3eed491",
    "الصادرات اليابانية (سنوي)",
    "Japan Exports (y/y)",
    null, 2, "yoy"],

  ["d62bfc9dc0b38677",
    "مؤشر مديري المشتريات الخدمي الياباني",
    "Japan Services PMI",
    "services_pmi", 2, "main"],

  ["96a55705f0d2e42c",
    "مؤشر نشاط قطاع الخدمات الياباني (شهري)",
    "Japan Tertiary Industry Activity Index (m/m)",
    null, 2, "mom"],

  ["e86f11a8aec0df30",
    "التضخم الياباني باستثناء الغذاء والطاقة (سنوي)",
    "Japan CPI ex Food and Energy (y/y)",
    "core_cpi", 2, "yoy"],

  ["24a8afcb4dea0edb",
    "مؤشر التضخم الأساسي الياباني (سنوي)",
    "Japan Core CPI (y/y)",
    "core_cpi", 3, "yoy"],

  ["ccf45b825cc2cb6a",
    "مؤشر التضخم الياباني بالمتوسط المشذب (سنوي)",
    "BoJ Trimmed Mean Core CPI (y/y)",
    null, 2, "yoy"],

  ["1a17de7a20cdb310",
    "مؤشر التضخم الياباني بالوسيط المرجح (سنوي)",
    "BoJ Weighted Median Core CPI (y/y)",
    null, 2, "yoy"],

  ["9a39b07d57c3685e",
    "محضر اجتماع السياسة النقدية لبنك اليابان",
    "BoJ Monetary Policy Meeting Minutes",
    null, 3, "statement"],

]);

// ==========================================
// AUSTRALIA
// ==========================================

registerMappings("AU", "AUD", [

  ["c1ef3616e03db5bc",
    "صافي مراكز المضاربين على الدولار الأسترالي",
    "CFTC AUD Non-Commercial Net Positions",
    null, 2, "main"],

  ["f47c1bca6b870841",
    "التغير في التوظيف بدوام كامل في أستراليا",
    "Australia Full-Time Employment Change",
    null, 2, "main"],

]);

// ==========================================
// NEW ZEALAND
// ==========================================

registerMappings("NZ", "NZD", [

  ["685516d8b3baf886",
    "مؤشر النشاط الصناعي النيوزيلندي",
    "BusinessNZ Manufacturing Index",
    "manufacturing_pmi", 2, "main"],

  ["93ef0e2f3477fd02",
    "مبيعات التجزئة بالبطاقات الإلكترونية (شهري)",
    "New Zealand Electronic Card Retail Sales (m/m)",
    "retail_sales", 2, "mom"],

  ["ca1ae17927a5ea44",
    "الحساب الجاري النيوزيلندي لاثني عشر شهرًا",
    "New Zealand Current Account (12 months)",
    null, 2, "12m"],

  ["8a8d86f6d7bb9c8f",
    "الناتج المحلي الإجمالي النيوزيلندي (سنوي)",
    "New Zealand GDP Annual Change",
    "gdp", 3, "yoy"],

  ["3ed9a10067f57a02",
    "الميزان التجاري النيوزيلندي لاثني عشر شهرًا",
    "New Zealand Trade Balance (12 months)",
    null, 2, "12m"],

  ["eb582dea8b785fad",
    "مؤشر ويستباك لثقة المستهلك النيوزيلندي",
    "New Zealand Westpac Consumer Confidence",
    null, 2, "main"],

]);

// ==========================================
// SWITZERLAND
// ==========================================

registerMappings("CH", "CHF", [

  ["6205ebfb67be8b00",
    "النشرة الفصلية للبنك الوطني السويسري",
    "SNB Quarterly Bulletin",
    null, 2, "statement"],

]);

// ==========================================
// CHINA
// ==========================================

registerMappings("CN", "CNY", [

  ["95892c8794b51f4b",
    "القروض الجديدة في الصين",
    "China New Loans",
    null, 2, "main"],

  ["657c2b9d23ac5723",
    "معدل البطالة الصيني",
    "China Unemployment Rate",
    "unemployment_rate", 2, "main"],

  ["34fd748a0c62902b",
    "المؤتمر الصحفي لمكتب الإحصاء الصيني حول الاقتصاد",
    "China NBS Economic Situation Press Conference",
    null, 2, "conference"],

  ["77295bbad6a4de26",
    "الاستثمار في الأصول الثابتة الصينية (سنوي)",
    "China Fixed Asset Investment (y/y)",
    null, 2, "yoy"],

  ["d333b929c629664f",
    "الإنتاج الصناعي الصيني منذ بداية العام (سنوي)",
    "China Industrial Production YTD (y/y)",
    null, 2, "ytd-yoy"],

]);

// ==========================================
// ADDITIONAL INDICATORS - PHASE 3
// ==========================================

// UNITED STATES

registerMappings("US", "USD", [

  ["7fad94330190ccc8", "مبيعات الجملة الأمريكية (شهري)", "US Wholesale Sales (m/m)", null, 1, "mom"],

  ["3925f3d9fe9ac6a4", "مخزونات الجملة الأمريكية (شهري)", "US Wholesale Inventories (m/m)", null, 2, "mom"],

  ["d15e520cef050e9c", "التغير في مدخلات النفط الخام للمصافي الأمريكية", "EIA Refinery Crude Oil Daily Inputs Change", null, 1, "main"],

  ["e47007d386e71833", "التغير في معدل تشغيل مصافي النفط الأمريكية", "EIA Refinery Utilization Rate Change", null, 1, "main"],

  ["b573619d8223b630", "مخزونات زيت التدفئة الأمريكية", "EIA Heating Oil Stocks Change", null, 1, "main"],

  ["fbb811667288720d", "التغير في إنتاج الوقود المقطر الأمريكي", "EIA Distillate Fuel Production Change", null, 1, "main"],

  ["be76f77b472bbe7e", "التغير في إنتاج البنزين الأمريكي", "EIA Gasoline Production Change", null, 1, "main"],

  ["150a522cf421f05e", "التغير في مخزونات البنزين الأمريكية", "EIA Gasoline Stocks Change", null, 2, "main"],

  ["72b52e058965a0c2", "التغير في مخزونات الوقود المقطر الأمريكية", "EIA Distillates Stocks Change", null, 1, "main"],

  ["8cb243fe1bfd2aef", "التغير في واردات النفط الخام الأمريكية", "EIA Crude Oil Imports Change", null, 1, "main"],

  ["4b7fe313800272f2", "مستوى مؤشر التضخم الأساسي الأمريكي", "US Core CPI Index", "core_cpi", 1, "index"],

  ["5cb78b701fbf17aa", "الأجور الحقيقية الأمريكية (شهري)", "US Real Earnings (m/m)", "average_earnings", 2, "mom"],

  ["0ebb8789e6bb9339", "مستوى مؤشر التضخم الأمريكي غير المعدل موسميًا", "US CPI NSA Index", "cpi", 1, "nsa-index"],

  ["c50d0e9ace0f1222", "التضخم الأمريكي غير المعدل موسميًا (شهري)", "US CPI NSA (m/m)", "cpi", 1, "nsa-mom"],

  ["12caea3352b453c1", "مستوى التضخم الأساسي الأمريكي غير المعدل موسميًا", "US Core CPI NSA Index", "core_cpi", 1, "nsa-index"],

  ["5dd26fadbcffb31b", "مؤشر وسيط التضخم لفيدرالي كليفلاند (شهري)", "Cleveland Fed Median CPI (m/m)", null, 1, "mom"],

  ["2b2acd0fb5086e45", "مزاد أذون الخزانة الأمريكية لأربعة أسابيع", "US 4-Week Bill Auction", null, 1, "main"],

  ["c2606ad608044418", "مزاد أذون الخزانة الأمريكية لثمانية أسابيع", "US 8-Week Bill Auction", null, 1, "main"],

  ["df84c593e6c60bb4", "صافي مراكز المضاربين على الفضة", "CFTC Silver Non-Commercial Net Positions", null, 2, "main"],

  ["928e7df4c6b5d013", "صافي مراكز المضاربين على الذرة", "CFTC Corn Non-Commercial Net Positions", null, 1, "main"],

  ["88f133d126fd7920", "صافي مراكز المضاربين على الغاز الطبيعي", "CFTC Natural Gas Non-Commercial Net Positions", null, 1, "main"],

  ["c83071b9dc1a9e98", "صافي مراكز المضاربين على فول الصويا", "CFTC Soybeans Non-Commercial Net Positions", null, 1, "main"],

  ["af01e629cf0b74cb", "صافي مراكز المضاربين على القمح", "CFTC Wheat Non-Commercial Net Positions", null, 1, "main"],

  ["15da898c2cee6396", "صافي مراكز المضاربين على الألمنيوم", "CFTC Aluminium Non-Commercial Net Positions", null, 1, "main"],

  ["94a853311e165b87", "صافي مراكز المضاربين على النحاس", "CFTC Copper Non-Commercial Net Positions", null, 1, "main"],

  ["c619809f4991cf7a", "مزاد أذون الخزانة الأمريكية لثلاثة أشهر", "US 3-Month Bill Auction", null, 1, "main"],

  ["7c9bbee5eae9198d", "مزاد أذون الخزانة الأمريكية لستة أشهر", "US 6-Month Bill Auction", null, 1, "main"],

  ["a01dabdd7ed82805", "مؤشر أسعار المنتجين الأمريكي (سنوي)", "US PPI (y/y)", "ppi", 2, "yoy"],

  ["5b06a0aa87929e3d", "مؤشر أسعار المنتجين الأساسي الأمريكي (سنوي)", "US Core PPI (y/y)", "ppi", 2, "yoy"],

  ["cca580fcb753c2fa", "صافي مشتريات الأجانب من سندات الخزانة الأمريكية", "US TIC Net Foreign Treasury Purchases", null, 1, "main"],

  ["fc8e1bc980d2f7f7", "صافي تدفقات رؤوس الأموال الأمريكية", "US TIC Overall Net Capital Flow", null, 1, "main"],

  ["de86155c60f16cd3", "صافي المعاملات المالية طويلة الأجل شامل المقايضات", "US TIC Net Long-Term Transactions incl. Swaps", null, 1, "main"],

  ["7800c0c80bafd7e3", "مبيعات التجزئة الأمريكية باستثناء السيارات والوقود (شهري)", "US Retail Sales excl. Autos and Gas (m/m)", "retail_sales", 2, "mom"],

  ["f550096d64b0edc4", "مبيعات التجزئة الأمريكية (سنوي)", "US Retail Sales (y/y)", "retail_sales", 2, "yoy"],

  ["9ade4a96560d5302", "معدل استغلال الطاقة الإنتاجية الأمريكي", "US Capacity Utilization Rate", null, 2, "main"],

  ["2aad9eb679ee8d71", "الإنتاج التصنيعي الأمريكي (شهري)", "US Manufacturing Production (m/m)", null, 2, "mom"],

  ["d2eb5ee7bec65434", "مؤشر سوق الإسكان الأمريكي NAHB", "US NAHB Housing Market Index", null, 2, "main"],

  ["36dfd23e93d3d955", "مؤشر ظروف الأعمال لفيدرالي فيلادلفيا", "Philadelphia Fed Business Conditions", null, 1, "main"],

  ["a152a8fed2d41496", "مؤشر أسعار الواردات الأمريكية (سنوي)", "US Import Price Index (y/y)", null, 1, "yoy"],

  ["3b1db9ea57f891a8", "مؤشر أسعار الصادرات الأمريكية (سنوي)", "US Export Price Index (y/y)", null, 1, "yoy"],

  ["2cbcf6b2184cd9a6", "مؤشر الأسعار المدفوعة لفيدرالي فيلادلفيا", "Philadelphia Fed Prices Paid", null, 1, "main"],

  ["6621ae9f118edca2", "مؤشر الإنفاق الرأسمالي لفيدرالي فيلادلفيا", "Philadelphia Fed Capex Index", null, 1, "main"],

  ["cd4b814db5400aa4", "أسعار الواردات الأمريكية باستثناء النفط (شهري)", "US Import Price Index excl. Petroleum (m/m)", null, 1, "mom"],

  ["6239be931c4466b2", "تصاريح البناء الأمريكية (شهري)", "US Building Permits (m/m)", null, 2, "mom"],

  ["c1c324a0a486b00b", "مؤشر الطلبات الجديدة لفيدرالي فيلادلفيا", "Philadelphia Fed New Orders", null, 1, "main"],

  ["312cf8812874de29", "مبيعات المنازل المعلقة الأمريكية (سنوي)", "US Pending Home Sales (y/y)", null, 2, "yoy"],

  ["50a5f464e6bc0290", "مستوى مؤشر مبيعات المنازل المعلقة الأمريكية", "US Pending Home Sales Index", null, 1, "index"],

  ["2dd09827f74cc532", "مؤشر الإنتاج الصناعي لفيدرالي كانساس سيتي", "Kansas City Fed Manufacturing Production", null, 1, "main"],

  ["8142de06eb976d38", "المؤشر الصناعي المركب لفيدرالي كانساس سيتي", "Kansas City Fed Manufacturing Composite Index", null, 1, "main"],

  ["892d5ea2c19f3676", "مؤشر ميشيغان للأوضاع الاقتصادية الحالية", "Michigan Current Conditions", null, 2, "main"],

  ["efeefc9c3dea1ea1", "مؤشر النشاط الاقتصادي الوطني لفيدرالي شيكاغو", "Chicago Fed National Activity Index", null, 2, "main"],

  ["9ce2659e575f5149", "مؤشر الشحنات الصناعية لفيدرالي ريتشموند", "Richmond Fed Manufacturing Shipments", null, 1, "main"],

  ["aa1d0cc535217750", "مؤشر ريتشموند الصناعي", "Richmond Fed Manufacturing Index", null, 2, "main"],

  ["3b60d077eb77d732", "مؤشر إيرادات الخدمات لفيدرالي ريتشموند", "Richmond Fed Services Revenues", null, 1, "main"],

  ["8e23a83310ad994e", "مزاد أذون الخزانة الأمريكية لأجل 52 أسبوعًا", "US 52-Week Bill Auction", null, 1, "main"],

]);

// CANADA

registerMappings("CA", "CAD", [

  ["ff8dc0957d95b4bb", "صافي مراكز المضاربين على الدولار الكندي", "CFTC CAD Non-Commercial Net Positions", null, 2, "main"],

  ["3fdeb89c9c8894b2", "مؤشر التضخم المشترك الكندي (سنوي)", "Canada CPI Common (y/y)", "core_cpi", 2, "yoy"],

  ["200221e9379bdc54", "مؤشر التضخم الكندي بالوسيط (سنوي)", "Canada CPI Median (y/y)", "core_cpi", 3, "yoy"],

  ["427f22c681c84ef3", "مؤشر التضخم الكندي بالمتوسط المشذب (سنوي)", "Canada CPI Trimmed (y/y)", "core_cpi", 3, "yoy"],

  ["43251bdf9caeb7ab", "مؤشر أسعار المستهلكين الكندي (سنوي)", "Canada CPI (y/y)", "cpi", 3, "yoy"],

  ["72b8a0acabd8a908", "مبيعات قطاع التصنيع الكندي (شهري)", "Canada Manufacturing Sales (m/m)", null, 2, "mom"],

  ["7efd87bb27906db8", "مؤشر أسعار المنتجات الصناعية الكندية (شهري)", "Canada IPPI (m/m)", "ppi", 2, "mom"],

  ["ed6fc796cdef72d8", "مؤشر أسعار المواد الخام الكندي (سنوي)", "Canada RMPI (y/y)", null, 1, "yoy"],

  ["d9154789d5238ca1", "مشتريات الكنديين من الأوراق المالية الأجنبية", "Canadian Purchases of Foreign Securities", null, 1, "main"],

  ["6ef65df0afcd28c1", "مؤشر أسعار المنتجات الصناعية الكندية (سنوي)", "Canada IPPI (y/y)", "ppi", 1, "yoy"],

]);

// UNITED KINGDOM

registerMappings("GB", "GBP", [

  ["bf41d428d13644eb", "مزاد سندات الخزانة البريطانية لخمس سنوات", "UK 5-Year Treasury Gilt Auction", null, 1, "main"],

  ["6fb4a915b9dbee9a", "الإنتاج الصناعي البريطاني (سنوي)", "UK Industrial Production (y/y)", null, 2, "yoy"],

  ["8a5249fc9ad41427", "إنتاج قطاع البناء البريطاني (شهري)", "UK Construction Output (m/m)", null, 1, "mom"],

  ["02d2d1dfeff43b5c", "مؤشر إنتاج قطاع الخدمات البريطاني", "UK Index of Services", null, 2, "main"],

  ["c7e2f767c3dd5df6", "الإنتاج التصنيعي البريطاني (سنوي)", "UK Manufacturing Production (y/y)", null, 2, "yoy"],

  ["5923c154a49f01f5", "إنتاج قطاع البناء البريطاني (سنوي)", "UK Construction Output (y/y)", null, 1, "yoy"],

  ["da4f264f6cb06e87", "تقديرات الناتج المحلي البريطاني NIESR", "UK NIESR GDP Estimate", "gdp", 2, "main"],

  ["8f60a566e13c2dcb", "متوسط الأجور البريطانية باستثناء المكافآت (سنوي)", "UK Average Weekly Earnings Regular Pay (y/y)", "average_earnings", 3, "yoy"],

  ["a7c10beb0628479c", "أسعار مخرجات المنتجين الأساسية البريطانية (شهري)", "UK Core PPI Output (m/m)", "ppi", 2, "mom"],

  ["02b081b4f0fbffc5", "مؤشر التضخم الأساسي البريطاني (سنوي)", "UK Core CPI (y/y)", "core_cpi", 3, "yoy"],

  ["27225e6dc4d8d77d", "مؤشر أسعار التجزئة البريطاني (سنوي)", "UK RPI (y/y)", null, 2, "yoy"],

  ["4736cbdb74a41e36", "مؤشر أسعار التجزئة البريطاني (شهري)", "UK RPI (m/m)", null, 1, "mom"],

  ["b6d25f49f66b2f7a", "أسعار مخرجات المنتجين الأساسية البريطانية (سنوي)", "UK Core PPI Output (y/y)", "ppi", 2, "yoy"],

  ["dfb80402f4a74cc6", "أسعار مدخلات المنتجين البريطانيين (سنوي)", "UK PPI Input (y/y)", "ppi", 2, "yoy"],

  ["bd0851c1916544b6", "مؤشر أسعار التجزئة الأساسي البريطاني (شهري)", "UK Core RPI (m/m)", null, 1, "mom"],

  ["299d952641ea7463", "أسعار مخرجات المنتجين البريطانيين (سنوي)", "UK PPI Output (y/y)", "ppi", 2, "yoy"],

  ["9c144a423665d942", "مستوى مؤشر التضخم البريطاني شامل تكاليف السكن", "UK CPIH Index", "cpi", 1, "index"],

  ["454a7f9868490a4e", "مؤشر التضخم الأساسي البريطاني (شهري)", "UK Core CPI (m/m)", "core_cpi", 3, "mom"],

  ["6cadb175b4bf0b2e", "مستوى مؤشر أسعار المستهلكين البريطاني", "UK CPI Index", "cpi", 1, "index"],

  ["405f5b87c1b7a904", "مؤشر أسعار التجزئة الأساسي البريطاني (سنوي)", "UK Core RPI (y/y)", null, 1, "yoy"],

  ["35d07131e0ef1408", "أسعار مخرجات المنتجين البريطانيين (شهري)", "UK PPI Output (m/m)", "ppi", 2, "mom"],

  ["60b01cac7eb9d607", "مؤشر أسعار المنازل البريطانية (سنوي)", "UK House Price Index (y/y)", null, 2, "yoy"],

  ["9a867b49597f7687", "مؤشر ثقة المستهلك البريطاني GfK", "UK GfK Consumer Confidence", null, 2, "main"],

  ["a989924bae5c9cd1", "استثمارات الأعمال البريطانية (سنوي)", "UK Business Investment (y/y)", null, 2, "yoy"],

  ["cb8e66faf302de10", "صافي الاحتياجات النقدية للقطاع العام البريطاني", "UK Public Sector Net Cash Requirement", null, 1, "main"],

  ["d5a55c252bc3c248", "صافي اقتراض القطاع العام البريطاني", "UK Public Sector Net Borrowing", null, 2, "main"],

]);

// JAPAN

registerMappings("JP", "JPY", [

  ["30fb86694756dcfb", "طلبات أدوات الآلات اليابانية (سنوي)", "Japan Machine Tool Orders (y/y)", null, 1, "yoy"],

  ["36ca43522546dc65", "مؤشر أسعار السلع للشركات اليابانية (شهري)", "Japan Corporate Goods Price Index (m/m)", "ppi", 2, "mom"],

  ["413d545e4cc44a40", "الاستثمارات الأجنبية في الأسهم اليابانية", "Foreign Investment in Japan Stocks", null, 1, "main"],

  ["30dd00a37be1ad42", "مؤشر أسعار السلع للشركات اليابانية (سنوي)", "Japan Corporate Goods Price Index (y/y)", "ppi", 2, "yoy"],

  ["dadf1796c73b5c4a", "الاستثمارات اليابانية في السندات الأجنبية", "Japan Foreign Bond Investment", null, 1, "main"],

  ["e42a7240ad97df03", "مؤشر تانكان للشركات الصغيرة غير الصناعية", "Japan Tankan Small Non-Manufacturing Index", null, 1, "main"],

  ["b034587d40ee7485", "الإنفاق الرأسمالي للشركات اليابانية الصغيرة", "Japan Tankan Small Industry Capex", null, 1, "main"],

  ["091c1548dc483244", "توقعات الشركات اليابانية الكبرى غير الصناعية", "Japan Tankan Large Non-Manufacturing Outlook", null, 2, "main"],

  ["4f1c6904e8e51bef", "مؤشر تانكان للشركات الصناعية الصغيرة", "Japan Tankan Small Manufacturing Index", null, 1, "main"],

  ["b017b0364520b393", "توقعات الشركات اليابانية الصغيرة غير الصناعية", "Japan Tankan Small Non-Manufacturing Outlook", null, 1, "main"],

  ["d268b5ed0c3a0334", "توقعات الشركات الصناعية اليابانية الصغيرة", "Japan Tankan Small Manufacturing Outlook", null, 1, "main"],

  ["9b540467dd50de6c", "معدل استغلال الطاقة الإنتاجية الياباني", "Japan Capacity Utilization Rate", null, 1, "main"],

  ["a1a8566ddd018989", "الإنتاج الصناعي الياباني (سنوي)", "Japan Industrial Production (y/y)", null, 2, "yoy"],

  ["58eb3832bc4fdd86", "طلبات الآلات الأساسية اليابانية (شهري)", "Japan Core Machinery Orders (m/m)", null, 2, "mom"],

  ["4e02d7d54a21e3c9", "طلبات الآلات الأساسية اليابانية (سنوي)", "Japan Core Machinery Orders (y/y)", null, 2, "yoy"],

  ["de820aa905a0a285", "الواردات اليابانية (سنوي)", "Japan Imports (y/y)", null, 2, "yoy"],

  ["5e478ee88f16e5d1", "مؤشر مديري المشتريات الصناعي الياباني", "Japan Manufacturing PMI", "manufacturing_pmi", 2, "main"],

  ["196ac614c4172d90", "مؤشر مديري المشتريات المركب الياباني", "Japan Composite PMI", null, 2, "main"],

  ["73a5b2d7d5ba2a8a", "التضخم الياباني المعدل موسميًا (شهري)", "Japan CPI SA (m/m)", "cpi", 2, "sa-mom"],

  ["8641dc89d98655c9", "مؤشر أسعار المستهلكين الياباني (سنوي)", "Japan CPI (y/y)", "cpi", 3, "yoy"],

]);

// AUSTRALIA

registerMappings("AU", "AUD", [

  ["3fa65ae0a69f1428", "توقعات التضخم الأسترالية لمعهد ملبورن", "Australia MI Inflation Expectations", null, 2, "main"],

  ["30cc4655133138c9", "معدل المشاركة في القوى العاملة الأسترالية", "Australia Participation Rate", null, 2, "main"],

]);

// NEW ZEALAND

registerMappings("NZ", "NZD", [

  ["b2f41c4bef72baf3", "أعداد الزوار إلى نيوزيلندا (شهري)", "New Zealand Visitor Arrivals (m/m)", null, 1, "mom"],

  ["0929dd5e21d388da", "أعداد الزوار إلى نيوزيلندا (سنوي)", "New Zealand Visitor Arrivals (y/y)", null, 1, "yoy"],

  ["67e09b3f8ac111e2", "صافي الهجرة الدائمة وطويلة الأجل إلى نيوزيلندا", "New Zealand Net Permanent and Long-Term Migration", null, 1, "main"],

  ["c5a4526652258b35", "صافي مراكز المضاربين على الدولار النيوزيلندي", "CFTC NZD Non-Commercial Net Positions", null, 2, "main"],

  ["7dc763e2c763b963", "مؤشر النشاط الخدمي النيوزيلندي", "BusinessNZ Services Index", "services_pmi", 2, "main"],

  ["6636a848797fc422", "مبيعات التجزئة بالبطاقات الإلكترونية (سنوي)", "New Zealand Electronic Card Retail Sales (y/y)", "retail_sales", 1, "yoy"],

  ["f28d8b097d55614e", "مؤشر أسعار منتجات الألبان العالمية GDT", "Global Dairy Trade Price Index", null, 2, "main"],

  ["885942da33efff7d", "الحساب الجاري النيوزيلندي", "New Zealand Current Account", null, 2, "main"],

  ["6d45720fdb4d6163", "نسبة الحساب الجاري إلى الناتج المحلي النيوزيلندي", "New Zealand Current Account to GDP Ratio", null, 1, "ratio"],

  ["43d14d84f9b21228", "حيازات غير المقيمين من الدين النيوزيلندي", "RBNZ Non-Resident Debt Holdings", null, 1, "main"],

  ["903d8a3502ef814c", "الناتج المحلي النيوزيلندي وفق الإنفاق (ربع سنوي)", "New Zealand GDP Expenditures (q/q)", "gdp", 2, "qoq"],

  ["fb3122f528d8e279", "مؤشر أسعار الغذاء النيوزيلندي (شهري)", "New Zealand Food Price Index (m/m)", null, 1, "mom"],

  ["ee69a888a2b20f9c", "الميزان التجاري النيوزيلندي", "New Zealand Trade Balance", null, 2, "main"],

  ["7aa300af4733ce53", "الصادرات النيوزيلندية", "New Zealand Exports", null, 1, "main"],

  ["de3e5bb2e3e1c6b7", "الواردات النيوزيلندية", "New Zealand Imports", null, 1, "main"],

  ["4ea60b29191b4edf", "مؤشر ثقة الأعمال النيوزيلندي ANZ", "New Zealand ANZ Business Confidence", null, 2, "main"],

  ["2186f125c738efb5", "مؤشر توقعات النشاط الاقتصادي النيوزيلندي ANZ", "New Zealand ANZ Activity Outlook", null, 1, "main"],

  ["fc5a99346844fbcb", "الإنفاق بالبطاقات الائتمانية في نيوزيلندا (سنوي)", "New Zealand Credit Card Spending (y/y)", null, 1, "yoy"],

]);

// SWITZERLAND

registerMappings("CH", "CHF", [

  ["c32631081ecf12d3", "صافي مراكز المضاربين على الفرنك السويسري", "CFTC CHF Non-Commercial Net Positions", null, 2, "main"],

  ["e93b291447484d9d", "مؤشر أسعار المنتجين السويسري (سنوي)", "Switzerland PPI (y/y)", "ppi", 2, "yoy"],

  ["8ddc9dece7fd671b", "مؤشر أسعار المنتجين السويسري (شهري)", "Switzerland PPI (m/m)", "ppi", 2, "mom"],

  ["4c1fe84dc8c7290e", "الصادرات السويسرية", "Switzerland Exports", null, 1, "main"],

  ["db1a899ea98cf637", "الميزان التجاري السويسري", "Switzerland Trade Balance", null, 2, "main"],

  ["0f38b8d556544f2e", "الواردات السويسرية", "Switzerland Imports", null, 1, "main"],

  ["adecc897423e5bba", "التوقعات الاقتصادية السويسرية SECO", "Switzerland SECO Economic Forecasts", null, 2, "projections"],

]);

// CHINA

registerMappings("CN", "CNY", [

  ["eb6cf265ffa5e6c3", "المعروض النقدي الصيني M2 (سنوي)", "China M2 Money Supply (y/y)", null, 2, "yoy"],

  ["a86f8b01e255cfa2", "نمو القروض القائمة في الصين (سنوي)", "China Outstanding Loan Growth (y/y)", null, 1, "yoy"],

  ["fde75663fcdc979f", "الاستثمار الأجنبي المباشر في الصين منذ بداية العام", "China Foreign Direct Investment YTD (y/y)", null, 2, "ytd-yoy"],

  ["95187733783c3c35", "مبيعات التجزئة الصينية (سنوي)", "China Retail Sales (y/y)", "retail_sales", 2, "yoy"],

  ["7b70507b50eb5349", "مبيعات التجزئة الصينية منذ بداية العام (سنوي)", "China Retail Sales YTD (y/y)", "retail_sales", 1, "ytd-yoy"],

]);

// SPAIN

registerMappings("ES", "EUR", [

  ["979d5aba53789f34", "مزاد أذون الخزانة الإسبانية لثلاثة أشهر", "Spain 3-Month Letras Auction", null, 1, "main"],

  ["d49fea1190b2397e", "مزاد أذون الخزانة الإسبانية لتسعة أشهر", "Spain 9-Month Letras Auction", null, 1, "main"],

  ["cc35e4bd38105409", "مزاد السندات الإسبانية لخمس سنوات", "Spain 5-Year Bonos Auction", null, 1, "main"],

  ["1b245866b94aa6b7", "مزاد السندات الإسبانية لعشر سنوات", "Spain 10-Year Bond Auction", null, 1, "main"],

  ["2099e1f2bca5d1d5", "مزاد السندات الإسبانية لثلاثين سنة", "Spain 30-Year Bond Auction", null, 1, "main"],

  ["c181a57740d9d51a", "مزاد السندات الإسبانية لثلاث سنوات", "Spain 3-Year Bonos Auction", null, 1, "main"],

]);

// FRANCE

registerMappings("FR", "EUR", [

  ["67882e372b387cf5", "مزاد أذون الخزانة الفرنسية لستة أشهر", "France 6-Month BTF Auction", null, 1, "main"],

  ["c3112610cbfbca69", "مزاد أذون الخزانة الفرنسية لاثني عشر شهرًا", "France 12-Month BTF Auction", null, 1, "main"],

  ["4c2ae6352c2c2922", "مزاد أذون الخزانة الفرنسية لثلاثة أشهر", "France 3-Month BTF Auction", null, 1, "main"],

  ["71adfdbad5b944ae", "مزاد السندات الفرنسية لثلاث سنوات", "France 3-Year OAT Auction", null, 1, "main"],

  ["eaaa8e7469a9e8c0", "مزاد السندات الفرنسية لخمس سنوات", "France 5-Year OAT Auction", null, 1, "main"],

]);

// ITALY

registerMappings("IT", "EUR", [

  ["23ec86b1d41ab9f4", "مزاد أذون الخزانة الإيطالية لاثني عشر شهرًا", "Italy 12-Month BOT Auction", null, 1, "main"],

  ["8271ba3650696ace", "مزاد السندات الإيطالية لثلاث سنوات", "Italy 3-Year BTP Auction", null, 1, "main"],

  ["424393709ac0dbdf", "مزاد السندات الإيطالية لسبع سنوات", "Italy 7-Year BTP Auction", null, 1, "main"],

]);

export function getTickAtlasMapping(
  seriesId: string | null,
  currency: string
): TickAtlasEventMapping | null {

  if (!seriesId) {
    return null;
  }

  const mapping =
    TICKATLAS_EVENT_MAPPINGS[seriesId];

  if (!mapping) {
    return null;
  }

  if (mapping.currency !== currency) {
    return null;
  }

  return mapping;
}