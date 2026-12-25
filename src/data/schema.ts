// What the pages tell search engines about themselves (schema.org), written
// into the page by src/components/JsonLd.astro. Only facts that the page
// also shows. The same file in the three eiilo sites.

/** Who makes everything here. The same `@id` on every site: it is one studio. */
export const organization = {
  "@type": "Organization",
  "@id": "https://eiilo.com/#organization",
  name: "eiilo",
  url: "https://eiilo.com/",
  logo: "https://eiilo.com/logo.png",
};

/** For a home page. The name is the one Google shows above the results. */
export const webSite = (name: string, url: string, description: string) => ({
  "@type": "WebSite",
  "@id": `${url}#website`,
  name,
  alternateName: new URL(url).hostname,
  url,
  description,
  inLanguage: "en",
  publisher: { "@id": organization["@id"] },
});

/** For an update or a blog post. */
export const article = (type: "Article" | "BlogPosting", url: URL, title: string, description: string, date: Date) => ({
  "@type": type,
  headline: title,
  description,
  datePublished: date.toISOString(),
  image: new URL("/og.png", url).href,
  mainEntityOfPage: url.href,
  inLanguage: "en",
  author: organization,
  publisher: organization,
});
