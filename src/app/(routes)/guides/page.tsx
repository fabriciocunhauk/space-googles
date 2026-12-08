import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/app/components/Container";
import { FaArrowRight, FaRegClock } from "react-icons/fa";
import { PUBLISHED_GUIDES, formatGuideDate, readingMinutes } from "./content";

export function generateMetadata(): Metadata {
  // The section stays hidden until the first guide is published: visitors
  // get the not-found screen (noindex), and nothing links here — nav,
  // sitemap and About all skip guides until one is live. (Next 13.4 still
  // sends status 200 for a static page that calls notFound().)
  if (PUBLISHED_GUIDES.length === 0) notFound();
  return {
    title: "Space Guides for UK Skywatchers | Space Googles",
    description:
      "Plain-English space guides written for skywatchers in the UK, each linking to the live data it explains.",
    alternates: { canonical: "https://space-googles.co.uk/guides" },
  };
}

export default function GuidesPage() {
  if (PUBLISHED_GUIDES.length === 0) notFound();

  return (
    <section className="relative min-h-screen bg-deep-space pt-44 pb-28 text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 right-1/4 w-[700px] h-[500px] bg-nebula-blue/5 blur-[150px] rounded-full" />
      </div>

      <Container classes={{ container: "relative z-10 flex flex-col gap-16" }}>
        <header className="space-y-6 max-w-3xl">
          <p className="text-nebula-blue font-Barlow-Condensed tracking-[4.75px] uppercase flex items-center gap-2">
            <span className="opacity-50">07</span> Field Notes
          </p>
          <h1 className="text-5xl md:text-7xl font-Bellefair text-glow uppercase leading-tight">
            Guides
          </h1>
          <p className="text-nebula-blue/80 font-Barlow text-lg leading-relaxed">
            Plain-English guides for anyone in the UK who wants to see more of
            space for themselves: what to look for, when to look, and
            what&apos;s actually going on up there. Each one links to the live
            data on this site, so you can go straight from reading to watching.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PUBLISHED_GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="glass-card group flex flex-col rounded-[32px] border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all p-8 space-y-4"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-nebula-blue/60 font-Barlow uppercase tracking-widest">
                <span>Updated {formatGuideDate(guide.updatedAt)}</span>
                <span className="flex items-center gap-1.5">
                  <FaRegClock />
                  {readingMinutes(guide)} min read
                </span>
              </div>
              <h2 className="text-2xl font-Bellefair leading-tight group-hover:text-glow transition-all">
                {guide.title}
              </h2>
              <p className="text-nebula-blue/70 font-Barlow text-sm leading-relaxed flex-grow">
                {guide.description}
              </p>
              <span className="inline-flex items-center gap-3 text-white font-Barlow-Condensed tracking-[2px] uppercase text-xs pt-2">
                Read guide
                <FaArrowRight className="text-[10px]" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
