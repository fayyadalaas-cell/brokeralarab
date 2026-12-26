import { createClient } from "@/lib/supabase/server";

import {
  getEditorialArticles,
  getEditorialArticle,
  EDITORIAL_CATEGORIES,
  type EditorialArticle,
  type EditorialLanguage,
} from "@/lib/editorial";

type RelatedArticlesOptions = {
  countryCode: string | null;
  language: EditorialLanguage;
  fallbackSlugs?: string[];
  limit?: number;
};

export async function getCountryRelatedArticles({
  countryCode,
  language,
  fallbackSlugs = [],
  limit = 3,
}: RelatedArticlesOptions): Promise<EditorialArticle[]> {

  const articles = new Map<number, EditorialArticle>();
  const code = countryCode?.trim().toUpperCase();
  const category = EDITORIAL_CATEGORIES.COUNTRY_GUIDES;

  // FIRST PRIORITY: COUNTRY-SPECIFIC TRADING GUIDES

  if (code) {
    const result = await getEditorialArticles({
      language,
      category,
      country: code,
      limit,
    });

    for (const article of result.articles) {
      articles.set(article.id, article);
    }
  }

  // SECOND PRIORITY: SELECTED GENERAL TRADING GUIDES

  if (articles.size < limit && fallbackSlugs.length) {
    const selected = await Promise.all(
      [...new Set(fallbackSlugs)].map(
        (slug) => getEditorialArticle(slug, language)
      )
    );

    for (const article of selected) {
      if (!article) continue;

      if (article.category_slug !== category) {
        continue;
      }

      if (article.country_code) {
        continue;
      }

      if (!articles.has(article.id)) {
        articles.set(article.id, article);
      }

      if (articles.size >= limit) break;
    }
  }

  // THIRD PRIORITY: LATEST GENERAL TRADING GUIDES

  if (articles.size < limit) {
    const supabase = await createClient();

    const view = language === "en"
      ? "editorial_articles_en"
      : "editorial_articles_ar";

    const { data, error } = await supabase
      .from(view)
      .select("*")
      .eq("category_slug", category)
      .is("country_code", null)
      .order("published_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(limit * 2);

    if (error) {
      console.error(
        "Country related articles:",
        error.message
      );
    }

    for (const article of (data ?? []) as EditorialArticle[]) {
      if (!articles.has(article.id)) {
        articles.set(article.id, article);
      }

      if (articles.size >= limit) break;
    }
  }

  return Array.from(articles.values()).slice(0, limit);
}
