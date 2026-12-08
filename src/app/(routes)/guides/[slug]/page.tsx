import { Fragment } from "react";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/app/components/Container";
import { AdUnit } from "@/app/components/AdUnit";
import { FaArrowLeft, FaArrowRight, FaRegClock } from "react-icons/fa";
import { PUBLISHED_GUIDES, formatGuideDate, readingMinutes } from "../content";
import RichText from "../components/RichText";

const BASE_URL = "https://space-googles.co.uk";

// Only published guides get a page; drafts and unknown slugs return 404.
export const dynamicParams = false;

type Props = { params: { slug: string } };

const findGuide = (slug: string) => PUBLISHED_GUIDES.find((g) => g.slug === slug);

export function generateStaticParams() {
  return PUBLISHED_GUIDES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const guide = findGuide(params.slug);
  if (!guide) return { title: "Guide Not Found | Space Googles" };
  const url = `${BASE_URL}/guides/${guide.slug}`;
  return {
    title: `${guide.title} | Space Googles`,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url,
      type: "article",
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
    },
  };
}

export default function GuidePage({ params }: Props) {
  const guide = findGuide(params.slug);
  if (!guide) notFound();

  const url = `${BASE_URL}/guides/${guide.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    mainEntityOfPage: url,
    citation: guide.sources.map((s) => s.href),
    author: { "@type": "Organization", name: "Space Googles", url: BASE_URL },
    publisher: { "@type": "Organization", name: "Space Googles", url: BASE_URL },
  };

  return (
    <section className="relative min-h-screen bg-deep-space pt-44 pb-28 text-white overflow-hidden">
      <script
        type="application/ld+json"
        // Escape "<" so the JSON can never close the script tag early.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[400px] bg-nebula-blue/5 blur-[120px] rounded-full" />
      </div>

      <Container size="md" classes={{ container: "relative z-10" }}>
        <div className="mx-auto max-w-3xl flex flex-col gap-10">
          <Link
            href="/guides"
            className="inline-flex w-fit items-center gap-2 text-nebula-blue/60 hover:text-white font-Barlow-Condensed tracking-[2px] uppercase text-xs transition-colors"
          >
            <FaArrowLeft className="text-[10px]" />
            All Guides
          </Link>

          <header className="space-y-5">
            <p className="text-nebula-blue font-Barlow-Condensed tracking-[4.75px] uppercase text-sm">
              Guide
            </p>
            <h1 className="text-4xl md:text-6xl font-Bellefair leading-tight">
              {guide.title}
            </h1>
            <p className="text-xl text-nebula-blue/80 font-Barlow leading-relaxed">
              {guide.description}
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-nebula-blue/50 font-Barlow text-sm">
              <span>
                Updated{" "}
                <time dateTime={guide.updatedAt}>
                  {formatGuideDate(guide.updatedAt)}
                </time>
              </span>
              <span className="flex items-center gap-2">
                <FaRegClock className="text-[10px]" />
                {readingMinutes(guide)} min read
              </span>
            </div>
          </header>

          <article className="glass rounded-[32px] border border-white/10 p-8 md:p-12 space-y-10">
            {guide.sections.map((section, i) => (
              <Fragment key={section.heading}>
                <section className="space-y-4">
                  <h2 className="text-2xl md:text-3xl font-Bellefair">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, j) => (
                    <p
                      key={j}
                      className="text-nebula-blue/90 font-Barlow text-lg leading-relaxed"
                    >
                      <RichText text={paragraph} />
                    </p>
                  ))}
                  {section.list && (
                    <ul className="list-disc pl-6 space-y-3 marker:text-accent-gold text-nebula-blue/90 font-Barlow text-lg leading-relaxed">
                      {section.list.map((item, j) => (
                        <li key={j}>
                          <RichText text={item} />
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
                {/* One in-article ad, after the second section */}
                {i === 1 && (
                  <AdUnit slotId="9298088908" layout="in-article" format="fluid" />
                )}
              </Fragment>
            ))}
          </article>

          {guide.related.length > 0 && (
            <div className="border border-accent-gold/30 bg-accent-gold/5 rounded-[20px] p-6 space-y-4">
              <p className="text-xs font-Barlow-Condensed tracking-[3px] uppercase text-accent-gold">
                Use the live data
              </p>
              <ul className="flex flex-wrap gap-x-8 gap-y-3">
                {guide.related.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-2 text-white font-Barlow-Condensed tracking-[2px] uppercase text-sm hover:text-accent-gold transition-colors"
                    >
                      {link.label}
                      <FaArrowRight className="text-[10px]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {guide.sources.length > 0 && (
            <footer className="space-y-3 border-t border-white/10 pt-6">
              <h2 className="text-xs font-Barlow-Condensed tracking-[3px] uppercase text-nebula-blue/60">
                Sources
              </h2>
              <ul className="space-y-2 text-sm font-Barlow">
                {guide.sources.map((source) => (
                  <li key={source.href}>
                    <a
                      href={source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-nebula-blue/70 underline underline-offset-4 decoration-white/20 hover:text-white hover:decoration-white transition-colors"
                    >
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </footer>
          )}
        </div>
      </Container>
    </section>
  );
}
