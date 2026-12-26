import Link from "next/link";
import { Fragment } from "react";

/** Internal links only: `[label](/path)`. Anything else renders as plain text. */
const LINK = /\[([^\][]+)\]\((\/[^)\s]*)\)/g;

/**
 * Renders content-module text, turning `[label](/path)` into an internal link.
 * Placeholders such as "[Your name]" have no "(/…)" after them, so they are
 * left alone.
 */
export default function InlineText({ text }: { text: string }) {
  const parts = text.split(LINK);
  // split() with two capture groups yields: text, label, href, text, label, …
  return parts.map((part, i) => {
    if (i % 3 === 0) return <Fragment key={i}>{part}</Fragment>;
    if (i % 3 === 2) return null;
    return (
      <Link key={i} href={parts[i + 1]} className="font-medium text-rust underline decoration-rust-line underline-offset-2 hover:decoration-rust">
        {part}
      </Link>
    );
  });
}
