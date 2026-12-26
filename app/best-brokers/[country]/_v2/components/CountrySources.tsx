import { tr, type CountryLanguage } from "../lib/localization";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

import {
  ArticleSection,
} from "@/app/components/editorial/ArticleComponents";

export type CountrySource = {
  name: string;
  url: string;
  description?: string;
};

export default function CountrySources({
  sources,
  language = "ar",
}: {
  sources: CountrySource[];
  language?: CountryLanguage;
}) {
  const validSources = sources.filter(
    (source) => /^https?:\/\//i.test(source.url)
  );

  if (!validSources.length) return null;

  return (
    <ArticleSection
      id="official-sources"
      title={tr(language, "المصادر والمراجع الرسمية", "Official sources and references")}
    >
      <ul className="space-y-3">
        {validSources.map((source) => (
          <li
            key={source.url}
            className="rounded-xl border border-slate-200 bg-[#f8fafc] p-4"
          >
            <Link
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-bold text-[#176ac8] hover:underline"
            >
              {source.name}

              <ExternalLink
                size={14}
                aria-hidden="true"
              />
            </Link>

            {source.description && (
              <p className="mt-1 text-sm leading-7 text-slate-600">
                {source.description}
              </p>
            )}
          </li>
        ))}
      </ul>
    </ArticleSection>
  );
}
