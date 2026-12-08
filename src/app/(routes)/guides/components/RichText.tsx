import Link from "next/link";
import { ReactNode } from "react";

const LINK_CLASS =
  "text-accent-gold underline underline-offset-4 decoration-accent-gold/40 hover:text-white hover:decoration-white transition-colors";

// Renders guide text, turning [label](href) into links. Internal hrefs
// (starting with "/") use next/link; anything else opens in a new tab.
export default function RichText({ text }: { text: string }) {
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    const [whole, label, href] = match;
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    parts.push(
      href.startsWith("/") ? (
        <Link key={match.index} href={href} className={LINK_CLASS}>
          {label}
        </Link>
      ) : (
        <a
          key={match.index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK_CLASS}
        >
          {label}
        </a>
      )
    );
    lastIndex = match.index + whole.length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));

  return <>{parts}</>;
}
