import { BASE_URL } from "@/lib/site-map-data";

export async function GET(request: Request) {
  try {
    const development =
      process.env.NODE_ENV === "development";

    const origin = development
      ? new URL(request.url).origin
      : BASE_URL;

    const sitemapUrl =
      new URL("/sitemap.xml", origin);

    const response = await fetch(
      sitemapUrl,
      development
        ? { cache: "no-store" }
        : { next: { revalidate: 300 } }
    );

    if (!response.ok) {
      throw new Error("Sitemap unavailable");
    }

    const xml = await response.text();

    if (!xml.includes("<urlset")) {
      throw new Error("Invalid sitemap");
    }

    const paths = new Set(
      [...xml.matchAll(/<loc>([\s\S]*?)<\/loc>/g)]
        .map((match) =>
          new URL(match[1].trim()).pathname
        )
        .map((value) =>
          value.replace(/\/+$/, "") || "/"
        )
    );

    const pairs = [...paths]
      .filter((value) =>
        value !== "/en" &&
        !value.startsWith("/en/")
      )
      .filter((value) =>
        paths.has(
          value === "/" ? "/en" : "/en" + value
        )
      );

    return Response.json(
      { paths: pairs },
      {
        headers: {
          "Cache-Control": development
            ? "no-store"
            : "public, max-age=300, s-maxage=300",
        },
      }
    );
  } catch {
    return Response.json(
      { error: "Language paths unavailable" },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
