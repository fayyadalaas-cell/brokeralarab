import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArticleSection,
  SubHeading,
  Paragraph,
  Note,
} from "@/app/components/editorial/ArticleComponents";

import CountryLayout from "../CountryLayout";
import BrokerRanking from "../components/BrokerRanking";
import AccountComparison from "../components/AccountComparison";
import CountryTopThree from "../components/CountryTopThree";
import CountryDataTable from "../components/CountryDataTable";
import CountryRelatedArticles from "../components/CountryRelatedArticles";

import { getCountryV2Data } from "../lib/getCountryData";

/* =========================================================
   KENYA — ARABIC COUNTRY PAGE V2
========================================================= */

export const KENYA_TITLE =
  "أفضل شركات التداول في كينيا 2027";

export const KENYA_DESCRIPTION =
  "قارن أفضل شركات الفوركس والتداول في كينيا لعام 2027، وتعرف على تراخيص CMA المحلية وحسابات الشلن الكيني والإيداع عبر M-Pesa والسبريد والعمولات ومنصات التداول.";

export const KENYA_UPDATED = "2026-12-28";

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const CONTENTS = [
  {
    id: "top-brokers",
    label: "أفضل شركات الفوركس في كينيا",
  },
  {
    id: "compare-accounts",
    label: "مقارنة حسابات التداول",
  },
  {
    id: "cma-regulation",
    label: "شركات التداول المرخصة في كينيا",
  },
  {
    id: "broker-license-types",
    label: "أنواع تراخيص شركات الفوركس الكينية",
  },
  {
    id: "arab-residents",
    label: "التداول للعرب والأجانب المقيمين في كينيا",
  },
  {
    id: "mpesa-funding",
    label: "الإيداع والسحب عبر M-Pesa",
  },
  {
    id: "kes-accounts",
    label: "حسابات التداول بالشلن الكيني",
  },
  {
    id: "minimum-deposit",
    label: "الحد الأدنى للإيداع وأنواع الحسابات",
  },
  {
    id: "trading-costs",
    label: "مقارنة السبريد والعمولات",
  },
  {
    id: "leverage-rules",
    label: "قواعد الرافعة المالية في كينيا",
  },
  {
    id: "trading-platforms",
    label: "أفضل منصات وتطبيقات التداول",
  },
  {
    id: "islamic-accounts",
    label: "حسابات التداول الإسلامية في كينيا",
  },
  {
    id: "trading-hours",
    label: "أوقات التداول بتوقيت كينيا",
  },
  {
    id: "kenya-shilling",
    label: "تداول الشلن الكيني والأسواق العالمية",
  },
  {
    id: "forex-tax",
    label: "ضرائب التداول في كينيا",
  },
  {
    id: "investor-protection",
    label: "حماية المستثمرين وتقديم الشكاوى",
  },
  {
    id: "broker-selection",
    label: "معايير تقييم شركات التداول",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "official-sources",
    label: "المصادر الرسمية",
  },
];

/* =========================================================
   CMA LICENCE REFERENCE DATA

   Editorial reference checked on 28 December 2026.
   Broker rankings remain dynamic through Supabase.
========================================================= */

const KENYAN_LICENSES = [
  {
    slug: "pepperstone",
    name: "Pepperstone",
    entity: "Pepperstone Markets Kenya Limited",
    license: "128",
    type: "Non-Dealing",
  },
  {
    slug: "exness",
    name: "Exness",
    entity: "Exness KE Limited",
    license: "162",
    type: "Non-Dealing",
  },
  {
    slug: "ic-markets",
    name: "IC Markets",
    entity: "IC Markets (KE) Limited",
    license: "199",
    type: "Non-Dealing",
  },
  {
    slug: "fp-markets",
    name: "FP Markets",
    entity: "FP Markets Limited",
    license: "193",
    type: "Non-Dealing",
  },
  {
    slug: "hfm",
    name: "HFM",
    entity: "HFM Investments Limited",
    license: "155",
    type: "Non-Dealing",
  },
  {
    slug: "capital-com",
    name: "Capital.com",
    entity: "CC Kenya Securities Limited",
    license: "244",
    type: "Dealing",
  },
  {
    slug: "xm",
    name: "XM",
    entity: "TPXMGLOBAL Kenya Limited",
    license: "233",
    type: "Non-Dealing",
  },
  {
    slug: "avatrade",
    name: "AvaTrade",
    entity: "Ava Trade Kenya Limited",
    license: "262",
    type: "Non-Dealing",
  },
  {
    slug: "admirals",
    name: "Admirals",
    entity: "Admirals KE Limited",
    license: "178",
    type: "Non-Dealing",
  },
  {
    slug: "scope-markets",
    name: "Scope Markets",
    entity: "SCFM Limited",
    license: "123",
    type: "Non-Dealing",
  },
  {
    slug: "fxpesa",
    name: "FXPesa",
    entity: "EGM Securities Limited",
    license: "107",
    type: "Non-Dealing",
  },
];

/* =========================================================
   HELPERS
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
      className="font-bold text-[#176ac8] hover:underline"
    >
      {children}
    </Link>
  );
}

type TableProps = Omit<
  Parameters<typeof CountryDataTable>[0],
  "language"
>;

function Table(props: TableProps) {
  return <CountryDataTable {...props} language="ar" />;
}

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const SOURCES = [
  {
    name: "هيئة أسواق المال الكينية (CMA Kenya)",
    url: "https://www.cma.or.ke/",
    description:
      "المصدر الرسمي لتراخيص شركات الفوركس والأنظمة الرقابية وقواعد حماية المستثمرين والشكاوى والأنشطة المالية المصرح بها في كينيا.",
  },
  {
    name: "هيئة الإيرادات الكينية (KRA)",
    url: "https://www.kra.go.ke/",
    description:
      "المصدر الرسمي للمعلومات المتعلقة بضريبة الدخل والإقامة الضريبية والالتزامات الضريبية والسجلات المالية في كينيا.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question: "ما أفضل شركات التداول في كينيا لعام 2027؟",
    answer:
      "تعتمد مقارنة شركات التداول في كينيا على التراخيص المحلية والكيان القانوني والسبريد والعمولات والمنصات والحسابات ووسائل الدفع مثل M-Pesa. يعرض بروكر العرب تقييمات ومقارنات مخصصة للسوق الكيني، مع ضرورة التحقق من شروط الكيان القانوني الذي يقدم الخدمة.",
  },
  {
    question: "هل تداول الفوركس قانوني في كينيا؟",
    answer:
      "تملك كينيا إطاراً تنظيمياً خاصاً بشركات تداول العملات الأجنبية عبر الإنترنت، وتشرف هيئة أسواق المال CMA على الأنشطة المرخصة وفق اللوائح الصادرة عام 2017 وتعديلاتها اللاحقة.",
  },
  {
    question: "ما شركات الفوركس المرخصة من CMA في كينيا؟",
    answer:
      "يتضمن السجل الرسمي كيانات محلية تابعة لعدة مجموعات، منها Pepperstone وExness وIC Markets وFP Markets وHFM وCapital.com. ويجب التحقق من رقم الترخيص والاسم القانوني وحالة الشركة مباشرة من السجل الرسمي.",
  },
  {
    question: "ما الفرق بين ترخيص Dealing وNon-Dealing في كينيا؟",
    answer:
      "يتيح ترخيص Dealing للشركة العمل بصفتها الطرف الأصيل وصانع السوق ضمن صلاحياتها، بينما يعمل الوسيط Non-Dealing كوسيط دون ممارسة نشاط صناعة السوق بموجب ذلك الترخيص. ويخضع النوعان للقواعد التنظيمية المحلية.",
  },
  {
    question: "هل شركة Exness مرخصة في كينيا؟",
    answer:
      "تظهر شركة Exness KE Limited في سجل هيئة أسواق المال الكينية برقم ترخيص 162 ضمن فئة الوسطاء Non-Dealing. ولا يعني ذلك خضوع جميع حسابات المجموعة الدولية للترخيص الكيني.",
  },
  {
    question: "هل Capital.com مرخصة في كينيا؟",
    answer:
      "نعم، تظهر شركة CC Kenya Securities Limited التي تعمل تحت العلامة التجارية Capital.com في سجل CMA برقم الترخيص 244 ضمن فئة Dealing Online Foreign Exchange Broker.",
  },
  {
    question: "ما شركات التداول التي تدعم M-Pesa في كينيا؟",
    answer:
      "تنشر بعض الشركات المرخصة محلياً معلومات عن دعم M-Pesa، ومنها Exness Kenya وCapital.com Kenya. وقد تختلف شروط الإيداع والسحب وحدود التحويل وفق الحساب والكيان القانوني ووسيلة الدفع.",
  },
  {
    question: "هل توجد حسابات تداول بالشلن الكيني KES؟",
    answer:
      "تدعم بعض الشركات عملة KES كعملة أساسية للحساب. وتدرج وثائق Exness الرسمية الشلن الكيني ضمن العملات المتاحة لعملاء كيانها الكيني. ولا يعني قبول الإيداع بالشلن أن الحساب مقوم بالشلن بالضرورة.",
  },
  {
    question: "هل يمكن تداول الدولار مقابل الشلن الكيني USD/KES؟",
    answer:
      "تمنع المادة 16(4) من لوائح تداول الفوركس الكينية لعام 2017 الوسطاء الخاضعين لها من توفير أزواج العملات التي يدخل فيها الشلن الكيني والخيارات الثنائية. ويختلف ذلك عن تحويل العملات المشروع والاحتفاظ برصيد مقوم بالشلن.",
  },
  {
    question: "ما الحد الأقصى للرافعة المالية في كينيا؟",
    answer:
      "تحدد المادة 19 من لوائح عام 2017 سقفاً يبلغ 400 ضعف مبلغ الإيداع، مع صلاحية الهيئة لتعديل النسبة عبر تعاميم تنظيمية. وقد تكون الرافعة الفعلية أقل حسب الشركة والأداة المالية والقواعد المطبقة.",
  },
  {
    question: "هل يمكن بدء التداول بمبلغ 1,000 شلن كيني؟",
    answer:
      "تختلف الحدود الدنيا المعلنة للإيداع حسب الحساب والشركة ووسيلة الدفع. ولا يمثل الحد الأدنى مبلغاً مناسباً بالضرورة للتداول، إذ يمكن أن تؤدي الرافعة المالية إلى خسائر مرتفعة بصرف النظر عن قيمة الإيداع.",
  },
  {
    question: "هل توجد حسابات تداول إسلامية في كينيا؟",
    answer:
      "تقدم بعض الشركات حسابات خالية من رسوم التبييت التقليدية وفق شروط معينة. ويجب التحقق من توفر الحساب لدى الكيان الكيني والرسوم البديلة والأدوات المشمولة ومدة الاحتفاظ بالصفقات.",
  },
  {
    question: "متى تفتح جلسة لندن بتوقيت كينيا؟",
    answer:
      "تبدأ جلسة لندن تقريباً عند الساعة 11 صباحاً بتوقيت كينيا خلال التوقيت الشتوي البريطاني، وعند الساعة 10 صباحاً خلال التوقيت الصيفي البريطاني.",
  },
  {
    question: "متى تفتح جلسة نيويورك بتوقيت كينيا؟",
    answer:
      "تبدأ جلسة نيويورك للفوركس تقريباً عند الساعة 4 عصراً بتوقيت كينيا خلال التوقيت الشتوي الأمريكي، وعند الساعة 3 عصراً خلال التوقيت الصيفي.",
  },
  {
    question: "هل أرباح الفوركس خاضعة للضريبة في كينيا؟",
    answer:
      "تعتمد المعاملة الضريبية على تصنيف الأرباح وطبيعة النشاط والإقامة الضريبية ومصدر الدخل والقواعد المطبقة. ولا يمكن تعميم معدل ضريبي واحد على جميع المتداولين.",
  },
  {
    question: "هل أموال المتداولين مضمونة لدى الشركات المرخصة من CMA؟",
    answer:
      "تخضع الشركات المرخصة لمتطلبات تنظيمية تتعلق بأموال العملاء والإفصاح عن المخاطر والسلوك المهني، لكن ذلك لا يضمن رأس المال أو يمنع خسائر التداول أو يثبت الأهلية للتعويض في جميع الحالات.",
  },
  {
    question: "كيف أقدم شكوى على شركة تداول في كينيا؟",
    answer:
      "يجب تحديد الكيان القانوني المسؤول عن الحساب وتوثيق النزاع وتقديم شكوى رسمية إلى الشركة. وإذا تعذر الحل وكانت المسألة ضمن اختصاص CMA، يمكن التصعيد من خلال قنوات الشكاوى الرسمية لدى الهيئة.",
  },
];

/* =========================================================
   KENYA — COUNTRY PAGE
========================================================= */

export default async function KenyaPage() {
  const data = await getCountryV2Data("kenya");

  if (!data) notFound();

  const { page, rankings, accounts } = data;

  const hasExness = rankings.some(
    ({ broker }) =>
      broker.slug === "exness" ||
      (broker.name ?? "").trim().toLowerCase() === "exness"
  );

  const hasCapitalCom = rankings.some(
    ({ broker }) =>
      broker.slug === "capital-com" ||
      (broker.name ?? "").trim().toLowerCase() === "capital.com"
  );

  /*
   * Display local licence details for the brokers
   * currently selected in the Supabase rankings.
   * Do not change the original country order.
   */

  const licenseRows = rankings.flatMap(({ broker }) => {
    const reference = KENYAN_LICENSES.find(
      (item) =>
        item.slug === broker.slug ||
        item.name.toLowerCase() ===
          (broker.name ?? "").trim().toLowerCase()
    );

    if (!reference) return [];

    return [
      [
        reference.name,
        reference.entity,
        reference.license,
        reference.type,
      ],
    ];
  });

  const contents = CONTENTS.filter(({ id }) => {
    if (id === "top-brokers") {
      return rankings.length > 0;
    }

    if (id === "compare-accounts") {
      return rankings.slice(0, 5).some(({ broker }) =>
        accounts.some(
          (account) =>
            Number(account.broker_id) === Number(broker.id)
        )
      );
    }

    return true;
  });

  const pageUrl =
    "https://brokeralarab.com/best-brokers/kenya";

  /* =======================================================
     STRUCTURED DATA
  ======================================================= */

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: KENYA_TITLE,
        description: KENYA_DESCRIPTION,
        inLanguage: "ar-KE",
        dateModified: KENYA_UPDATED,
        spatialCoverage: {
          "@type": "Country",
          name: "كينيا",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url:
            "https://brokeralarab.com/countries/kenya.webp",
        },
        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },
        publisher: {
          "@type": "Organization",
          name: "بروكر العرب",
          url: "https://brokeralarab.com",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: "https://brokeralarab.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "أفضل شركات التداول",
            item: "https://brokeralarab.com/best-brokers",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "كينيا",
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <CountryLayout
      structuredData={
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />
      }
      hero={{
        page,
        language: "ar",
        title: KENYA_TITLE,
        description:
          "قارن أفضل شركات الفوركس والتداول في كينيا من حيث التراخيص والحسابات والسبريد والعمولات والمنصات والحد الأدنى للإيداع. تعرف على تراخيص هيئة CMA، ووسائل الدفع عبر M-Pesa، وحسابات الشلن الكيني، والحسابات الإسلامية وشروط التداول للمقيمين.",
        mobileDescription:
          "قارن شركات التداول في كينيا وتراخيص CMA وحسابات KES وطرق الدفع عبر M-Pesa وتكاليف التداول.",
        heroImage: "/countries/kenya.webp",
        heroImageAlt:
          "أفضل شركات الفوركس والتداول في كينيا وتراخيص CMA وحسابات الشلن الكيني",
        author: "فريق تحرير بروكر العرب",
        updatedAt: KENYA_UPDATED,
      }}
      contents={contents}
      faqs={FAQS}
      sources={SOURCES}
      riskWarning="ينطوي تداول الفوركس وعقود الفروقات باستخدام الرافعة المالية على مخاطر مرتفعة وقد يؤدي إلى خسارة كامل الأموال المخصصة للتداول. لا يعني حصول الشركة على ترخيص CMA ضمان رأس المال أو الحماية من خسائر الأسواق. تختلف شروط الحسابات ووسائل الدفع والحماية التنظيمية حسب الكيان القانوني والأداة المالية. يقدم بروكر العرب معلومات تعليمية ومقارنات ولا يقدم توصيات استثمارية شخصية، وقد يحصل على مقابل من علاقات تجارية أو إحالات."
      overview={
        <>
          <Note title="معلومات مهمة للمقيمين في كينيا">
            ينطبق ترخيص هيئة CMA على الكيان القانوني
            الكيني المحدد في السجل الرسمي وليس
            بالضرورة جميع شركات المجموعة الدولية.
            قد تختلف الحسابات والرافعة والرسوم
            ووسائل الدفع لدى الكيان الكيني عن
            الشروط العامة المعروضة للمجموعة.
            وقد يحصل بروكر العرب على مقابل من
            علاقات تجارية أو إحالات.
          </Note>

          <BrokerRanking
            language="ar"
            rankings={rankings}
            countryName={page.country_name_ar}
            sponsor={null}
          />

          <AccountComparison
            language="ar"
            rankings={rankings}
            accounts={accounts}
            countryName={page.country_name_ar}
            sponsor={null}
          />
        </>
      }
      beforeFaq={
        <CountryTopThree
          language="ar"
          rankings={rankings}
          countryName={page.country_name_ar}
          sponsor={null}
        />
      }
      footer={
        <CountryRelatedArticles
          countryCode={page.country_code}
          countryName={page.country_name_ar}
          language="ar"
          fallbackSlugs={[
            "how-to-verify-forex-broker-license",
            "how-to-file-forex-broker-complaint",
            "standard-vs-raw-spread",
            "high-leverage-trading-risks",
            "london-forex-session",
          ]}
        />
      }
    >

      {/* =====================================================
          CMA REGULATION
      ===================================================== */}

      <ArticleSection
        id="cma-regulation"
        eyebrow="التنظيم المحلي لشركات الفوركس"
        title="أفضل شركات التداول المرخصة في كينيا من هيئة CMA"
      >
        <Paragraph>
          تتميز كينيا بوجود إطار تنظيمي محلي
          مخصص لشركات تداول العملات الأجنبية
          عبر الإنترنت، وهو ما يجعل السوق
          الكيني مختلفاً عن عدة أسواق
          إفريقية تعتمد فيها الشركات على
          تراخيصها الدولية بصورة أساسية.
        </Paragraph>

        <Paragraph>
          لذلك لا تقتصر مقارنة شركات الفوركس
          في كينيا على السبريد والعمولات
          والمنصات، بل تشمل أيضاً التحقق من
          الكيان المحلي الذي يقدم الخدمة
          والصلاحيات التنظيمية الممنوحة له.
        </Paragraph>

        <SubHeading>
          هل تداول الفوركس قانوني في كينيا؟
        </SubHeading>

        <Paragraph>
          تنظم كينيا أنشطة شركات الفوركس
          عبر الإنترنت بموجب لوائح أسواق
          المال الخاصة بالتداول الإلكتروني
          للعملات الأجنبية والصادرة عام
          2017، إلى جانب التعديلات والقواعد
          التنظيمية اللاحقة.
        </Paragraph>

        <Paragraph>
          وتخضع الشركات المرخصة لمتطلبات
          تتعلق بطبيعة نشاطها والإفصاح
          المالي والسلوك المهني والتعامل
          مع أموال العملاء.
        </Paragraph>

        <SubHeading>
          ما هي هيئة أسواق المال الكينية CMA؟
        </SubHeading>

        <Paragraph>
          هيئة Capital Markets Authority
          هي الجهة المسؤولة عن تنظيم
          الأنشطة الداخلة ضمن اختصاصها
          في أسواق المال الكينية، بما
          في ذلك ترخيص الوسطاء والإشراف
          الرقابي وحماية مصالح المستثمرين.
        </Paragraph>

        {licenseRows.length > 0 && (
          <>
            <Table
              title="التراخيص الكينية للشركات المدرجة في المقارنة"
              headers={[
                "الشركة",
                "الكيان القانوني الكيني",
                "رقم الترخيص",
                "نوع الترخيص",
              ]}
              rows={licenseRows}
            />

            <Note title="التحقق من التراخيص المحلية">
              تم التحقق من بيانات التراخيص
              المرجعية عبر سجل CMA بتاريخ
              28 ديسمبر 2026. وقد تتغير
              حالة الترخيص، لذلك يجب مراجعة
              السجل الرسمي والتأكد من مطابقة
              الكيان القانوني في اتفاقية العميل.
            </Note>
          </>
        )}

        <SubHeading>
          كيف تتحقق من ترخيص شركة تداول في كينيا؟
        </SubHeading>

        <Paragraph>
          يتيح السجل الرسمي لهيئة CMA
          الاطلاع على الشركات المرخصة
          وأرقام التراخيص وبعض المعلومات
          الأساسية المرتبطة بالكيانات القانونية.
        </Paragraph>

        <Paragraph>
          من المهم مقارنة اسم الكيان
          الوارد في اتفاقية العميل مع
          الاسم المسجل لدى الجهة الرقابية،
          وعدم الاعتماد على اسم العلامة
          التجارية أو صورة شهادة الترخيص
          وحدهما.
        </Paragraph>

        <SubHeading>
          الفرق بين الترخيص الكيني والتراخيص الدولية
        </SubHeading>

        <Paragraph>
          قد تمتلك مجموعة التداول تراخيص
          في بريطانيا وأستراليا وقبرص
          ومناطق مالية أخرى، إلا أن
          نطاق هذه التراخيص لا يتطابق
          بالضرورة مع نطاق الترخيص المحلي
          في كينيا.
        </Paragraph>

        <Paragraph>
          إذا تم تسجيل العميل لدى كيان
          أجنبي تابع للمجموعة، فلا ينبغي
          افتراض استفادته تلقائياً من
          الحماية التنظيمية المرتبطة
          بالكيان الكيني.
        </Paragraph>

        <Paragraph>
          يمكنك معرفة المزيد من خلال
          دليل{" "}
          <InternalLink href="/articles/how-to-verify-forex-broker-license">
            كيفية التحقق من ترخيص شركة تداول
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          BROKER LICENCE TYPES
      ===================================================== */}

      <ArticleSection
        id="broker-license-types"
        eyebrow="فئات تراخيص الفوركس في كينيا"
        title="ما الفرق بين شركات Dealing وشركات Non-Dealing في كينيا؟"
      >
        <Paragraph>
          يضم النظام الرقابي الكيني أكثر
          من فئة للوسطاء العاملين في
          سوق الفوركس، ويختلف نطاق النشاط
          وفق طبيعة الترخيص الممنوح للشركة.
        </Paragraph>

        <Table
          title="أنواع تراخيص الفوركس لدى CMA"
          headers={[
            "نوع الترخيص",
            "طبيعة النشاط",
          ]}
          rows={[
            [
              "Non-Dealing",
              "الوساطة في الوصول إلى سوق العملات دون ممارسة نشاط صناعة السوق بموجب هذا الترخيص",
            ],
            [
              "Dealing",
              "العمل بصفة الطرف الأصيل وصانع السوق ضمن الصلاحيات التنظيمية",
            ],
            [
              "Money Manager",
              "إدارة المحافظ الاستثمارية المرتبطة بالفوركس ضمن نطاق التفويض والترخيص",
            ],
          ]}
        />

        <SubHeading>
          ترخيص Non-Dealing
        </SubHeading>

        <Paragraph>
          تعمل الشركة بموجب هذا النوع
          من التراخيص كوسيط بين العميل
          وسوق العملات ضمن نطاق نشاطها
          المصرح به.
        </Paragraph>

        <Paragraph>
          ويمكن أن تحصل على مقابل من
          العمولات أو هوامش التسعير وفق
          طريقة تقديم الخدمة وشروط الحساب.
        </Paragraph>

        <SubHeading>
          ترخيص Dealing
        </SubHeading>

        <Paragraph>
          يسمح هذا النوع من التراخيص
          للشركة بالعمل بصفتها الطرف
          الأصيل وصانع السوق ضمن القواعد
          التنظيمية التي تنطبق عليها.
        </Paragraph>

        <Paragraph>
          ويعد هذا النشاط إحدى الفئات
          المعترف بها في النظام الرقابي
          الكيني، ولا يعني تصنيف الشركة
          ضمن هذه الفئة انخفاض جودة
          الخدمة أو ارتفاعها تلقائياً.
        </Paragraph>

        {hasCapitalCom && (
          <>
            <SubHeading>
              ترخيص Capital.com في كينيا
            </SubHeading>

            <Paragraph>
              تمتلك شركة CC Kenya Securities
              Limited التي تعمل تحت العلامة
              التجارية Capital.com ترخيص
              هيئة أسواق المال الكينية
              برقم 244 ضمن فئة Dealing
              Online Foreign Exchange Broker.
            </Paragraph>

            <Paragraph>
              ينطبق هذا الترخيص على الكيان
              الكيني المحدد، ولا يعني تطابق
              شروط حساباته مع حسابات الشركة
              في بريطانيا أو أستراليا أو
              الكيانات الدولية الأخرى.
            </Paragraph>

            <Paragraph>
              يمكن الاطلاع على المعلومات
              العامة للمجموعة من خلال{" "}
              <InternalLink href="/brokers/capital-com">
                تقييم شركة Capital.com
              </InternalLink>
              .
            </Paragraph>
          </>
        )}

        <SubHeading>
          هل ترخيص Non-Dealing يعني بالضرورة حساب ECN؟
        </SubHeading>

        <Paragraph>
          يحدد الترخيص التنظيمي طبيعة
          الأنشطة التي يسمح للوسيط
          بممارستها، بينما تصف تسميات
          ECN وSTP وRaw Spread خصائص
          تجارية أو تشغيلية للحساب.
        </Paragraph>

        <Paragraph>
          لا ينبغي اعتبار هذه التسميات
          متطابقة، وإنما يجب مراجعة
          سياسة تنفيذ الأوامر وطريقة
          التسعير والعمولات وشروط الحساب.
        </Paragraph>

        <Note title="نوع الترخيص ليس درجة تقييم">
          لا يمثل تصنيف الشركة Dealing
          أو Non-Dealing حكماً مستقلاً
          على جودة التنفيذ أو الأمان
          أو تكاليف التداول. وتبقى
          الخصائص الفعلية للخدمة والالتزام
          التنظيمي من عناصر التقييم.
        </Note>
      </ArticleSection>

      {/* =====================================================
          ARAB AND FOREIGN RESIDENTS
      ===================================================== */}

      <ArticleSection
        id="arab-residents"
        eyebrow="المقيمون العرب في كينيا"
        title="التداول للعرب والأجانب المقيمين في كينيا"
      >
        <Paragraph>
          يعيش في كينيا مقيمون عرب وأجانب
          لأغراض التجارة والعمل والاستثمار
          والإقامة العائلية، خصوصاً في
          مدن مثل نيروبي ومومباسا.
        </Paragraph>

        <Paragraph>
          وقد يحتفظ المقيم بحسابات مصرفية
          في بلده الأصلي إلى جانب حساباته
          المحلية بالشلن الكيني أو الدولار.
        </Paragraph>

        <Paragraph>
          من هنا تظهر أهمية معرفة القواعد
          المتعلقة بمكان الإقامة والكيان
          المسؤول عن تقديم الخدمات المالية.
        </Paragraph>

        <SubHeading>
          هل تؤثر الجنسية على فتح الحساب؟
        </SubHeading>

        <Paragraph>
          تختلف الجنسية عن الإقامة الفعلية
          والإقامة الضريبية، وقد يكون لكل
          منها أثر مختلف على متطلبات
          التحقق وأهلية الحصول على
          الخدمات المالية.
        </Paragraph>

        <Table
          title="أهم الاعتبارات للمقيمين الأجانب في كينيا"
          headers={[
            "العامل",
            "أهميته",
          ]}
          rows={[
            [
              "مكان الإقامة الفعلي",
              "تحديد الأهلية والقواعد التنظيمية المرتبطة بالعميل",
            ],
            [
              "جواز السفر",
              "التحقق من الجنسية والهوية",
            ],
            [
              "إثبات العنوان",
              "توثيق محل الإقامة الحالي",
            ],
            [
              "تصنيف الإقامة الضريبية",
              "تحديد الالتزامات الضريبية المحتملة",
            ],
            [
              "مصدر الأموال",
              "استيفاء متطلبات التحقق والامتثال",
            ],
            [
              "عملة الدخل",
              "تحديد التعرض لتكاليف تحويل العملات",
            ],
          ]}
        />

        <SubHeading>
          الحسابات المفتوحة سابقاً في الدول العربية
        </SubHeading>

        <Paragraph>
          قد يمتلك المقيم حساباً افتتحه
          قبل انتقاله إلى كينيا لدى إحدى
          شركات التداول في دولة عربية
          أو منطقة مالية أخرى.
        </Paragraph>

        <Paragraph>
          الانتقال إلى بلد جديد قد يؤثر
          على الكيان الذي يمكنه الاستمرار
          في تقديم الخدمة وشروط الحساب
          والمنتجات المتاحة.
        </Paragraph>

        <Note title="تحديث بيانات الإقامة">
          يجب تقديم بيانات إقامة صحيحة
          للمؤسسة المالية، والتحقق من
          أثر الانتقال إلى كينيا على
          شروط الحساب وصلاحيات تقديم الخدمة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          MPESA FUNDING
      ===================================================== */}

      <ArticleSection
        id="mpesa-funding"
        eyebrow="المدفوعات المحلية في كينيا"
        title="شركات التداول التي تدعم M-Pesa في كينيا"
      >
        <Paragraph>
          تعد خدمات الأموال عبر الهاتف
          المحمول من أبرز خصائص النظام
          المالي الكيني، حيث تستخدم
          المدفوعات الرقمية في مجموعة
          واسعة من المعاملات اليومية
          والخدمات المالية.
        </Paragraph>

        <Paragraph>
          ولهذا تحظى M-Pesa بأهمية
          خاصة عند مقارنة شروط الإيداع
          والسحب المحلية لدى شركات الفوركس
          التي تمتلك الصلاحيات المناسبة.
        </Paragraph>

        <SubHeading>
          ما هي خدمة M-Pesa؟
        </SubHeading>

        <Paragraph>
          تتيح M-Pesa إجراء معاملات
          مالية باستخدام الهاتف المحمول،
          وتشمل خدماتها تحويل الأموال
          والمدفوعات وغيرها من الوظائف
          وفق الشروط المحلية.
        </Paragraph>

        <Paragraph>
          وقد تتوفر هذه الخدمة لدى بعض
          شركات التداول المرخصة في
          كينيا، وفق نوع الحساب ومتطلبات
          التحقق وشروط المعاملات.
        </Paragraph>

        {hasExness && (
          <>
            <SubHeading>
              الإيداع والسحب عبر M-Pesa لدى Exness Kenya
            </SubHeading>

            <Paragraph>
              تشير المعلومات الرسمية لشركة
              Exness في كينيا إلى دعم
              M-Pesa للإيداع والسحب وفق
              الشروط المطبقة على الحسابات
              المؤهلة لدى الكيان المحلي.
            </Paragraph>

            <Paragraph>
              وقد تختلف حدود المعاملات
              وأسعار تحويل العملات ومتطلبات
              معالجة السحب حسب الحساب
              ووسيلة الدفع.
            </Paragraph>
          </>
        )}

        {hasCapitalCom && (
          <>
            <SubHeading>
              خدمة M-Pesa لدى Capital.com Kenya
            </SubHeading>

            <Paragraph>
              تدرج وثائق الدفع لدى Capital.com
              خدمة M-Pesa ضمن الوسائل
              المتوفرة للعملاء المؤهلين
              والذين تم التحقق منهم تحت
              كيان CC Kenya Securities Limited.
            </Paragraph>

            <Paragraph>
              وتشير وثائق الدفع إلى عملتي
              KES وUSD ضمن هذه الخدمة،
              مع ضرورة التمييز بين العملات
              المدعومة للدفع وعملة الحساب
              الأساسية.
            </Paragraph>
          </>
        )}

        <Table
          title="مقارنة وسائل الدفع المحلية في كينيا"
          headers={[
            "الوسيلة",
            "الخصائص",
            "اعتبارات الاستخدام",
          ]}
          rows={[
            [
              "M-Pesa",
              "التحويلات والمدفوعات عبر الهاتف",
              "التحقق من المستفيد وحدود المعاملات",
            ],
            [
              "Airtel Money",
              "خدمة مالية عبر الهاتف المحمول",
              "مدى دعمها لدى مقدم الخدمة",
            ],
            [
              "التحويل البنكي المحلي",
              "التحويل عبر المؤسسات المصرفية الكينية",
              "الرسوم ومدة المعالجة",
            ],
            [
              "التحويل البنكي الدولي",
              "التحويلات إلى المؤسسات الأجنبية",
              "رسوم الحوالة وتحويل العملة",
            ],
            [
              "Visa / Mastercard",
              "المدفوعات باستخدام البطاقات",
              "شروط البنك ورسوم العملات",
            ],
          ]}
        />

        <SubHeading>
          البنوك المحلية في كينيا
        </SubHeading>

        <Paragraph>
          من البنوك المعروفة في السوق
          الكيني Equity Bank وKCB Bank
          وCo-operative Bank، والتي
          تقدم خدمات مصرفية تختلف وفق
          نوع الحساب والمنتج المالي.
        </Paragraph>

        <Paragraph>
          يمكن أن تتضمن الحسابات المصرفية
          المحلية والدولارية شروطاً مختلفة
          بشأن التحويلات الدولية وأسعار
          صرف العملات والرسوم.
        </Paragraph>

        <SubHeading>
          لماذا تختلف سرعة السحب عن سرعة M-Pesa؟
        </SubHeading>

        <Paragraph>
          لا تمثل سرعة تنفيذ التحويل
          عبر الهاتف بالضرورة المدة
          الكاملة لمعالجة طلب السحب
          لدى شركة التداول.
        </Paragraph>

        <Paragraph>
          فقد تراجع الشركة هوية العميل
          وملكية حساب الدفع وتفاصيل
          المعاملة قبل إرسال الأموال
          عبر نظام المدفوعات.
        </Paragraph>

        <Note title="حماية حسابات الدفع">
          ينبغي التحقق من اسم مستفيد
          المعاملة وعدم مشاركة الرقم
          السري لمحفظة M-Pesa أو رموز
          التحقق مع أي ممثل لشركة
          تداول. كما أن وجود وسيلة
          دفع محلية لا يكفي لإثبات
          الترخيص التنظيمي.
        </Note>
      </ArticleSection>

      {/* =====================================================
          KES ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="kes-accounts"
        eyebrow="الشلن الكيني KES"
        title="شركات الفوركس التي توفر حسابات بالشلن الكيني"
      >
        <Paragraph>
          تعد عملة الحساب من الخصائص
          التي تستحق الاهتمام عند مقارنة
          الحسابات المالية في كينيا،
          خصوصاً لمن يتقاضى دخله أو
          يدير مصروفاته بالشلن الكيني.
        </Paragraph>

        <Paragraph>
          يتيح الحساب المقوم بالشلن عرض
          الرصيد والقيم المالية المعنية
          بعملة محلية، بينما تظهر قيم
          الحساب الدولاري بالدولار الأمريكي.
        </Paragraph>

        <Table
          title="مقارنة حسابات الشلن الكيني والدولار"
          headers={[
            "نوع الحساب أو المعاملة",
            "التفاصيل",
          ]}
          rows={[
            [
              "حساب KES",
              "تسجيل القيم المالية بالشلن الكيني",
            ],
            [
              "حساب USD",
              "الاحتفاظ بالرصيد بالدولار الأمريكي",
            ],
            [
              "الإيداع بالشلن",
              "معاملة دفع محلية قد تتضمن تحويل العملة",
            ],
            [
              "عرض الرصيد بالشلن",
              "احتساب قيمة تقديرية دون تغيير عملة الحساب",
            ],
          ]}
        />

        {hasExness && (
          <>
            <SubHeading>
              حسابات الشلن الكيني لدى Exness
            </SubHeading>

            <Paragraph>
              توضح وثائق العملات الأساسية
              للحسابات لدى Exness أن عملة
              KES مدرجة ضمن العملات المتاحة
              للعملاء المسجلين تحت الكيان
              القانوني الكيني.
            </Paragraph>

            <Paragraph>
              كما تميز الوثائق بين عملات
              الحسابات لدى الكيان الكيني
              وقائمة العملات الأوسع لدى
              المجموعة الدولية.
            </Paragraph>

            <Paragraph>
              يمكن الاطلاع على الخصائص
              العامة للحسابات من خلال{" "}
              <InternalLink href="/brokers/exness">
                تقييم شركة Exness
              </InternalLink>
              ، مع مراجعة الشروط الخاصة
              بالكيان الكيني بصورة مستقلة.
            </Paragraph>
          </>
        )}

        <SubHeading>
          تأثير سعر USD/KES على قيمة الحساب
        </SubHeading>

        <Paragraph>
          عند الاحتفاظ برصيد مالي بالدولار،
          فإن قيمته عند احتسابها بالشلن
          تتأثر بصعود الدولار أو انخفاضه
          أمام العملة المحلية.
        </Paragraph>

        <Table
          title="مثال توضيحي لقيمة رصيد دولاري بالشلن الكيني"
          headers={[
            "الرصيد",
            "سعر الصرف الافتراضي",
            "القيمة بالشلن",
          ]}
          rows={[
            ["$100", "125 KES", "12,500 KES"],
            ["$100", "130 KES", "13,000 KES"],
            ["$100", "135 KES", "13,500 KES"],
            ["$100", "140 KES", "14,000 KES"],
          ]}
        />

        <Paragraph>
          قد تتغير القيمة المحلية للأموال
          دون حدوث أي تغير في الرصيد
          الدولاري نفسه.
        </Paragraph>

        <Note title="أسعار صرف افتراضية">
          أسعار الصرف في المثال لأغراض
          توضيحية وليست أسعاراً حالية،
          ولا تشمل رسوم البنوك أو مزودي
          الدفع أو هوامش تحويل العملات.
        </Note>

        <SubHeading>
          تكاليف تحويل العملات إلى الشلن
        </SubHeading>

        <Paragraph>
          قد تنشأ تكاليف إضافية عند
          تحويل الأموال بين الشلن
          الكيني والدولار أو العملات
          الأجنبية الأخرى.
        </Paragraph>

        <Paragraph>
          وتشمل هذه التكاليف فرق السعر
          المطبق على التحويل والرسوم
          المصرفية المحتملة ورسوم
          المعاملات عبر الحدود.
        </Paragraph>

        <SubHeading>
          هل حساب KES يعني توفر تداول USD/KES؟
        </SubHeading>

        <Paragraph>
          لا يعني استخدام الشلن عملة
          أساسية للحساب توفر أزواج
          العملات التي يدخل فيها KES
          للتداول، حيث تخضع الأدوات
          المتاحة للقواعد التنظيمية
          وشروط المنتج المالي.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          MINIMUM DEPOSIT AND ACCOUNT TYPES
      ===================================================== */}

      <ArticleSection
        id="minimum-deposit"
        eyebrow="حسابات التداول ومتطلبات التمويل"
        title="الحد الأدنى للإيداع وأنواع حسابات الفوركس في كينيا"
      >
        <Paragraph>
          تعلن شركات الفوركس متطلبات
          مختلفة للحد الأدنى للإيداع،
          وغالباً ما تعبر عنها بالدولار
          الأمريكي.
        </Paragraph>

        <Paragraph>
          وقد تعتمد قيمة الإيداع المطلوبة
          بالشلن الكيني على سعر الصرف
          ووسيلة الدفع وشروط الحساب
          والكيان القانوني.
        </Paragraph>

        <Table
          title="أمثلة توضيحية للحد الأدنى للإيداع بالشلن الكيني"
          headers={[
            "المبلغ بالدولار",
            "القيمة الافتراضية بالشلن",
          ]}
          rows={[
            ["$5", "650 KES"],
            ["$10", "1,300 KES"],
            ["$25", "3,250 KES"],
            ["$50", "6,500 KES"],
            ["$100", "13,000 KES"],
            ["$200", "26,000 KES"],
            ["$500", "65,000 KES"],
          ]}
        />

        <Note title="أمثلة تحويل وليست مبالغ موصى بها">
          تستند القيم إلى سعر تحويل
          افتراضي يبلغ 130 شلناً لكل
          دولار. ولا تمثل متطلبات مؤكدة
          لشركة معينة أو مبالغ مناسبة
          بالضرورة للتداول.
        </Note>

        <SubHeading>
          أنواع حسابات الفوركس
        </SubHeading>

        <Table
          title="مقارنة أنواع الحسابات الدولية"
          headers={[
            "الحساب",
            "أهم الخصائص",
          ]}
          rows={[
            [
              "Standard",
              "نموذج تسعير يعتمد غالباً على السبريد",
            ],
            [
              "Raw Spread",
              "سبريد معلن أقل مع عمولات منفصلة عادة",
            ],
            [
              "Cent / Micro",
              "خصائص مختلفة لوحدات الحساب أو العقود",
            ],
            [
              "Swap-Free",
              "شروط بديلة لرسوم الاحتفاظ بالصفقات",
            ],
            [
              "Demo",
              "بيئة محاكاة للتداول باستخدام رصيد افتراضي",
            ],
          ]}
        />

        <SubHeading>
          ما الفرق بين الحد الأدنى للإيداع والهامش؟
        </SubHeading>

        <Paragraph>
          يمثل الحد الأدنى للإيداع
          متطلباً لتمويل الحساب، بينما
          يرتبط الهامش بحجم المركز
          المالي والرافعة المطبقة عليه.
        </Paragraph>

        <Paragraph>
          وقد يكون الهامش المطلوب لفتح
          بعض المراكز منخفضاً رغم ارتفاع
          القيمة الاسمية للتعرض المالي.
        </Paragraph>

        <Paragraph>
          لذلك لا يعبر انخفاض مبلغ
          الإيداع عن درجة مخاطر الحساب
          أو مقدار الخسائر المحتملة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TRADING COSTS
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="مقارنة السبريد والعمولات"
        title="أفضل حسابات الفوركس منخفضة السبريد في كينيا"
      >
        <Paragraph>
          عند مقارنة شركات التداول يجب
          التمييز بين أقل سبريد معلن
          والتكلفة الإجمالية للمعاملة.
        </Paragraph>

        <Paragraph>
          فقد يتوفر حساب بسبريد منخفض،
          لكنه يتضمن عمولة مستقلة أو
          تكاليف أخرى تؤثر على نتيجة
          المقارنة.
        </Paragraph>

        <Table
          title="مثال افتراضي لمقارنة تكلفة تداول EUR/USD"
          headers={[
            "نموذج الحساب",
            "تكلفة السبريد",
            "العمولة",
            "الإجمالي",
          ]}
          rows={[
            ["Standard", "$10", "$0", "$10"],
            ["Raw Spread", "$2", "$7", "$9"],
            ["Raw Spread", "$5", "$7", "$12"],
          ]}
        />

        <Paragraph>
          يفترض المثال عقداً قياسياً
          على EUR/USD بقيمة نقطة تبلغ
          10 دولارات، مع احتساب عمولة
          افتراضية لإجمالي فتح الصفقة
          وإغلاقها.
        </Paragraph>

        <Paragraph>
          ويوضح أن السبريد الأقل لا
          يعني دائماً تكلفة تداول
          إجمالية أقل.
        </Paragraph>

        <SubHeading>
          تكلفة التداول بالشلن الكيني
        </SubHeading>

        <Table
          title="أمثلة على القيمة المحلية لتكاليف التداول"
          headers={[
            "التكلفة بالدولار",
            "القيمة الافتراضية بالشلن",
          ]}
          rows={[
            ["$3", "390 KES"],
            ["$6", "780 KES"],
            ["$7", "910 KES"],
            ["$10", "1,300 KES"],
            ["$15", "1,950 KES"],
          ]}
        />

        <SubHeading>
          هل حسابات ECN أفضل دائماً؟
        </SubHeading>

        <Paragraph>
          تعتمد الإجابة على طريقة تسعير
          الحساب ومواصفات التنفيذ وحجم
          المعاملات والعمولات والرسوم
          الأخرى.
        </Paragraph>

        <Paragraph>
          لا توجد مواصفات موحدة تلزم
          جميع الشركات باستخدام تسمية
          ECN أو Raw Spread بالطريقة
          نفسها.
        </Paragraph>

        <SubHeading>
          تأثير رسوم التبييت والانزلاق السعري
        </SubHeading>

        <Paragraph>
          قد تختلف تكلفة الاحتفاظ
          بالمراكز المالية لعدة أيام
          عن تكلفة المعاملات قصيرة
          المدة، بسبب رسوم التمويل
          وتغير أسعار السوق.
        </Paragraph>

        <Paragraph>
          كما يمكن أن يؤدي الانزلاق
          السعري أثناء التقلبات إلى
          اختلاف سعر التنفيذ عن السعر
          المطلوب.
        </Paragraph>

        <Paragraph>
          لمعرفة المزيد حول نماذج التسعير
          يمكنك مراجعة مقال{" "}
          <InternalLink href="/articles/standard-vs-raw-spread">
            الفرق بين حساب Standard وحساب Raw Spread
          </InternalLink>
          .
        </Paragraph>

        <Note title="الأرقام لأغراض المقارنة">
          التكاليف والأسعار الافتراضية
          في الأمثلة ليست عروضاً من
          شركات محددة، ولا تشمل رسوم
          التبييت وتحويل العملات والانزلاق
          السعري. واستندت تحويلات الشلن
          إلى سعر افتراضي يبلغ 130 KES
          لكل دولار.
        </Note>
      </ArticleSection>

      {/* =====================================================
          KENYA LEVERAGE RULES
      ===================================================== */}

      <ArticleSection
        id="leverage-rules"
        eyebrow="الرافعة المالية وفق قواعد CMA"
        title="ما الحد الأقصى للرافعة المالية في كينيا؟"
      >
        <Paragraph>
          تخضع الرافعة المالية المقدمة
          من شركات الفوركس المرخصة
          محلياً للقواعد التنظيمية
          الكينية وشروط الأدوات المالية.
        </Paragraph>

        <Paragraph>
          حددت المادة 19 من لوائح
          التداول عبر الإنترنت لعام
          2017 سقفاً للرافعة يبلغ
          400 ضعف مبلغ إيداع العميل،
          مع منح الهيئة صلاحية تعديل
          النسبة من خلال التعاميم.
        </Paragraph>

        <Paragraph>
          لا يعني هذا السقف أن جميع
          الشركات توفر رافعة 1:400
          لجميع الحسابات أو الأدوات.
        </Paragraph>

        <Table
          title="تأثير الرافعة المالية على هامش مركز افتراضي بقيمة 100,000 شلن"
          headers={[
            "الرافعة المالية",
            "الهامش الافتراضي",
          ]}
          rows={[
            ["1:10", "10,000 KES"],
            ["1:20", "5,000 KES"],
            ["1:50", "2,000 KES"],
            ["1:100", "1,000 KES"],
            ["1:400", "250 KES"],
          ]}
        />

        <Paragraph>
          تظل القيمة الاسمية للمركز
          المالي ثابتة في هذه الأمثلة،
          بينما يتغير مقدار الهامش
          المطلوب وفق الرافعة المستخدمة.
        </Paragraph>

        <SubHeading>
          لماذا تختلف رافعة الشركة في كينيا عن الدول الأخرى؟
        </SubHeading>

        <Paragraph>
          قد تعرض المجموعة الدولية
          رافعة مالية مرتفعة عبر أحد
          كياناتها الأجنبية، بينما
          تخضع الحسابات المقدمة من
          الكيان الكيني للقواعد المحلية
          وشروطها المختلفة.
        </Paragraph>

        <Paragraph>
          لذلك يجب عدم تعميم الرافعة
          المعلنة للمجموعة على جميع
          الكيانات التابعة لها.
        </Paragraph>

        <Note title="السقف التنظيمي ليس توصية">
          لا تمثل نسب الرافعة المسموح
          بها قانونياً نسباً مقترحة
          للاستخدام. فالرافعة قد تضخم
          التعرض المالي والخسائر
          بصورة كبيرة.
        </Note>

        <Paragraph>
          يوضح مقال{" "}
          <InternalLink href="/articles/high-leverage-trading-risks">
            مخاطر التداول بالرافعة المالية المرتفعة
          </InternalLink>{" "}
          العلاقة بين الهامش وحجم الصفقة
          والتغيرات السعرية والخسائر.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TRADING PLATFORMS
      ===================================================== */}

      <ArticleSection
        id="trading-platforms"
        eyebrow="منصات التداول وتطبيقات الهواتف"
        title="أفضل منصات وتطبيقات الفوركس في كينيا"
      >
        <Paragraph>
          ينعكس انتشار الخدمات المالية
          الرقمية في كينيا على أهمية
          التطبيقات المحمولة وسهولة
          الوصول إلى معلومات الحسابات
          والأسواق عبر الهاتف.
        </Paragraph>

        <Paragraph>
          تختلف منصات التداول من حيث
          الخصائص التحليلية وإدارة
          الأوامر وعرض الأسعار والمعلومات
          المالية.
        </Paragraph>

        <Table
          title="مقارنة منصات الفوركس"
          headers={[
            "المنصة",
            "أهم الخصائص",
          ]}
          rows={[
            [
              "MetaTrader 4",
              "منصة معروفة لإدارة الصفقات وتحليل سوق الفوركس",
            ],
            [
              "MetaTrader 5",
              "أدوات تحليل متقدمة ودعم منتجات مالية متعددة",
            ],
            [
              "cTrader",
              "واجهة تداول تتضمن خصائص مرتبطة بالتنفيذ والأسعار",
            ],
            [
              "TradingView",
              "أدوات تحليل ورسوم بيانية وتكامل مع بعض الوسطاء",
            ],
            [
              "تطبيق الوسيط",
              "خصائص مالية وإدارية مرتبطة بخدمات الشركة",
            ],
          ]}
        />

        <SubHeading>
          خصائص تطبيقات التداول التي تستحق المقارنة
        </SubHeading>

        <Paragraph>
          تشمل الخصائص المهمة وضوح
          الرصيد والهامش والعمولات
          وإمكانية الاطلاع على سجلات
          الحساب إلى جانب سرعة التطبيق
          واستقراره وأمان تسجيل الدخول.
        </Paragraph>

        <Paragraph>
          وقد يكون التكامل مع وسائل
          الدفع المحلية ميزة إضافية،
          لكنه لا يمثل دليلاً مستقلاً
          على جودة تنفيذ الصفقات.
        </Paragraph>

        <SubHeading>
          الاتصال بالإنترنت أثناء متابعة الأسواق
        </SubHeading>

        <Paragraph>
          يمكن أن يؤثر ضعف الاتصال
          أو تعطل التطبيق أو انقطاع
          الشبكة على متابعة الأسعار
          وإدارة المراكز المالية.
        </Paragraph>

        <Paragraph>
          كما لا تضمن أوامر وقف الخسارة
          التنفيذ عند السعر المطلوب
          خلال الفجوات والتقلبات الشديدة.
        </Paragraph>

        <Note title="توفر المنصة لا يثبت الترخيص">
          وجود MetaTrader أو cTrader
          أو TradingView لدى الوسيط
          لا يثبت أن الشركة تمتلك
          الصلاحيات التنظيمية المطلوبة
          لتقديم الخدمة في كينيا.
        </Note>
      </ArticleSection>

      {/* =====================================================
          ISLAMIC ACCOUNTS
      ===================================================== */}

      <ArticleSection
        id="islamic-accounts"
        eyebrow="الحسابات الخالية من رسوم التبييت"
        title="أفضل حسابات التداول الإسلامية في كينيا"
      >
        <Paragraph>
          تضم كينيا مجتمعات مسلمة في
          عدد من مناطقها، خصوصاً في
          الساحل الكيني ومومباسا،
          إضافة إلى المسلمين المقيمين
          في نيروبي وغيرها من المدن.
        </Paragraph>

        <Paragraph>
          وقد يهتم الباحث العربي أو
          المسلم بحسابات التداول التي
          لا تفرض رسوم التبييت التقليدية،
          والتي تسوق عادة تحت مسمى
          Islamic Account أو Swap-Free.
        </Paragraph>

        <SubHeading>
          ما الفرق بين الحساب الإسلامي والحساب العادي؟
        </SubHeading>

        <Paragraph>
          يرتبط الفرق المعلن عادة بطريقة
          التعامل مع رسوم الاحتفاظ
          بالمراكز المالية بعد انتهاء
          يوم التداول.
        </Paragraph>

        <Paragraph>
          لكن بعض الحسابات الخالية من
          رسوم التبييت قد تتضمن تكاليف
          إدارية بديلة أو شروطاً تختلف
          حسب الأداة المالية ومدة
          الاحتفاظ بالصفقة.
        </Paragraph>

        <Table
          title="معايير مقارنة الحسابات الإسلامية في كينيا"
          headers={[
            "المعيار",
            "التفاصيل",
          ]}
          rows={[
            [
              "رسوم التبييت",
              "التحقق من طريقة التعامل مع رسوم الاحتفاظ",
            ],
            [
              "الرسوم البديلة",
              "معرفة وجود تكاليف إدارية إضافية",
            ],
            [
              "الأدوات المشمولة",
              "تحديد المنتجات التي تنطبق عليها الشروط",
            ],
            [
              "مدة الاحتفاظ",
              "التحقق من القيود الزمنية المحتملة",
            ],
            [
              "الكيان القانوني",
              "معرفة توفر الحساب لدى الكيان الكيني",
            ],
          ]}
        />

        <SubHeading>
          هل جميع الحسابات الإسلامية متطابقة؟
        </SubHeading>

        <Paragraph>
          تختلف شروط الحسابات الإسلامية
          بين الشركات، وقد تختلف داخل
          المجموعة نفسها بسبب اختلاف
          التراخيص والكيانات القانونية.
        </Paragraph>

        <Note title="التسمية التجارية لا تكفي">
          استخدام وصف الحساب الإسلامي
          أو Swap-Free لا يشكل حكماً
          مستقلاً على التوافق الشرعي.
          ويجب النظر إلى طبيعة المنتج
          والعقود والرسوم والشروط الفعلية
          والاستفسار من جهة شرعية مؤهلة
          عند الحاجة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          KENYA TRADING HOURS
      ===================================================== */}

      <ArticleSection
        id="trading-hours"
        eyebrow="توقيت نيروبي UTC+3"
        title="أوقات تداول الفوركس بتوقيت كينيا"
      >
        <Paragraph>
          تعتمد كينيا توقيت شرق إفريقيا
          East Africa Time، وهو توقيت
          UTC+3 طوال العام.
        </Paragraph>

        <Paragraph>
          يتطابق توقيت نيروبي مع توقيت
          السعودية والكويت وقطر والبحرين،
          مما يسهل على المقيمين القادمين
          من هذه الدول متابعة التوقيتات
          المحلية.
        </Paragraph>

        <Table
          title="جلسات الفوركس بتوقيت كينيا المحلي"
          headers={[
            "جلسة التداول",
            "التوقيت الشتوي",
            "التوقيت الصيفي",
          ]}
          rows={[
            [
              "طوكيو",
              "3 صباحاً – 12 ظهراً",
              "3 صباحاً – 12 ظهراً",
            ],
            [
              "لندن",
              "11 صباحاً – 8 مساءً",
              "10 صباحاً – 7 مساءً",
            ],
            [
              "نيويورك",
              "4 عصراً – 1 صباحاً",
              "3 عصراً – 12 منتصف الليل",
            ],
            [
              "تداخل لندن ونيويورك",
              "4 عصراً – 8 مساءً",
              "3 عصراً – 7 مساءً",
            ],
          ]}
        />

        <Note title="مواعيد جلسات التداول">
          المواعيد تقريبية وتشير إلى
          الجلسات التقليدية. وقد تتغير
          خلال بعض الأسابيع بسبب اختلاف
          تواريخ التوقيت الصيفي البريطاني
          والأمريكي، كما تختلف ساعات
          الأدوات والعطلات المالية.
        </Note>

        <SubHeading>
          جلسة لندن في السوق الكيني
        </SubHeading>

        <Paragraph>
          تبدأ جلسة لندن خلال ساعات
          الصباح في نيروبي ومومباسا،
          وتتزامن مع جانب كبير من
          ساعات العمل المحلية.
        </Paragraph>

        <SubHeading>
          جلسة نيويورك وتداخل الأسواق
        </SubHeading>

        <Paragraph>
          تبدأ جلسة نيويورك خلال
          فترة ما بعد الظهر بتوقيت
          كينيا، وتتداخل مع الساعات
          الأخيرة من جلسة لندن.
        </Paragraph>

        <Paragraph>
          تشهد بعض أزواج العملات
          الرئيسية نشاطاً ملحوظاً خلال
          هذه الفترة، إلا أن زيادة
          النشاط لا تعني بالضرورة
          انخفاض المخاطر أو ضمان
          جودة تنفيذ الأوامر.
        </Paragraph>

        <SubHeading>
          توقيت الأخبار الاقتصادية الأمريكية
        </SubHeading>

        <Paragraph>
          تصدر عدة بيانات أمريكية مهمة
          تقليدياً عند الساعة 8:30
          صباحاً بتوقيت نيويورك.
        </Paragraph>

        <Paragraph>
          ويقابل ذلك عادة الساعة 4:30
          عصراً في كينيا خلال التوقيت
          الشتوي الأمريكي، والساعة
          3:30 عصراً خلال التوقيت الصيفي.
        </Paragraph>

        <Paragraph>
          يمكنك متابعة تفاصيل الجلسات
          من خلال{" "}
          <InternalLink href="/articles/london-forex-session">
            مقال جلسة لندن
          </InternalLink>{" "}
          و
          <InternalLink href="/articles/new-york-forex-session">
            مقال جلسة نيويورك
          </InternalLink>
          ، بالإضافة إلى{" "}
          <InternalLink href="/tools/market-hours">
            أداة أوقات تداول الأسواق العالمية
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          KENYAN SHILLING AND GLOBAL MARKETS
      ===================================================== */}

      <ArticleSection
        id="kenya-shilling"
        eyebrow="الشلن الكيني والأسواق العالمية"
        title="هل يمكن تداول الدولار مقابل الشلن الكيني USD/KES؟"
      >
        <Paragraph>
          يعد سعر صرف الدولار مقابل
          الشلن الكيني من المؤشرات
          المالية المهمة بالنظر إلى
          تأثيره على الواردات والتحويلات
          الخارجية ومدخرات العملات الأجنبية.
        </Paragraph>

        <Paragraph>
          ومع ذلك، تختلف متابعة سعر
          الصرف أو تحويل الأموال عبر
          المؤسسات المصرفية عن المضاربة
          على زوج العملات من خلال
          حساب فوركس بالرافعة المالية.
        </Paragraph>

        <SubHeading>
          القيود التنظيمية على تداول أزواج KES
        </SubHeading>

        <Paragraph>
          تنص المادة 16(4) من لوائح
          تداول العملات الأجنبية عبر
          الإنترنت لعام 2017 على منع
          الوسطاء الخاضعين لها من
          عرض أزواج العملات التي يدخل
          فيها الشلن الكيني والخيارات
          الثنائية للتداول.
        </Paragraph>

        <Paragraph>
          ويختلف هذا الحظر عن الاحتفاظ
          بالشلن عملة للحساب أو إجراء
          معاملات الصرف المشروع عبر
          المؤسسات المالية المخولة.
        </Paragraph>

        <Table
          title="الفرق بين استخدام الشلن الكيني وتداوله"
          headers={[
            "النشاط",
            "التفاصيل",
          ]}
          rows={[
            [
              "حساب مقوم بالشلن",
              "استخدام KES في تسجيل الأرصدة المالية",
            ],
            [
              "تحويل KES إلى USD",
              "معاملة صرف عبر جهة مخولة",
            ],
            [
              "متابعة سعر USD/KES",
              "متابعة أسعار الصرف لأغراض المعلومات والتحليل",
            ],
            [
              "المضاربة على USD/KES",
              "تخضع للمنع الوارد في القواعد التنظيمية المشار إليها",
            ],
          ]}
        />

        <SubHeading>
          ما أهم العوامل المؤثرة في سعر الشلن الكيني؟
        </SubHeading>

        <Paragraph>
          تتأثر العملة المحلية بجملة من
          العوامل الاقتصادية الداخلية
          والخارجية، من بينها السياسة
          النقدية وتكاليف استيراد الطاقة
          والتحويلات الخارجية والصادرات
          والسياحة.
        </Paragraph>

        <Table
          title="محركات سعر صرف الشلن الكيني"
          headers={[
            "العامل الاقتصادي",
            "الأهمية",
          ]}
          rows={[
            [
              "قرارات البنك المركزي الكيني",
              "الفائدة والظروف النقدية المحلية",
            ],
            [
              "الفائدة الأمريكية",
              "قوة الدولار وحركة رؤوس الأموال",
            ],
            [
              "النفط والطاقة",
              "تكلفة الواردات والطلب على الدولار",
            ],
            [
              "صادرات الشاي والسلع الأخرى",
              "تدفقات العملات الأجنبية المحتملة",
            ],
            [
              "قطاع السياحة",
              "الإيرادات المحصلة بالعملات الأجنبية",
            ],
            [
              "تحويلات المغتربين",
              "تدفق الأموال من الخارج إلى الاقتصاد المحلي",
            ],
          ]}
        />

        <SubHeading>
          العملات العالمية والذهب والمؤشرات
        </SubHeading>

        <Paragraph>
          قد توفر شركات الفوركس المرخصة
          أدوات مرتبطة بأزواج العملات
          الدولية والذهب والنفط والمؤشرات
          ضمن نطاق صلاحياتها التنظيمية.
        </Paragraph>

        <Table
          title="أهم الأسواق المالية العالمية"
          headers={[
            "الأداة المالية",
            "العوامل المؤثرة",
          ]}
          rows={[
            [
              "EUR/USD",
              "قرارات الفائدة الأوروبية والأمريكية",
            ],
            [
              "GBP/USD",
              "البيانات الاقتصادية البريطانية والأمريكية",
            ],
            [
              "USD/JPY",
              "السياسة النقدية اليابانية والأمريكية",
            ],
            [
              "XAU/USD",
              "تحركات الدولار والفائدة والمخاطر العالمية",
            ],
            [
              "Brent / WTI",
              "الإنتاج العالمي والمخزونات والطلب على الطاقة",
            ],
            [
              "US30 / NAS100",
              "الاقتصاد الأمريكي وأرباح الشركات",
            ],
          ]}
        />

        <SubHeading>
          بورصة نيروبي والأسهم العالمية
        </SubHeading>

        <Paragraph>
          توفر بورصة نيروبي للأوراق
          المالية سوقاً محلية للاستثمارات
          المدرجة عبر الوسطاء المخولين.
        </Paragraph>

        <Paragraph>
          ويختلف امتلاك الأسهم فعلياً
          عن المضاربة على تحركات أسعار
          الأسهم والمؤشرات باستخدام
          المشتقات المالية، من حيث
          الحقوق والملكية والتكاليف
          والمخاطر.
        </Paragraph>

        <Note title="طبيعة الأداة المالية">
          لا تعني متابعة أسعار الذهب
          أو النفط أو العملات أن جميع
          المنتجات المشتقة منها متاحة
          لدى كل وسيط. ويجب معرفة
          طبيعة الأداة ومواصفاتها
          والقواعد التي تخضع لها.
        </Note>
      </ArticleSection>

      {/* =====================================================
          KENYA TAX
      ===================================================== */}

      <ArticleSection
        id="forex-tax"
        eyebrow="هيئة الإيرادات الكينية KRA"
        title="هل توجد ضرائب على أرباح تداول الفوركس في كينيا؟"
      >
        <Paragraph>
          تتحدد المعاملة الضريبية للأرباح
          المالية في كينيا وفق طبيعة
          النشاط ومصدر الدخل والإقامة
          الضريبية والقواعد القانونية
          التي تنطبق على الفرد.
        </Paragraph>

        <Paragraph>
          وقد تتأثر بعض المعاملات
          المالية بأحكام خاصة بالدخل
          أو المكاسب المرتبطة بالمشتقات
          المالية.
        </Paragraph>

        <SubHeading>
          دور هيئة الإيرادات الكينية KRA
        </SubHeading>

        <Paragraph>
          تتولى Kenya Revenue Authority
          إدارة الأنظمة الضريبية وتوفير
          المعلومات المتعلقة بالالتزامات
          الضريبية والتصريح عن الدخل
          ضمن اختصاصها.
        </Paragraph>

        <SubHeading>
          هل تخضع جميع أرباح الفوركس للنسبة نفسها؟
        </SubHeading>

        <Paragraph>
          لا يمكن افتراض وجود نسبة
          ضريبية واحدة تنطبق على
          جميع الأشخاص والمنتجات
          وأنواع الأرباح.
        </Paragraph>

        <Paragraph>
          فقد تختلف المعاملة وفق
          طبيعة المكاسب ومصدرها ومدى
          انطباق أحكام ضريبة الدخل
          أو الاقتطاع الضريبي أو غيرها.
        </Paragraph>

        <SubHeading>
          الضرائب على العرب المقيمين في كينيا
        </SubHeading>

        <Paragraph>
          قد تختلف الإقامة الضريبية
          عن الجنسية أو الإقامة لأغراض
          السفر والعمل.
        </Paragraph>

        <Paragraph>
          كما أن الاحتفاظ بحساب مالي
          خارج كينيا أو استخدام عملة
          أجنبية لا يعني تلقائياً
          الإعفاء من الالتزامات الضريبية
          المحتملة.
        </Paragraph>

        <Table
          title="المستندات المالية ذات الصلة بالضرائب"
          headers={[
            "المستند",
            "الهدف",
          ]}
          rows={[
            [
              "كشف حساب التداول",
              "توثيق النشاط المالي والأرصدة",
            ],
            [
              "سجل الصفقات",
              "تحديد النتائج المالية المحققة",
            ],
            [
              "إيصالات M-Pesa",
              "توثيق المدفوعات والتحويلات المحلية",
            ],
            [
              "كشوف الحسابات البنكية",
              "مراجعة العمليات والتحويلات",
            ],
            [
              "سجلات تحويل العملات",
              "احتساب القيم المقابلة بالشلن الكيني",
            ],
            [
              "سجلات الرسوم والعمولات",
              "توثيق التكاليف المرتبطة بالنشاط",
            ],
          ]}
        />

        <Note title="استشارة ضريبية متخصصة">
          تختلف الالتزامات الضريبية
          بحسب الظروف الفردية والقواعد
          المطبقة. ينبغي مراجعة متخصص
          ضريبي مؤهل في كينيا لتحديد
          التصنيف ومعدل الضريبة وأي
          التزامات تتعلق بالإبلاغ
          عن الأرباح.
        </Note>
      </ArticleSection>

      {/* =====================================================
          INVESTOR PROTECTION
      ===================================================== */}

      <ArticleSection
        id="investor-protection"
        eyebrow="حماية العملاء والرقابة المالية"
        title="حماية المستثمرين وتقديم الشكاوى ضد شركات التداول في كينيا"
      >
        <Paragraph>
          يشكل وجود نظام رقابي محلي
          إحدى الخصائص المهمة للسوق
          الكيني، خصوصاً فيما يتعلق
          بمسؤوليات شركات الوساطة
          والتعامل مع أموال العملاء
          والشكاوى.
        </Paragraph>

        <SubHeading>
          فصل أموال العملاء
        </SubHeading>

        <Paragraph>
          يتضمن الإطار التنظيمي الكيني
          متطلبات تتعلق بالاحتفاظ
          بأموال العملاء بصورة منفصلة
          عن الأموال الخاصة بالشركة.
        </Paragraph>

        <Paragraph>
          يساعد هذا الفصل على دعم
          التنظيم السليم لأموال العملاء،
          لكنه لا يضمن رأس المال أو
          يمنع الخسائر الناتجة عن
          مخاطر السوق.
        </Paragraph>

        <SubHeading>
          هل الترخيص الكيني يضمن تعويض المتداول؟
        </SubHeading>

        <Paragraph>
          لا يؤدي وجود ترخيص تنظيمي
          تلقائياً إلى ضمان التعويض
          عن كل خسارة مالية.
        </Paragraph>

        <Paragraph>
          قد تنتج الخسائر عن حركة
          الأسعار أو الرافعة المالية
          أو مواصفات المنتجات أو
          تنفيذ شروط الحساب المعتمدة.
        </Paragraph>

        <SubHeading>
          كيفية تقديم شكوى ضد شركة تداول في كينيا
        </SubHeading>

        <Table
          title="خطوات توثيق الشكوى المالية"
          headers={[
            "الخطوة",
            "الإجراء",
          ]}
          rows={[
            [
              "تحديد الكيان القانوني",
              "مراجعة اتفاقية الحساب والترخيص",
            ],
            [
              "توثيق النزاع",
              "تجميع سجلات المعاملات والتواريخ والمبالغ",
            ],
            [
              "مراسلة الشركة",
              "تقديم شكوى رسمية ومكتوبة",
            ],
            [
              "حفظ المراسلات",
              "الاحتفاظ بالردود والأدلة والأرقام المرجعية",
            ],
            [
              "التصعيد إلى CMA",
              "استخدام قناة الشكاوى الرسمية إذا كانت المسألة ضمن اختصاص الهيئة",
            ],
          ]}
        />

        <Paragraph>
          يوفر بروكر العرب دليلاً
          مفصلاً حول{" "}
          <InternalLink href="/articles/how-to-file-forex-broker-complaint">
            كيفية تقديم شكوى ضد شركة تداول
          </InternalLink>{" "}
          والمستندات التي تساعد على
          توضيح النزاع المالي.
        </Paragraph>

        <SubHeading>
          الاحتيال باستخدام M-Pesa ووسائل الدفع المحلية
        </SubHeading>

        <Paragraph>
          قد يستخدم بعض المحتالين
          وسائل الدفع المعروفة في
          كينيا للإيحاء بأنهم يمثلون
          مؤسسات مالية مرخصة.
        </Paragraph>

        <Paragraph>
          ويمكن أن يقدموا عروضاً
          لإدارة الأموال أو أرباحاً
          أسبوعية مضمونة أو فرصاً
          استثمارية ذات عوائد غير
          واقعية.
        </Paragraph>

        <Table
          title="أهم علامات الاحتيال في سوق الفوركس"
          headers={[
            "علامة التحذير",
            "الخطر المحتمل",
          ]}
          rows={[
            [
              "أرباح يومية أو أسبوعية مضمونة",
              "وعود استثمارية مضللة",
            ],
            [
              "طلب التحويل إلى حساب M-Pesa شخصي",
              "احتمال جمع الأموال دون ترخيص",
            ],
            [
              "شهادات CMA مقلدة",
              "انتحال صفة شركة مرخصة",
            ],
            [
              "إدارة الحساب من شخص غير مخول",
              "نشاط استثماري محتمل دون صلاحية",
            ],
            [
              "رسوم إضافية للإفراج عن الأموال",
              "مبالغ احتيالية محتملة",
            ],
            [
              "طلب الرقم السري أو رمز التحقق",
              "احتمال اختراق الحساب المالي",
            ],
          ]}
        />

        <Note title="حماية البيانات والأموال">
          ينبغي الحفاظ على سرية رموز
          التحقق والأرقام السرية للمحافظ
          والحسابات البنكية، والتحقق
          من الجهات المالية بصورة
          مستقلة، والإبلاغ عن الأنشطة
          المشبوهة عبر الجهات المختصة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          BROKER COMPARISON METHODOLOGY
      ===================================================== */}

      <ArticleSection
        id="broker-selection"
        eyebrow="منهجية بروكر العرب"
        title="كيف نقارن أفضل شركات التداول في كينيا؟"
      >
        <Paragraph>
          تتطلب مقارنة شركات الفوركس
          في كينيا مراعاة عوامل إضافية
          إلى جانب المعايير التقليدية
          المرتبطة بالسبريد والعمولات
          والمنصات.
        </Paragraph>

        <Paragraph>
          وتعد التراخيص المحلية وطرق
          الدفع بالشلن الكيني وشروط
          الكيان القانوني من أبرز
          العناصر التي تميز هذه
          السوق.
        </Paragraph>

        <Table
          title="معايير تقييم شركات الفوركس في السوق الكيني"
          headers={[
            "المعيار",
            "عناصر المقارنة",
          ]}
          rows={[
            [
              "ترخيص CMA",
              "الكيان القانوني ورقم الترخيص وفئته",
            ],
            [
              "الحسابات المحلية",
              "الشروط المطبقة لدى الكيان الكيني",
            ],
            [
              "M-Pesa ووسائل الدفع",
              "الشروط الموثقة للإيداع والسحب",
            ],
            [
              "حسابات KES",
              "عملة الرصيد وتكاليف تحويل العملات",
            ],
            [
              "السبريد والعمولات",
              "إجمالي التكاليف المعلنة للمعاملات",
            ],
            [
              "منصات التداول",
              "الخصائص التحليلية والتقنية المتاحة",
            ],
            [
              "الحسابات الإسلامية",
              "رسوم التبييت والشروط البديلة",
            ],
            [
              "حماية المستثمرين",
              "متطلبات التعامل مع أموال العملاء والشكاوى",
            ],
          ]}
        />

        <SubHeading>
          أهمية الكيان المحلي في تقييم الشركات
        </SubHeading>

        <Paragraph>
          قد تتمتع مجموعة التداول
          بسمعة دولية وتراخيص متعددة،
          لكن تقييم الخدمة التي
          تقدمها للمقيمين في كينيا
          يتطلب معرفة الكيان الذي
          يدير الحساب فعلياً.
        </Paragraph>

        <Paragraph>
          ومن هنا تأتي أهمية عرض
          التراخيص الكينية بصورة مستقلة
          عن قائمة التراخيص العامة
          لكل مجموعة.
        </Paragraph>

        <SubHeading>
          ما الذي تمثله تقييمات بروكر العرب؟
        </SubHeading>

        <Paragraph>
          تمثل تقييمات الدولة نتائج
          المقارنة والتحليل التحريري
          للشركات وفق البيانات
          والخصائص المتاحة.
        </Paragraph>

        <Paragraph>
          ولا تمثل هذه التقييمات
          درجات رسمية صادرة عن هيئة
          أسواق المال الكينية، ولا
          تضمن توفر جميع الحسابات
          والشروط لدى الكيان المحلي.
        </Paragraph>

        <Note title="الشفافية والعلاقات التجارية">
          قد يحصل بروكر العرب على
          مقابل من علاقات تجارية
          أو إحالات. لا تمثل تلك
          العلاقات إثباتاً للترخيص
          أو ضماناً للأداء أو توصية
          استثمارية مخصصة لشخص معين.
        </Note>
      </ArticleSection>
    </CountryLayout>
  );
}