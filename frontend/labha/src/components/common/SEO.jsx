import { Helmet } from "react-helmet-async";

const SITE_NAME = "LABHA";
const SITE_URL = "https://labha-money.vercel.app";
const DEFAULT_TITLE = "LABHA — Personal Finance & Expense Tracker";
const DEFAULT_DESCRIPTION =
  "Manage your money smarter with LABHA. Track income, expenses, budgets, bank accounts, cash balances, savings, and lending in one simple personal finance dashboard.";

export default function SEO({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  canonical,
  noindex = false,
  image = `${SITE_URL}/og-image.png`,
}) {
  const canonicalUrl = canonical
    ? canonical.startsWith("http")
      ? canonical
      : `${SITE_URL}${canonical.startsWith("/") ? canonical : `/${canonical}`}`
    : undefined;

  const robotsContent = noindex ? "noindex, nofollow" : "index, follow";

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{title}</title>

      <meta name="description" content={description} />

      <meta name="robots" content={robotsContent} />

      <meta name="googlebot" content={robotsContent} />

      <meta name="author" content={SITE_NAME} />

      <meta
        name="keywords"
        content="LABHA, personal finance tracker, expense tracker, income tracker, money management, budget planner, savings tracker"
      />

      <meta name="theme-color" content="#315efb" />

      {/* Canonical URL */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph / Facebook / LinkedIn */}
      <meta property="og:site_name" content={SITE_NAME} />

      <meta property="og:title" content={title} />

      <meta property="og:description" content={description} />

      <meta property="og:type" content="website" />

      <meta property="og:locale" content="en_IN" />

      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}

      {image && <meta property="og:image" content={image} />}

      <meta property="og:image:alt" content="LABHA Personal Finance Tracker" />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />

      <meta name="twitter:title" content={title} />

      <meta name="twitter:description" content={description} />

      {image && <meta name="twitter:image" content={image} />}
    </Helmet>
  );
}
