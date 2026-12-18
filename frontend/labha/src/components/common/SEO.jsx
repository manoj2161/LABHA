import { Helmet } from "react-helmet-async";

export default function SEO({
  title = "LABHA | Personal Finance Tracker",
  description = "Track your income, expenses, budgets, and savings with LABHA, your personal finance management app.",
  canonical,
}) {
  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />

      <meta name="robots" content="index, follow" />

      {canonical && <link rel="canonical" href={canonical} />}

      <meta property="og:title" content={title} />

      <meta property="og:description" content={description} />

      <meta property="og:type" content="website" />

      {canonical && <meta property="og:url" content={canonical} />}

      <meta name="twitter:card" content="summary_large_image" />

      <meta name="twitter:title" content={title} />

      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}
