
import "server-only";

import type { FinanceCalendarEvent } from "./provider";

export interface EconomicEventMapping {
  ar: string;
  en: string;
  guide: string | null;
  importance?: number;
}


// ==========================================
// COUNTRIES AND CURRENCIES
// ==========================================

export const COUNTRY_CURRENCIES: Record<string, string> = {
  US: "USD",
  GB: "GBP",
  EU: "EUR",
  DE: "EUR",
  FR: "EUR",
  IT: "EUR",
  ES: "EUR",
  JP: "JPY",
  CA: "CAD",
  AU: "AUD",
  NZ: "NZD",
  CH: "CHF",
  CN: "CNY",
};


// ==========================================
// BROKER ALARAB EDITORIAL DICTIONARY
// ==========================================

export const EVENT_MAPPINGS: Record<
  string,
  EconomicEventMapping
> = {

  // UNITED STATES

  "fomc": {
  ar: "قرار الفائدة الأمريكية (الحد الأعلى)",
  en: "Federal Reserve Interest Rate Decision (Upper Bound)",
  guide: "fed_rate",
  importance: 3,
},

  "us-cpi": {
    ar: "مؤشر أسعار المستهلكين الأمريكي",
    en: "US Consumer Price Index (CPI)",
    guide: "cpi",
    importance: 3,
  },

  "us-core-cpi": {
    ar: "مؤشر أسعار المستهلكين الأساسي الأمريكي",
    en: "US Core Consumer Price Index",
    guide: "core_cpi",
    importance: 3,
  },

  "us-ppi": {
    ar: "مؤشر أسعار المنتجين الأمريكي",
    en: "US Producer Price Index",
    guide: "ppi",
    importance: 3,
  },

  "us-nfp": {
    ar: "الوظائف الأمريكية في القطاع غير الزراعي",
    en: "US Nonfarm Payrolls",
    guide: "nfp",
    importance: 3,
  },

  "us-unemployment": {
    ar: "معدل البطالة الأمريكي",
    en: "US Unemployment Rate",
    guide: "unemployment_rate",
    importance: 3,
  },

  "us-jobless-claims": {
    ar: "طلبات إعانة البطالة الأمريكية",
    en: "US Initial Jobless Claims",
    guide: "jobless_claims",
    importance: 3,
  },

  "us-pce": {
    ar: "مؤشر أسعار نفقات الاستهلاك الشخصي الأمريكي",
    en: "US PCE Price Index",
    guide: "pce",
    importance: 3,
  },

  "us-core-pce": {
    ar: "مؤشر أسعار نفقات الاستهلاك الشخصي الأساسي",
    en: "US Core PCE Price Index",
    guide: "pce",
    importance: 3,
  },

  "us-gdp": {
    ar: "الناتج المحلي الإجمالي الأمريكي",
    en: "US Gross Domestic Product",
    guide: "gdp",
    importance: 3,
  },

  "us-retail-sales": {
    ar: "مبيعات التجزئة الأمريكية",
    en: "US Retail Sales",
    guide: "retail_sales",
    importance: 3,
  },

  "us-productivity-costs": {
    ar: "إنتاجية القطاع غير الزراعي وتكاليف العمل الأمريكية",
    en: "US Productivity and Labor Costs",
    guide: null,
    importance: 2,
  },

  "us-trade-balance": {
    ar: "الميزان التجاري الأمريكي",
    en: "US Trade Balance",
    guide: null,
    importance: 2,
  },

  "us-existing-home-sales": {
    ar: "مبيعات المنازل القائمة الأمريكية",
    en: "US Existing Home Sales",
    guide: null,
    importance: 2,
  },

  "us-wholesale-trade": {
    ar: "تجارة الجملة الأمريكية",
    en: "US Wholesale Trade",
    guide: null,
    importance: 2,
  },

  "us-eia-petroleum": {
    ar: "التقرير الأسبوعي لمخزونات النفط الأمريكية",
    en: "US Weekly Petroleum Status Report",
    guide: "crude_oil_inventories",
    importance: 3,
  },

  "us-eia-natural-gas": {
    ar: "مخزونات الغاز الطبيعي الأمريكية",
    en: "US Natural Gas Storage",
    guide: null,
    importance: 2,
  },

  "us-eia-steo": {
    ar: "توقعات الطاقة قصيرة الأجل",
    en: "EIA Short-Term Energy Outlook",
    guide: null,
    importance: 2,
  },

  "us-real-earnings": {
    ar: "الأجور الحقيقية الأمريكية",
    en: "US Real Earnings",
    guide: null,
    importance: 2,
  },

  "us-quarterly-financial-manufacturing": {
    ar: "التقرير المالي الفصلي للقطاع الصناعي الأمريكي",
    en: "US Quarterly Financial Report – Manufacturing",
    guide: null,
    importance: 1,
  },

  "us-quarterly-financial-retail": {
    ar: "التقرير المالي الفصلي لقطاع التجزئة الأمريكي",
    en: "US Quarterly Financial Report – Retail",
    guide: null,
    importance: 1,
  },

  "us-services-revenue": {
    ar: "إيرادات قطاع الخدمات الأمريكي",
    en: "US Services Revenue",
    guide: null,
    importance: 1,
  },

  "us-business-formations": {
    ar: "طلبات تأسيس الشركات الأمريكية",
    en: "US Business Formation Statistics",
    guide: null,
    importance: 1,
  },

  "us-durable-goods": {
    ar: "طلبات السلع المعمرة الأمريكية",
    en: "US Durable Goods Orders",
    guide: "durable_goods",
    importance: 3,
  },


  // EUROZONE

  "ecb": {
    ar: "قرار الفائدة الأوروبية",
    en: "ECB Interest Rate Decision",
    guide: "ecb_rate",
    importance: 3,
  },

  "eu-gdp-employment": {
    ar: "الناتج المحلي الإجمالي والتوظيف في منطقة اليورو",
    en: "Eurozone GDP and Employment",
    guide: "gdp",
    importance: 2,
  },

  "eu-services-production": {
    ar: "إنتاج قطاع الخدمات في منطقة اليورو",
    en: "Eurozone Services Production",
    guide: null,
    importance: 1,
  },

  "eu-sentix": {
    ar: "مؤشر سينتكس لثقة المستثمرين في منطقة اليورو",
    en: "Eurozone Sentix Investor Confidence",
    guide: null,
    importance: 2,
  },

  "eu-cpi": {
    ar: "مؤشر أسعار المستهلكين في منطقة اليورو",
    en: "Eurozone Consumer Price Index",
    guide: "cpi",
    importance: 3,
  },


  // GERMANY

  "de-industrial-production": {
    ar: "الإنتاج الصناعي الألماني",
    en: "Germany Industrial Production",
    guide: null,
    importance: 2,
  },

  "de-factory-orders": {
    ar: "طلبات المصانع الألمانية",
    en: "Germany Factory Orders",
    guide: null,
    importance: 2,
  },

  "de-trade": {
    ar: "الميزان التجاري الألماني",
    en: "Germany Trade Balance",
    guide: null,
    importance: 2,
  },

  "de-cpi-final": {
    ar: "القراءة النهائية لمؤشر أسعار المستهلكين الألماني",
    en: "Germany Final Consumer Price Index",
    guide: "cpi",
    importance: 2,
  },

  "de-truck-toll": {
    ar: "مؤشر حركة الشاحنات في ألمانيا",
    en: "Germany Truck Toll Mileage Index",
    guide: null,
    importance: 1,
  },

  "de-insolvencies": {
    ar: "حالات الإعسار في ألمانيا",
    en: "Germany Insolvencies",
    guide: null,
    importance: 1,
  },


  // UNITED KINGDOM

  "boe": {
    ar: "قرار الفائدة البريطانية",
    en: "Bank of England Interest Rate Decision",
    guide: "boe_rate",
    importance: 3,
  },

  "gb-gdp": {
    ar: "الناتج المحلي الإجمالي البريطاني",
    en: "UK Gross Domestic Product",
    guide: "gdp",
    importance: 3,
  },

  "gb-production": {
    ar: "الإنتاج الصناعي البريطاني",
    en: "UK Industrial Production",
    guide: null,
    importance: 2,
  },

  "gb-trade": {
    ar: "الميزان التجاري البريطاني",
    en: "UK Trade Balance",
    guide: null,
    importance: 2,
  },

  "gb-construction-output": {
    ar: "إنتاج قطاع البناء البريطاني",
    en: "UK Construction Output",
    guide: null,
    importance: 1,
  },

  "gb-services": {
    ar: "مؤشر إنتاج قطاع الخدمات البريطاني",
    en: "UK Index of Services",
    guide: null,
    importance: 2,
  },

  "gb-realtime-indicators": {
    ar: "مؤشرات النشاط الاقتصادي البريطاني",
    en: "UK Real-Time Economic Activity Indicators",
    guide: null,
    importance: 1,
  },

  "gb-cpi": {
    ar: "مؤشر أسعار المستهلكين البريطاني",
    en: "UK Consumer Price Index",
    guide: "cpi",
    importance: 3,
  },


  // CANADA

  "boc": {
    ar: "قرار الفائدة الكندية",
    en: "Bank of Canada Interest Rate Decision",
    guide: "boc_rate",
    importance: 3,
  },

  "ca-trade": {
    ar: "الميزان التجاري الكندي للسلع",
    en: "Canada Merchandise Trade Balance",
    guide: null,
    importance: 2,
  },

  "ca-building-permits": {
    ar: "تصاريح البناء الكندية",
    en: "Canada Building Permits",
    guide: null,
    importance: 2,
  },

  "ca-national-balance-sheet": {
    ar: "حسابات الميزانية العمومية الوطنية الكندية",
    en: "Canada National Balance Sheet Accounts",
    guide: null,
    importance: 1,
  },


  // JAPAN

  "boj": {
    ar: "قرار الفائدة اليابانية",
    en: "Bank of Japan Interest Rate Decision",
    guide: "boj_rate",
    importance: 3,
  },

  "jp-gdp": {
    ar: "الناتج المحلي الإجمالي الياباني",
    en: "Japan Gross Domestic Product",
    guide: "gdp",
    importance: 3,
  },

  "jp-business-conditions": {
    ar: "مؤشر ظروف الأعمال في اليابان",
    en: "Japan Business Conditions Index",
    guide: null,
    importance: 2,
  },

    "jp-fx-reserves": {
    ar: "احتياطيات النقد الأجنبي اليابانية",
    en: "Japan Foreign Exchange Reserves",
    guide: null,
    importance: 1,
  },
  
  "jp-household-consumption": {
    ar: "إنفاق الاستهلاك الأسري في اليابان",
    en: "Japan Household Consumption Expenditure",
    guide: null,
    importance: 1,
  },

  "jp-household-spending": {
    ar: "إنفاق الأسر اليابانية",
    en: "Japan Household Spending",
    guide: null,
    importance: 2,
  },

  "jp-wages": {
    ar: "متوسط الأجور النقدية في اليابان",
    en: "Japan Labour Cash Earnings",
    guide: "average_earnings",
    importance: 2,
  },

  "jp-consumption-trend": {
    ar: "مؤشر اتجاهات الاستهلاك الياباني",
    en: "Japan Consumption Trend Index",
    guide: null,
    importance: 1,
  },


  // AUSTRALIA

  "rba": {
    ar: "قرار الفائدة الأسترالية",
    en: "RBA Interest Rate Decision",
    guide: "rba_rate",
    importance: 3,
  },

  "au-industrial-disputes": {
    ar: "النزاعات العمالية في أستراليا",
    en: "Australia Industrial Disputes",
    guide: null,
    importance: 1,
  },

  "au-multiple-job-holders": {
    ar: "العاملون في أكثر من وظيفة في أستراليا",
    en: "Australia Multiple Job Holders",
    guide: null,
    importance: 1,
  },


  // NEW ZEALAND

  "rbnz": {
    ar: "قرار الفائدة النيوزيلندية",
    en: "RBNZ Interest Rate Decision",
    guide: "rbnz_rate",
    importance: 3,
  },


  // SWITZERLAND

  "snb": {
    ar: "قرار الفائدة السويسرية",
    en: "SNB Interest Rate Decision",
    guide: "snb_rate",
    importance: 3,
  },

  "snb-news-conference": {
    ar: "المؤتمر الصحفي للبنك الوطني السويسري",
    en: "SNB Press Conference",
    guide: null,
    importance: 3,
  },


  // CHINA

  "cn-cpi": {
    ar: "مؤشر أسعار المستهلكين الصيني",
    en: "China Consumer Price Index",
    guide: "cpi",
    importance: 2,
  },

  "cn-ppi": {
    ar: "مؤشر أسعار المنتجين الصيني",
    en: "China Producer Price Index",
    guide: "ppi",
    importance: 2,
  },


  // ==========================================
  // ADDITIONAL ECONOMIC INDICATORS
  // ==========================================

  // UNITED STATES

  "us-adp": {
    ar: "التغير في وظائف القطاع الخاص الأمريكي ADP",
    en: "US ADP Employment Change",
    guide: null,
    importance: 3,
  },

  "us-jolts": {
    ar: "فرص العمل المتاحة الأمريكية JOLTS",
    en: "US JOLTS Job Openings",
    guide: null,
    importance: 3,
  },

  "us-consumer-confidence": {
    ar: "مؤشر ثقة المستهلك الأمريكي",
    en: "US Consumer Confidence",
    guide: "consumer_confidence",
    importance: 3,
  },

  "us-industrial-production": {
    ar: "الإنتاج الصناعي الأمريكي",
    en: "US Industrial Production",
    guide: null,
    importance: 2,
  },

  "us-durable-goods-orders": {
    ar: "طلبات السلع المعمرة الأمريكية",
    en: "US Durable Goods Orders",
    guide: "durable_goods",
    importance: 3,
  },

  "us-new-home-sales": {
    ar: "مبيعات المنازل الجديدة الأمريكية",
    en: "US New Home Sales",
    guide: null,
    importance: 2,
  },

  "beige-book": {
    ar: "تقرير الكتاب البيج للاحتياطي الفيدرالي",
    en: "Federal Reserve Beige Book",
    guide: null,
    importance: 2,
  },

  "us-flash-pmi": {
    ar: "القراءة الأولية لمؤشر مديري المشتريات الأمريكي",
    en: "US Flash PMI",
    guide: null,
    importance: 2,
  },

  "us-pmi-flash": {
    ar: "القراءة الأولية لمؤشر مديري المشتريات الأمريكي",
    en: "US Flash PMI",
    guide: null,
    importance: 2,
  },

  "us-pmi-manufacturing": {
    ar: "مؤشر مديري المشتريات الصناعي الأمريكي",
    en: "US Manufacturing PMI",
    guide: "manufacturing_pmi",
    importance: 2,
  },

  "us-pmi-services": {
    ar: "مؤشر مديري المشتريات الخدمي الأمريكي",
    en: "US Services PMI",
    guide: "services_pmi",
    importance: 2,
  },

  "us-ism-manufacturing": {
    ar: "مؤشر مديري المشتريات الصناعي الأمريكي ISM",
    en: "US ISM Manufacturing PMI",
    guide: "manufacturing_pmi",
    importance: 3,
  },

  "us-ism-services": {
    ar: "مؤشر مديري المشتريات غير الصناعي الأمريكي ISM",
    en: "US ISM Services PMI",
    guide: "services_pmi",
    importance: 3,
  },

  "us-factory-orders": {
    ar: "طلبات المصانع الأمريكية",
    en: "US Factory Orders",
    guide: null,
    importance: 2,
  },

  "us-construction-spending": {
    ar: "الإنفاق على البناء في الولايات المتحدة",
    en: "US Construction Spending",
    guide: null,
    importance: 2,
  },

  "us-steel-imports": {
    ar: "واردات الصلب الأمريكية",
    en: "US Steel Imports",
    guide: null,
    importance: 1,
  },

  "us-advance-economic-indicators": {
    ar: "القراءات الأولية للمؤشرات الاقتصادية الأمريكية",
    en: "US Advance Economic Indicators",
    guide: null,
    importance: 1,
  },

  "us-metro-employment": {
    ar: "التوظيف والبطالة في المناطق الحضرية الأمريكية",
    en: "US Metropolitan Area Employment and Unemployment",
    guide: null,
    importance: 1,
  },

  "us-county-employment-wages": {
    ar: "التوظيف والأجور في المقاطعات الأمريكية",
    en: "US County Employment and Wages",
    guide: null,
    importance: 1,
  },

  "us-treasury-frn": {
    ar: "مزاد سندات الخزانة الأمريكية ذات الفائدة المتغيرة",
    en: "US Treasury Floating Rate Note Auction",
    guide: null,
    importance: 1,
  },

  // EUROZONE

  "eu-pmi-flash": {
    ar: "القراءة الأولية لمؤشر مديري المشتريات في منطقة اليورو",
    en: "Eurozone Flash PMI",
    guide: null,
    importance: 2,
  },

  "eu-pmi-manufacturing": {
    ar: "مؤشر مديري المشتريات الصناعي في منطقة اليورو",
    en: "Eurozone Manufacturing PMI",
    guide: "manufacturing_pmi",
    importance: 2,
  },

  "eu-pmi-services": {
    ar: "مؤشر مديري المشتريات الخدمي في منطقة اليورو",
    en: "Eurozone Services PMI",
    guide: "services_pmi",
    importance: 2,
  },

  "eu-pmi-composite": {
    ar: "مؤشر مديري المشتريات المركب في منطقة اليورو",
    en: "Eurozone Composite PMI",
    guide: null,
    importance: 2,
  },

  "eu-unemployment": {
    ar: "معدل البطالة في منطقة اليورو",
    en: "Eurozone Unemployment Rate",
    guide: "unemployment_rate",
    importance: 2,
  },

  "eu-ppi": {
    ar: "مؤشر أسعار المنتجين في منطقة اليورو",
    en: "Eurozone Producer Price Index",
    guide: "ppi",
    importance: 2,
  },

  "eu-building-permits": {
    ar: "تصاريح البناء في منطقة اليورو",
    en: "Eurozone Building Permits",
    guide: null,
    importance: 1,
  },

  "eu-retail-trade": {
    ar: "مبيعات التجزئة في منطقة اليورو",
    en: "Eurozone Retail Trade",
    guide: "retail_sales",
    importance: 2,
  },

  "eu-industrial-import-prices": {
    ar: "أسعار الواردات الصناعية في منطقة اليورو",
    en: "Eurozone Industrial Import Prices",
    guide: null,
    importance: 1,
  },

  // GERMANY

  "de-pmi-flash": {
    ar: "القراءة الأولية لمؤشر مديري المشتريات الألماني",
    en: "Germany Flash PMI",
    guide: null,
    importance: 2,
  },

  "de-pmi-manufacturing": {
    ar: "مؤشر مديري المشتريات الصناعي الألماني",
    en: "Germany Manufacturing PMI",
    guide: "manufacturing_pmi",
    importance: 2,
  },

  "de-pmi-services": {
    ar: "مؤشر مديري المشتريات الخدمي الألماني",
    en: "Germany Services PMI",
    guide: "services_pmi",
    importance: 2,
  },

  "de-ifo": {
    ar: "مؤشر IFO لمناخ الأعمال الألماني",
    en: "Germany Ifo Business Climate",
    guide: null,
    importance: 2,
  },

  "de-gdp": {
    ar: "الناتج المحلي الإجمالي الألماني",
    en: "Germany Gross Domestic Product",
    guide: "gdp",
    importance: 3,
  },

  "de-employment": {
    ar: "التوظيف في ألمانيا",
    en: "Germany Employment",
    guide: null,
    importance: 2,
  },

  "de-cpi": {
    ar: "القراءة الأولية لمؤشر أسعار المستهلكين الألماني",
    en: "Germany Flash Consumer Price Index",
    guide: "cpi",
    importance: 3,
  },

  "de-import-prices": {
    ar: "مؤشر أسعار الواردات الألمانية",
    en: "Germany Import Prices",
    guide: null,
    importance: 1,
  },

  "de-retail-sales": {
    ar: "مبيعات التجزئة الألمانية",
    en: "Germany Retail Sales",
    guide: "retail_sales",
    importance: 2,
  },

  // UNITED KINGDOM

  "gb-pmi-flash": {
    ar: "القراءة الأولية لمؤشر مديري المشتريات البريطاني",
    en: "UK Flash PMI",
    guide: null,
    importance: 2,
  },

  "gb-pmi-manufacturing": {
    ar: "مؤشر مديري المشتريات الصناعي البريطاني",
    en: "UK Manufacturing PMI",
    guide: "manufacturing_pmi",
    importance: 2,
  },

  "gb-pmi-services": {
    ar: "مؤشر مديري المشتريات الخدمي البريطاني",
    en: "UK Services PMI",
    guide: "services_pmi",
    importance: 2,
  },

  "gb-business-insights": {
    ar: "مسح أوضاع الأعمال وتأثيرها على الاقتصاد البريطاني",
    en: "UK Business Insights and Economic Impact",
    guide: null,
    importance: 1,
  },

  // CANADA

  "ca-manufacturing-sales": {
    ar: "القراءة الأولية لمبيعات قطاع التصنيع الكندي",
    en: "Canada Manufacturing Sales Advance Indicator",
    guide: null,
    importance: 2,
  },

  "ca-wholesale-trade": {
    ar: "القراءة الأولية لتجارة الجملة الكندية",
    en: "Canada Wholesale Trade Advance Indicator",
    guide: null,
    importance: 2,
  },

  "ca-payroll-employment": {
    ar: "التوظيف والأجور وساعات العمل في كندا",
    en: "Canada Payroll Employment, Earnings and Hours",
    guide: null,
    importance: 2,
  },

  "ca-balance-of-payments": {
    ar: "ميزان المدفوعات الكندي",
    en: "Canada Balance of International Payments",
    guide: null,
    importance: 2,
  },

  "ca-gdp": {
    ar: "الناتج المحلي الإجمالي الكندي",
    en: "Canada Gross Domestic Product",
    guide: "gdp",
    importance: 3,
  },

  "ca-gdp-quarterly": {
    ar: "الناتج المحلي الإجمالي الكندي الفصلي",
    en: "Canada Quarterly GDP",
    guide: "gdp",
    importance: 3,
  },

  "ca-pmi-manufacturing": {
    ar: "مؤشر مديري المشتريات الصناعي الكندي",
    en: "Canada Manufacturing PMI",
    guide: "manufacturing_pmi",
    importance: 2,
  },

  "ca-pmi-services": {
    ar: "مؤشر مديري المشتريات الخدمي الكندي",
    en: "Canada Services PMI",
    guide: "services_pmi",
    importance: 2,
  },

  "ca-labour-productivity": {
    ar: "إنتاجية العمل في كندا",
    en: "Canada Labour Productivity",
    guide: null,
    importance: 2,
  },

  "ca-jobs": {
    ar: "تقرير سوق العمل الكندي",
    en: "Canada Labour Force Survey",
    guide: null,
    importance: 3,
  },

  "ca-field-crops": {
    ar: "إنتاج المحاصيل الزراعية الرئيسية في كندا",
    en: "Canada Principal Field Crops Production",
    guide: null,
    importance: 1,
  },

  // JAPAN

  "jp-services-activity": {
    ar: "نشاط قطاع الخدمات الياباني",
    en: "Japan Services Activity",
    guide: null,
    importance: 1,
  },

  "jp-pmi-flash": {
    ar: "القراءة الأولية لمؤشر مديري المشتريات الياباني",
    en: "Japan Flash PMI",
    guide: null,
    importance: 2,
  },

  "jp-pmi-manufacturing": {
    ar: "مؤشر مديري المشتريات الصناعي الياباني",
    en: "Japan Manufacturing PMI",
    guide: "manufacturing_pmi",
    importance: 2,
  },

  "jp-pmi-services": {
    ar: "مؤشر مديري المشتريات الخدمي الياباني",
    en: "Japan Services PMI",
    guide: "services_pmi",
    importance: 2,
  },

  "jp-tokyo-cpi": {
    ar: "مؤشر أسعار المستهلكين في طوكيو",
    en: "Tokyo Consumer Price Index",
    guide: "cpi",
    importance: 3,
  },

  "jp-trade": {
    ar: "إحصاءات التجارة الخارجية اليابانية",
    en: "Japan Trade Statistics",
    guide: null,
    importance: 2,
  },

  "jp-retail-sales": {
    ar: "مبيعات التجزئة اليابانية",
    en: "Japan Retail Sales",
    guide: "retail_sales",
    importance: 2,
  },

  "jp-industrial-shipments": {
    ar: "الشحنات والإمدادات الصناعية اليابانية",
    en: "Japan Industrial Shipments and Supply",
    guide: null,
    importance: 1,
  },

  "jp-production-dynamics": {
    ar: "إحصاءات اتجاهات الإنتاج الياباني",
    en: "Japan Production Dynamics",
    guide: null,
    importance: 1,
  },

  "jp-industrial-production": {
    ar: "الإنتاج الصناعي الياباني",
    en: "Japan Industrial Production",
    guide: null,
    importance: 2,
  },

  "jp-jobs-applicants": {
    ar: "نسبة الوظائف المتاحة إلى طالبي العمل في اليابان",
    en: "Japan Jobs-to-Applicants Ratio",
    guide: null,
    importance: 2,
  },

  "jp-labour-force": {
    ar: "مسح القوى العاملة اليابانية",
    en: "Japan Labour Force Survey",
    guide: null,
    importance: 2,
  },

  "jp-consumer-confidence": {
    ar: "مؤشر ثقة المستهلك الياباني",
    en: "Japan Consumer Confidence",
    guide: "consumer_confidence",
    importance: 2,
  },

  // AUSTRALIA

  "au-pmi-flash": {
    ar: "القراءة الأولية لمؤشر مديري المشتريات الأسترالي",
    en: "Australia Flash PMI",
    guide: null,
    importance: 2,
  },

  "au-pmi-manufacturing": {
    ar: "مؤشر مديري المشتريات الصناعي الأسترالي",
    en: "Australia Manufacturing PMI",
    guide: "manufacturing_pmi",
    importance: 2,
  },

  "au-pmi-services": {
    ar: "مؤشر مديري المشتريات الخدمي الأسترالي",
    en: "Australia Services PMI",
    guide: "services_pmi",
    importance: 2,
  },

  "au-construction-work-preliminary": {
    ar: "القراءة الأولية لأعمال البناء المنجزة في أستراليا",
    en: "Australia Construction Work Done Preliminary",
    guide: null,
    importance: 2,
  },

  "au-cpi": {
    ar: "مؤشر أسعار المستهلكين الأسترالي",
    en: "Australia Consumer Price Index",
    guide: "cpi",
    importance: 3,
  },

  "au-private-capex": {
    ar: "الإنفاق الرأسمالي للقطاع الخاص الأسترالي",
    en: "Australia Private Capital Expenditure",
    guide: null,
    importance: 2,
  },

  "au-household-spending": {
    ar: "إنفاق الأسر الأسترالية",
    en: "Australia Household Spending",
    guide: null,
    importance: 2,
  },

  "au-mineral-petroleum-exploration": {
    ar: "التنقيب عن المعادن والنفط في أستراليا",
    en: "Australia Mineral and Petroleum Exploration",
    guide: null,
    importance: 1,
  },

  "au-business-indicators": {
    ar: "مؤشرات قطاع الأعمال الأسترالي",
    en: "Australia Business Indicators",
    guide: null,
    importance: 2,
  },

  "au-balance-payments": {
    ar: "ميزان المدفوعات ووضع الاستثمار الدولي الأسترالي",
    en: "Australia Balance of Payments and Investment Position",
    guide: null,
    importance: 2,
  },

  "au-government-finance": {
    ar: "إحصاءات المالية العامة الأسترالية",
    en: "Australia Government Finance",
    guide: null,
    importance: 1,
  },

  "au-building-approvals": {
    ar: "تصاريح البناء الأسترالية",
    en: "Australia Building Approvals",
    guide: null,
    importance: 2,
  },

  "au-gdp": {
    ar: "الناتج المحلي الإجمالي الأسترالي",
    en: "Australia Gross Domestic Product",
    guide: "gdp",
    importance: 3,
  },

  "au-trade-goods": {
    ar: "التجارة الخارجية للسلع في أستراليا",
    en: "Australia International Trade in Goods",
    guide: null,
    importance: 2,
  },

  "au-securitiser-assets-liabilities": {
    ar: "أصول والتزامات مؤسسات التوريق الأسترالية",
    en: "Australia Securitiser Assets and Liabilities",
    guide: null,
    importance: 1,
  },

  "au-labour-account": {
    ar: "إحصاءات حسابات سوق العمل الأسترالي",
    en: "Australia Labour Account",
    guide: null,
    importance: 1,
  },

  // NEW ZEALAND

  "nz-retail-sales": {
    ar: "مبيعات التجزئة النيوزيلندية",
    en: "New Zealand Retail Sales",
    guide: "retail_sales",
    importance: 2,
  },

  "nz-employment-indicators": {
    ar: "مؤشرات التوظيف النيوزيلندية",
    en: "New Zealand Employment Indicators",
    guide: null,
    importance: 2,
  },

  "nz-building-consents": {
    ar: "تصاريح البناء النيوزيلندية",
    en: "New Zealand Building Consents",
    guide: null,
    importance: 2,
  },

  // SWITZERLAND

  "ch-employment": {
    ar: "التوظيف في سويسرا",
    en: "Switzerland Employment",
    guide: null,
    importance: 2,
  },

  "ch-retail-sales": {
    ar: "مبيعات التجزئة السويسرية",
    en: "Switzerland Retail Sales",
    guide: "retail_sales",
    importance: 2,
  },

  "ch-cpi": {
    ar: "مؤشر أسعار المستهلكين السويسري",
    en: "Switzerland Consumer Price Index",
    guide: "cpi",
    importance: 3,
  },

  // CHINA

  "cn-industrial-profits": {
    ar: "أرباح الشركات الصناعية الصينية",
    en: "China Industrial Profits",
    guide: null,
    importance: 2,
  },

  "cn-pmi": {
    ar: "مؤشر مديري المشتريات الرسمي الصيني",
    en: "China Official PMI",
    guide: null,
    importance: 3,
  },

  "cn-caixin-pmi": {
    ar: "مؤشر كايكسين لمديري المشتريات الصناعي الصيني",
    en: "China Caixin Manufacturing PMI",
    guide: "manufacturing_pmi",
    importance: 3,
  },



  // TREASURY AUCTIONS

  "us-treasury-bills": {
    ar: "مزاد أذون الخزانة الأمريكية",
    en: "US Treasury Bill Auction",
    guide: null,
    importance: 1,
  },

  "us-treasury-notes": {
    ar: "مزاد سندات الخزانة الأمريكية متوسطة الأجل",
    en: "US Treasury Note Auction",
    guide: null,
    importance: 2,
  },

  "us-treasury-bonds": {
    ar: "مزاد سندات الخزانة الأمريكية طويلة الأجل",
    en: "US Treasury Bond Auction",
    guide: null,
    importance: 2,
  },

};


// ==========================================
// CENTRAL BANK SPEECHES
// ==========================================

const SPEAKER_NAMES: Record<string, string> = {

  "Andrew Bailey": "أندرو بيلي",
  "Christine Lagarde": "كريستين لاغارد",
  "Jerome Powell": "جيروم باول",
  "Christopher J. Waller": "كريستوفر والر",
  "Christopher Waller": "كريستوفر والر",
  "Lisa D. Cook": "ليزا كوك",
  "Lisa Cook": "ليزا كوك",
  "Austan Goolsbee": "أوستان غولسبي",
  "Philip R. Lane": "فيليب لين",
  "Philip Lane": "فيليب لين",
  "Claudia Buch": "كلوديا بوخ",
  "Frank Elderson": "فرانك إلدرسون",
  "Piero Cipollone": "بييرو تشيبولوني",
  "Joachim Nagel": "يواخيم ناغل",
  "Michael Theurer": "ميشائيل تويرر",
  "Sabine Mauderer": "سابينه ماودرر",
  "Fritzi Köhler-Geib": "فريتزي كولر غايب",

};

const CENTRAL_BANK_NAMES: Record<string, string> = {
  US: "الاحتياطي الفيدرالي الأمريكي",
  GB: "بنك إنجلترا",
  EU: "البنك المركزي الأوروبي",
  DE: "البنك المركزي الألماني",
  CA: "بنك كندا",
  AU: "الاحتياطي الأسترالي",
  NZ: "الاحتياطي النيوزيلندي",
  JP: "بنك اليابان",
  CH: "البنك الوطني السويسري",
  CN: "بنك الشعب الصيني",
};

const CENTRAL_BANK_NAMES_EN: Record<string, string> = {
  US: "Fed",
  GB: "BoE",
  EU: "ECB",
  DE: "Bundesbank",
  CA: "BoC",
  AU: "RBA",
  NZ: "RBNZ",
  JP: "BoJ",
  CH: "SNB",
  CN: "PBoC",
};


// ==========================================
// IMPORTANCE
// ==========================================

export function getImportance(
  impact: string
): number {

  if (impact === "high") return 3;

  if (impact === "medium") return 2;

  if (impact === "low") return 1;

  return 0;

}



// ==========================================
// MAIN EVENT MAPPING
// ==========================================

export function getEventMapping(
  event: FinanceCalendarEvent
): EconomicEventMapping {

  const code = event.series_code;

  const originalName =
    event.name ||
    event.title ||
    event.series_name ||
    code;


  // ==========================================
  // CENTRAL BANK SPEECHES
  // ==========================================

  if (
    event.category === "central-bank-speeches" ||
    code.endsWith("-speeches")
  ) {

    const bank =
      CENTRAL_BANK_NAMES[event.country] ??
      "البنك المركزي";

    const bankEn =
      CENTRAL_BANK_NAMES_EN[event.country] ??
      "Central Bank";

    const speaker = Object.entries(
      SPEAKER_NAMES
    ).find(([english]) =>
      originalName.includes(english)
    );

    const isHighImportance = [
      "Andrew Bailey",
      "Christine Lagarde",
      "Jerome Powell",
    ].some((name) =>
      originalName.includes(name)
    );

    const speakerNameEn =
      speaker?.[0]
        .replace(/\s+[A-Z]\.\s+/g, " ")
        .trim();

    return {

      ar: speaker
        ? `تصريحات ${speaker[1]} – ${bank}`
        : `تصريحات مسؤول في ${bank}`,

      en: speakerNameEn
        ? `${bankEn} ${speakerNameEn} Remarks`
        : `${bankEn} Official Remarks`,

      guide: "central_bank_speech",

      importance: isHighImportance
        ? 3
        : getImportance(event.impact),

    };

  }


  // ==========================================
  // EXACT DICTIONARY MATCH
  // ==========================================

  const mapping = EVENT_MAPPINGS[code];

  if (mapping) {


    // ========================================
    // US TREASURY AUCTIONS
    // ========================================

    if (code.startsWith("us-treasury-")) {

      const term = originalName.match(
        /\d+\s*[-–]\s*(?:Year|Month|Week)(?:\s+\d+\s*[-–]\s*Month)?/i
      );

      const englishTerm = term?.[0]
        .replace(/\s*[-–]\s*/g, "-")
        .trim();

      const arabicTerm = englishTerm
        ?.replace(/-Year/gi, " سنة")
        .replace(/-Month/gi, " شهر")
        .replace(/-Week/gi, " أسبوع");

      const auctionNames: Record<string, string> = {

        "us-treasury-bills":
          "Treasury Bill Auction",

        "us-treasury-notes":
          "Treasury Note Auction",

        "us-treasury-bonds":
          "Treasury Bond Auction",

        "us-treasury-frn":
          "Treasury Floating Rate Note Auction",

      };

      const auctionName = auctionNames[code];

      return {

        ...mapping,

        ar: arabicTerm
          ? `${mapping.ar} (${arabicTerm})`
          : mapping.ar,

        en: auctionName && englishTerm
          ? `US ${englishTerm} ${auctionName}`
          : mapping.en,

      };

    }

    return mapping;

  }


  // ==========================================
  // UNKNOWN INDICATORS
  // ==========================================

  // Unknown indicators must be reviewed
  // before being published in Arabic.

  return {

    ar: "",

    en: originalName,

    guide: null,

    importance: getImportance(event.impact),

  };

}


// ==========================================
// REFERENCE PERIOD LABELS
// ==========================================

export function getMeasureSuffix(
  unit: string | null,
  language: "ar" | "en"
): string {

  if (!unit) return "";

  const value = unit.toLowerCase();

  if (value.includes("annualised") ||
      value.includes("annualized")) {

    if (value.includes("q/q")) {

      return language === "ar"
        ? " (ربع سنوي محسوب على أساس سنوي)"
        : " (q/q annualized)";

    }

    return language === "ar"
      ? " (بمعدل سنوي)"
      : " (annualized)";

  }

  if (value.includes("m/m")) {

    return language === "ar"
      ? " (شهري)"
      : " (m/m)";

  }

  if (value.includes("y/y")) {

    return language === "ar"
      ? " (سنوي)"
      : " (y/y)";

  }

  if (value.includes("q/q")) {

    return language === "ar"
      ? " (ربع سنوي)"
      : " (q/q)";

  }

  return "";

}
