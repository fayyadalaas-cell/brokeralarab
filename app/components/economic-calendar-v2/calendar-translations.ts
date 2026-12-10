import type {
  CalendarLanguage,
  CalendarTimezone,
  MarketSymbol,
  WeatherLevel,
} from "./calendar-types";

/* =========================================================
   BROKER ALARAB
   ECONOMIC CALENDAR V2 — TRANSLATIONS
========================================================= */

export const CALENDAR_TRANSLATIONS = {

  ar: {

    calendarTitle: "التقويم الاقتصادي",

    weeklyCalendar: "أخبار الفوركس لهذا الأسبوع",

    lastWeek: "الأسبوع الماضي",
    thisWeek: "الأسبوع الحالي",
    nextWeek: "الأسبوع القادم",

    yesterday: "أمس",
    today: "اليوم",
    tomorrow: "غداً",

    selectedDay: "اليوم المختار",
    allDays: "جميع الأيام",

    weeklyEvents: "أحداث الأسبوع",
    highImpactEvents: "أخبار مهمة",
    currencies: "العملات",
    countries: "الدول",

    timezone: "المنطقة الزمنية",
    localTime: "التوقيت المحلي",
    lastUpdated: "آخر تعديل للبيانات",

    refresh: "تحديث",
    refreshing: "جارٍ التحديث",
    loading: "جارٍ تحميل البيانات",

    loadingError: "تعذر تحميل التقويم الاقتصادي.",
    refreshError: "تعذر تحديث البيانات. يتم عرض آخر بيانات متوفرة.",
    retry: "إعادة المحاولة",

    nextEvent: "الخبر الاقتصادي القادم",
    nextHighImpact: "أهم خبر اقتصادي قادم",
    timeRemaining: "الوقت المتبقي",

    /* MARKET WEATHER */

    marketWeather: "طقس الأسواق",

    marketWeatherSubtitle:
      "نظرة أسبوعية على كثافة وأهمية الأحداث الاقتصادية المجدولة.",

    economicPressure: "الضغط الاقتصادي",

    calm: "هادئ",
    moderate: "معتدل",
    storm: "عاصف",
    unknown: "غير متاح",

    busiestDay: "أعلى ضغط اقتصادي",
    busiestHours: "ساعات الذروة",
    majorEvents: "أبرز الأحداث",

    weatherMethodology:
      "يعتمد المؤشر على عدد الأحداث الاقتصادية المجدولة وأهميتها وتزامنها، ولا يمثل توقعاً لاتجاه الأسعار أو قياساً مباشراً للتقلبات الفعلية.",

    incompleteCoverage:
      "قد تكون البيانات المتوفرة لهذا اليوم غير مكتملة.",

    noWeatherData:
      "لا تتوفر بيانات كافية لتقييم الضغط الاقتصادي.",

    unscheduledEvents: "أحداث دون موعد محدد",

    /* ECONOMIC HEATMAP */

    heatmap: "خريطة الحرارة الاقتصادية",

    heatmapSubtitle:
      "اكتشف ساعات تركز الأحداث الاقتصادية خلال الأسبوع.",

    heatmapInstruction:
      "اضغط على أي ساعة لعرض الأحداث الاقتصادية المرتبطة بها.",

    lowPressure: "ضغط منخفض",
    mediumPressure: "ضغط متوسط",
    highPressure: "ضغط مرتفع",

    noScheduledEvents: "لا توجد أحداث مجدولة في البيانات المتاحة",

    clearHourSelection: "إلغاء تحديد الساعة",

    selectedHour: "الساعة المختارة",

    /* FILTERS */

    filters: "الفلاتر",
    search: "ابحث عن حدث اقتصادي أو عملة",
    resetFilters: "إعادة ضبط الفلاتر",

    allCountries: "جميع الدول",
    allCurrencies: "جميع العملات",
    allImportance: "جميع مستويات الأهمية",
    allAssets: "جميع الأسواق",

    country: "الدولة",
    currency: "العملة",
    importance: "الأهمية",
    asset: "الأصل المالي",

    low: "منخفضة",
    medium: "متوسطة",
    high: "مرتفعة",
    holiday: "عطلة رسمية",

    assetCoverageNote:
      "فلترة الأصول المالية تغطي حالياً الأخبار مرتفعة الأهمية المرتبطة بها.",

    /* ECONOMIC EVENTS TABLE */

    eventsTable: "جدول الأحداث الاقتصادية",

    time: "الوقت",
    event: "الحدث الاقتصادي",

    actual: "الفعلي",
    forecast: "المتوقع",
    previous: "السابق",

    referencePeriod: "الفترة المرجعية",

    upcoming: "قادم",
    pending: "بانتظار البيانات",
    released: "صدرت النتيجة",
    unavailable: "غير متاح",
    notApplicable: "لا ينطبق",

    tentative: "موعد غير محدد",
    allDay: "طوال اليوم",

    noEvents:
      "لا توجد أحداث مطابقة ضمن البيانات المتوفرة.",

    showMore: "عرض المزيد من الأحداث",
    showLess: "عرض أقل",
    viewDetails: "تفاصيل الخبر",
    viewAnalysis: "تحليل الأسواق",

    /* EVENT DETAILS */

    overview: "نظرة عامة",
    marketReaction: "تحليل حركة الأسواق",
    historicalReplay: "المقارنات التاريخية",

    whyItMatters: "ما أهمية هذا الخبر؟",
    potentialImpact: "التأثير المحتمل على الأسواق",
    affectedAssets: "الأصول المالية المرتبطة",
    eventSource: "مصدر الخبر",

    noGuide:
      "لا يتوفر شرح إضافي لهذا المؤشر حالياً.",

    /* MARKET CHART */

    marketChart: "حركة السعر حول الخبر",

    beforeRelease: "قبل صدور الخبر",
    afterRelease: "بعد صدور الخبر",
    releaseTime: "موعد صدور الخبر",

    chartTimeframe: "الإطار الزمني",

    oneMinute: "دقيقة واحدة",
    fiveMinutes: "5 دقائق",
    fifteenMinutes: "15 دقيقة",

    baselinePrice: "السعر المرجعي قبل الخبر",

    chartUpcoming:
      "لم يحن موعد الخبر بعد. ستظهر البيانات السعرية عند توفرها بعد الموعد المجدول.",

    chartPending:
      "بانتظار توفر البيانات السعرية المؤرشفة.",

    chartUnavailable:
      "لا تتوفر بيانات سعرية كافية لهذا الخبر والأصل المالي.",

    partialData: "بيانات جزئية",
    completedAnalysis: "تحليل مكتمل",

    dataCoverage: "تغطية البيانات",

    candle: "شمعة سعرية",
    candles: "الشموع السعرية",

    open: "الافتتاح",
    highPrice: "الأعلى",
    lowPrice: "الأدنى",
    close: "الإغلاق",

    /* MARKET REACTIONS */

    priceReaction: "استجابة السعر حول الخبر",

    after1m: "بعد دقيقة",
    after5m: "بعد 5 دقائق",
    after15m: "بعد 15 دقيقة",
    after30m: "بعد 30 دقيقة",
    after60m: "بعد ساعة",
    after120m: "بعد ساعتين",

    maximumRise: "أقصى ارتفاع",
    maximumDecline: "أقصى انخفاض",

    volatility: "التقلبات السعرية",
    volatilityBefore: "التقلبات قبل الخبر",
    volatilityAfter: "التقلبات بعد الخبر",
    volatilityRatio: "نسبة تغير التقلبات",

    reactionMethodology:
      "تعرض التحليلات حركة الأسعار حول الموعد المجدول للخبر، ولا تثبت أن الخبر وحده تسبب في هذه الحركة.",

    /* HISTORICAL REPLAY */

    historicalTitle: "استجابة الأسواق في الإصدارات السابقة",

    historicalSubtitle:
      "مقارنة القراءات الاقتصادية السابقة وحركة الأصول المالية حولها.",

    collectingHistory:
      "نعمل على تجميع الإصدارات الاقتصادية والبيانات السعرية التاريخية.",

    insufficientHistory:
      "البيانات التاريخية المتوفرة غير كافية لحساب المتوسطات بعد.",

    historicalReleases: "الإصدارات المؤرشفة",

    completedReactions: "التحليلات المكتملة",

    averageChange: "متوسط التغير",

    averageAbsoluteChange: "متوسط الحركة المطلقة",

    averageVolatility: "متوسط نسبة التقلبات",

    positiveReleases: "إصدارات شهدت ارتفاعاً",

    negativeReleases: "إصدارات شهدت انخفاضاً",

    economicSurprise: "المفاجأة الاقتصادية",

    sampleSize: "حجم العينة",

    historicalDisclaimer:
      "حركة الأسعار خلال الإصدارات السابقة لا تضمن تكرار النتائج مستقبلاً.",

    /* COMMON */

    methodology: "منهجية الحساب",
    dataSources: "مصادر البيانات",
    disclaimer: "إخلاء المسؤولية",

    details: "التفاصيل",
    closePanel: "إغلاق",
    notAvailable: "غير متوفر",

    riskDisclaimer:
      "المعلومات والتحليلات المعروضة لأغراض تعليمية وإعلامية فقط، ولا تشكل توصية بشراء أو بيع أي أصل مالي.",

  },

  en: {

    calendarTitle: "Economic Calendar",

    weeklyCalendar: "Forex News This Week",

    lastWeek: "Last Week",
    thisWeek: "This Week",
    nextWeek: "Next Week",

    yesterday: "Yesterday",
    today: "Today",
    tomorrow: "Tomorrow",

    selectedDay: "Selected Day",
    allDays: "All Days",

    weeklyEvents: "Weekly Events",
    highImpactEvents: "High Impact",
    currencies: "Currencies",
    countries: "Countries",

    timezone: "Time Zone",
    localTime: "Local Time",
    lastUpdated: "Data Last Changed",

    refresh: "Refresh",
    refreshing: "Refreshing",
    loading: "Loading Data",

    loadingError: "Unable to load the economic calendar.",
    refreshError: "Unable to refresh. Showing the last available data.",
    retry: "Try Again",

    nextEvent: "Next Economic Event",
    nextHighImpact: "Next High-Impact Event",
    timeRemaining: "Time Remaining",

    /* MARKET WEATHER */

    marketWeather: "Market Weather",

    marketWeatherSubtitle:
      "A weekly overview of scheduled economic event density and importance.",

    economicPressure: "Economic Event Pressure",

    calm: "Calm",
    moderate: "Moderate",
    storm: "Stormy",
    unknown: "Unavailable",

    busiestDay: "Highest Economic Pressure",
    busiestHours: "Peak Hours",
    majorEvents: "Major Events",

    weatherMethodology:
      "The indicator is based on the number, importance and timing of scheduled economic events. It does not predict price direction or directly measure actual market volatility.",

    incompleteCoverage:
      "Available data for this day may be incomplete.",

    noWeatherData:
      "Insufficient data to assess economic event pressure.",

    unscheduledEvents: "Events Without a Confirmed Time",

    /* ECONOMIC HEATMAP */

    heatmap: "Economic Heatmap",

    heatmapSubtitle:
      "Explore hours with concentrated economic events throughout the week.",

    heatmapInstruction:
      "Select an hour to view its associated economic events.",

    lowPressure: "Low Pressure",
    mediumPressure: "Moderate Pressure",
    highPressure: "High Pressure",

    noScheduledEvents: "No scheduled events in the available data",

    clearHourSelection: "Clear Hour Selection",

    selectedHour: "Selected Hour",

    /* FILTERS */

    filters: "Filters",
    search: "Search events or currencies",
    resetFilters: "Reset Filters",

    allCountries: "All Countries",
    allCurrencies: "All Currencies",
    allImportance: "All Impact Levels",
    allAssets: "All Markets",

    country: "Country",
    currency: "Currency",
    importance: "Impact",
    asset: "Financial Asset",

    low: "Low",
    medium: "Medium",
    high: "High",
    holiday: "Holiday",

    assetCoverageNote:
      "Asset filters currently cover associated high-impact events.",

    /* ECONOMIC EVENTS TABLE */

    eventsTable: "Economic Events",

    time: "Time",
    event: "Economic Event",

    actual: "Actual",
    forecast: "Forecast",
    previous: "Previous",

    referencePeriod: "Reference Period",

    upcoming: "Upcoming",
    pending: "Awaiting Data",
    released: "Released",
    unavailable: "Unavailable",
    notApplicable: "Not Applicable",

    tentative: "Tentative",
    allDay: "All Day",

    noEvents:
      "No matching events in the available data.",

    showMore: "Show More Events",
    showLess: "Show Less",
    viewDetails: "Event Details",
    viewAnalysis: "Market Analysis",

    /* EVENT DETAILS */

    overview: "Overview",
    marketReaction: "Market Reaction",
    historicalReplay: "Historical Replay",

    whyItMatters: "Why Does This Event Matter?",
    potentialImpact: "Potential Market Impact",
    affectedAssets: "Related Financial Assets",
    eventSource: "Event Source",

    noGuide:
      "No additional explanation is currently available for this indicator.",

    /* MARKET CHART */

    marketChart: "Price Action Around the Release",

    beforeRelease: "Before Release",
    afterRelease: "After Release",
    releaseTime: "Scheduled Release Time",

    chartTimeframe: "Chart Timeframe",

    oneMinute: "1 Minute",
    fiveMinutes: "5 Minutes",
    fifteenMinutes: "15 Minutes",

    baselinePrice: "Pre-Release Reference Price",

    chartUpcoming:
      "This event is upcoming. Price data will appear when available after the scheduled release.",

    chartPending:
      "Waiting for archived market data.",

    chartUnavailable:
      "Insufficient market data for this event and financial asset.",

    partialData: "Partial Data",
    completedAnalysis: "Completed Analysis",

    dataCoverage: "Data Coverage",

    candle: "Candle",
    candles: "Candles",

    open: "Open",
    highPrice: "High",
    lowPrice: "Low",
    close: "Close",

    /* MARKET REACTIONS */

    priceReaction: "Price Reaction Around the Release",

    after1m: "After 1 Min",
    after5m: "After 5 Min",
    after15m: "After 15 Min",
    after30m: "After 30 Min",
    after60m: "After 1 Hour",
    after120m: "After 2 Hours",

    maximumRise: "Maximum Rise",
    maximumDecline: "Maximum Decline",

    volatility: "Price Volatility",
    volatilityBefore: "Pre-Release Volatility",
    volatilityAfter: "Post-Release Volatility",
    volatilityRatio: "Volatility Ratio",

    reactionMethodology:
      "Market reactions describe price movements around the scheduled release time. They do not establish that the event alone caused those movements.",

    /* HISTORICAL REPLAY */

    historicalTitle: "Historical Market Reactions",

    historicalSubtitle:
      "Compare previous economic releases and associated market price movements.",

    collectingHistory:
      "Historical economic releases and market data are currently being collected.",

    insufficientHistory:
      "Insufficient historical data to calculate meaningful averages.",

    historicalReleases: "Archived Releases",

    completedReactions: "Completed Reactions",

    averageChange: "Average Change",

    averageAbsoluteChange: "Average Absolute Change",

    averageVolatility: "Average Volatility Ratio",

    positiveReleases: "Positive Reactions",

    negativeReleases: "Negative Reactions",

    economicSurprise: "Economic Surprise",

    sampleSize: "Sample Size",

    historicalDisclaimer:
      "Historical market reactions do not guarantee future results.",

    /* COMMON */

    methodology: "Methodology",
    dataSources: "Data Sources",
    disclaimer: "Disclaimer",

    details: "Details",
    closePanel: "Close",
    notAvailable: "Not Available",

    riskDisclaimer:
      "The information and analysis provided are for educational and informational purposes only and do not constitute a recommendation to buy or sell any financial asset.",

  },

} as const;

/* =========================================================
   TRANSLATION HELPER
========================================================= */

export function getCalendarTranslations(
  language: CalendarLanguage
) {

  return CALENDAR_TRANSLATIONS[language];

}

/* =========================================================
   MARKET ASSETS
========================================================= */

export const MARKET_ASSETS: {

  symbol: MarketSymbol;

  label: string;

  name_ar: string;

  name_en: string;

  category: "forex" | "metal" | "index" | "energy";

}[] = [

  {
    symbol: "XAUUSD",
    label: "XAU/USD",
    name_ar: "الذهب",
    name_en: "Gold",
    category: "metal",
  },

  {
    symbol: "EURUSD",
    label: "EUR/USD",
    name_ar: "اليورو / الدولار",
    name_en: "Euro / US Dollar",
    category: "forex",
  },

  {
    symbol: "GBPUSD",
    label: "GBP/USD",
    name_ar: "الإسترليني / الدولار",
    name_en: "British Pound / US Dollar",
    category: "forex",
  },

  {
    symbol: "USDJPY",
    label: "USD/JPY",
    name_ar: "الدولار / الين",
    name_en: "US Dollar / Japanese Yen",
    category: "forex",
  },

  {
    symbol: "USDCAD",
    label: "USD/CAD",
    name_ar: "الدولار الأمريكي / الكندي",
    name_en: "US Dollar / Canadian Dollar",
    category: "forex",
  },

  {
    symbol: "AUDUSD",
    label: "AUD/USD",
    name_ar: "الدولار الأسترالي / الأمريكي",
    name_en: "Australian Dollar / US Dollar",
    category: "forex",
  },

  {
    symbol: "NZDUSD",
    label: "NZD/USD",
    name_ar: "الدولار النيوزيلندي / الأمريكي",
    name_en: "New Zealand Dollar / US Dollar",
    category: "forex",
  },

  {
    symbol: "USDCHF",
    label: "USD/CHF",
    name_ar: "الدولار / الفرنك السويسري",
    name_en: "US Dollar / Swiss Franc",
    category: "forex",
  },

  {
    symbol: "USTECH100",
    label: "NASDAQ 100",
    name_ar: "ناسداك 100",
    name_en: "NASDAQ 100",
    category: "index",
  },

  {
    symbol: "US500",
    label: "S&P 500",
    name_ar: "ستاندرد آند بورز 500",
    name_en: "S&P 500",
    category: "index",
  },

  {
    symbol: "WTI",
    label: "WTI",
    name_ar: "النفط الأمريكي",
    name_en: "WTI Crude Oil",
    category: "energy",
  },

  {
    symbol: "BRENT",
    label: "BRENT",
    name_ar: "خام برنت",
    name_en: "Brent Crude Oil",
    category: "energy",
  },

];

/* =========================================================
   ASSET NAME HELPER
========================================================= */

export function getAssetName(
  symbol: MarketSymbol,
  language: CalendarLanguage
): string {

  const asset = MARKET_ASSETS.find(
    item => item.symbol === symbol
  );

  if (!asset) return symbol;

  return language === "ar"
    ? asset.name_ar
    : asset.name_en;

}

export function getAssetLabel(
  symbol: MarketSymbol
): string {

  return MARKET_ASSETS.find(
    item => item.symbol === symbol
  )?.label ?? symbol;

}

/* =========================================================
   WEATHER STYLES
========================================================= */

export const WEATHER_STYLES: Record<

  WeatherLevel,

  {

    text: string;

    background: string;

    border: string;

    fill: string;

    color: string;

  }

> = {

  calm: {

    text: "text-emerald-700",
    background: "bg-emerald-50",
    border: "border-emerald-200",
    fill: "bg-emerald-500",
    color: "#16a34a",

  },

  moderate: {

    text: "text-amber-700",
    background: "bg-amber-50",
    border: "border-amber-200",
    fill: "bg-amber-400",
    color: "#d97706",

  },

  storm: {

    text: "text-rose-700",
    background: "bg-rose-50",
    border: "border-rose-200",
    fill: "bg-rose-500",
    color: "#dc2626",

  },

  unknown: {

    text: "text-slate-500",
    background: "bg-slate-50",
    border: "border-slate-200",
    fill: "bg-slate-300",
    color: "#94a3b8",

  },

};

/* =========================================================
   WEATHER LABEL
========================================================= */

export function getWeatherLabel(
  level: WeatherLevel,
  language: CalendarLanguage
): string {

  return CALENDAR_TRANSLATIONS[language][level];

}

/* =========================================================
   TIMEZONES
========================================================= */

export const CALENDAR_TIMEZONES: CalendarTimezone[] = [

  { timezone: "Asia/Riyadh", name_ar: "السعودية", name_en: "Saudi Arabia" },
  { timezone: "Asia/Dubai", name_ar: "الإمارات", name_en: "United Arab Emirates" },
  { timezone: "Asia/Kuwait", name_ar: "الكويت", name_en: "Kuwait" },
  { timezone: "Asia/Qatar", name_ar: "قطر", name_en: "Qatar" },
  { timezone: "Asia/Bahrain", name_ar: "البحرين", name_en: "Bahrain" },
  { timezone: "Asia/Muscat", name_ar: "عُمان", name_en: "Oman" },
  { timezone: "Asia/Amman", name_ar: "الأردن", name_en: "Jordan" },
  { timezone: "Africa/Cairo", name_ar: "مصر", name_en: "Egypt" },
  { timezone: "Asia/Baghdad", name_ar: "العراق", name_en: "Iraq" },
  { timezone: "Asia/Beirut", name_ar: "لبنان", name_en: "Lebanon" },
  { timezone: "Asia/Hebron", name_ar: "فلسطين", name_en: "Palestine" },
  { timezone: "Asia/Damascus", name_ar: "سوريا", name_en: "Syria" },
  { timezone: "Africa/Casablanca", name_ar: "المغرب", name_en: "Morocco" },
  { timezone: "Africa/Algiers", name_ar: "الجزائر", name_en: "Algeria" },
  { timezone: "Africa/Tunis", name_ar: "تونس", name_en: "Tunisia" },
  { timezone: "Africa/Tripoli", name_ar: "ليبيا", name_en: "Libya" },

  { timezone: "America/Toronto", name_ar: "تورنتو", name_en: "Toronto" },
  { timezone: "America/Vancouver", name_ar: "فانكوفر", name_en: "Vancouver" },
  { timezone: "America/New_York", name_ar: "نيويورك", name_en: "New York" },
  { timezone: "America/Chicago", name_ar: "شيكاغو", name_en: "Chicago" },
  { timezone: "America/Los_Angeles", name_ar: "لوس أنجلوس", name_en: "Los Angeles" },

  { timezone: "Europe/London", name_ar: "لندن", name_en: "London" },
  { timezone: "Europe/Paris", name_ar: "باريس", name_en: "Paris" },
  { timezone: "Europe/Berlin", name_ar: "برلين", name_en: "Berlin" },
  { timezone: "Europe/Zurich", name_ar: "زيورخ", name_en: "Zurich" },
  { timezone: "Europe/Istanbul", name_ar: "إسطنبول", name_en: "Istanbul" },

  { timezone: "Asia/Tokyo", name_ar: "طوكيو", name_en: "Tokyo" },
  { timezone: "Asia/Shanghai", name_ar: "الصين", name_en: "China" },
  { timezone: "Asia/Hong_Kong", name_ar: "هونغ كونغ", name_en: "Hong Kong" },
  { timezone: "Asia/Seoul", name_ar: "سيول", name_en: "Seoul" },
  { timezone: "Asia/Singapore", name_ar: "سنغافورة", name_en: "Singapore" },
  { timezone: "Asia/Kuala_Lumpur", name_ar: "ماليزيا", name_en: "Malaysia" },
  { timezone: "Asia/Bangkok", name_ar: "تايلند", name_en: "Thailand" },
  { timezone: "Asia/Jakarta", name_ar: "إندونيسيا", name_en: "Indonesia" },
  { timezone: "Asia/Kolkata", name_ar: "الهند", name_en: "India" },

  { timezone: "Australia/Sydney", name_ar: "سيدني", name_en: "Sydney" },
  { timezone: "Pacific/Auckland", name_ar: "نيوزيلندا", name_en: "New Zealand" },

  { timezone: "UTC", name_ar: "التوقيت العالمي UTC", name_en: "UTC" },

];

/* =========================================================
   CURRENCY NAMES
========================================================= */

export const CURRENCY_NAMES: Record<

  string,

  {

    ar: string;

    en: string;

  }

> = {

  USD: { ar: "الدولار الأمريكي", en: "US Dollar" },

  EUR: { ar: "اليورو", en: "Euro" },

  GBP: { ar: "الجنيه الإسترليني", en: "British Pound" },

  JPY: { ar: "الين الياباني", en: "Japanese Yen" },

  CAD: { ar: "الدولار الكندي", en: "Canadian Dollar" },

  AUD: { ar: "الدولار الأسترالي", en: "Australian Dollar" },

  NZD: { ar: "الدولار النيوزيلندي", en: "New Zealand Dollar" },

  CHF: { ar: "الفرنك السويسري", en: "Swiss Franc" },

  CNY: { ar: "اليوان الصيني", en: "Chinese Yuan" },

  SGD: { ar: "الدولار السنغافوري", en: "Singapore Dollar" },

  HKD: { ar: "دولار هونغ كونغ", en: "Hong Kong Dollar" },

  SEK: { ar: "الكرونة السويدية", en: "Swedish Krona" },

  NOK: { ar: "الكرونة النرويجية", en: "Norwegian Krone" },

};

/* =========================================================
   CURRENCY NAME HELPER
========================================================= */

export function getCurrencyName(
  currency: string,
  language: CalendarLanguage
): string {

  return CURRENCY_NAMES[currency]?.[language]
    ?? currency;

}