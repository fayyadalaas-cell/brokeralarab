import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  FileText,
} from "lucide-react";

import EditorialArticleCard from "@/app/components/editorial/EditorialArticleCard";

import type {
  EditorialArticle,
  EditorialLanguage,
} from "@/lib/editorial";

type Props = {
  article: EditorialArticle;
  language: EditorialLanguage;
  priority?: boolean;
};

export default function CountryRelatedArticleCard({
  article,
  language,
  priority = false,
}: Props) {

  const isArabic =
    language === "ar";

  const Arrow =
    isArabic ? ArrowLeft : ArrowRight;

  const title =
    article.short_title || article.title;

  return (

    <>

      {/* ORIGINAL DESKTOP CARD */}

      <div className="hidden h-full sm:block">

        <EditorialArticleCard
          article={article}
          language={language}
          priority={priority}
        />

      </div>

      {/* COMPACT MOBILE CARD */}

      <Link
        href={article.href}
        aria-label={article.title}
        className="flex min-h-[108px] items-center gap-3 overflow-hidden rounded-[13px] border border-[#dce5ef] bg-white p-2.5 shadow-sm sm:hidden"
      >

        <div className="relative h-[86px] w-[106px] shrink-0 overflow-hidden rounded-lg bg-[#edf3fa]">

          {article.cover_image ? (

            <Image
              src={article.cover_image}
              alt={article.image_alt || article.title}
              fill
              sizes="106px"
              className="object-cover"
            />

          ) : (

            <div className="flex h-full items-center justify-center text-[#176ac8]">

              <FileText size={25} />

            </div>

          )}

        </div>

        <div className="min-w-0 flex-1">

          <span className="text-[10px] font-bold text-[#176ac8]">

            {article.subcategory || article.category_name}

          </span>

          <h3 className="mt-1 text-[13px] font-extrabold leading-6 text-[#102747]">

            {title}

          </h3>

          <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#176ac8]">

            {isArabic ? "اقرأ المقال" : "Read article"}

            <Arrow size={12} />

          </span>

        </div>

      </Link>

    </>

  );

}
