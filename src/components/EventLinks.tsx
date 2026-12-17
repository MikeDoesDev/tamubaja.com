/** An event's named links, for entries that cover more than one post. */
export function EventLinks({ links }: { links?: { text: string; url: string }[] }) {
  if (!links?.length) return null;
  return (
    <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-accent">
      {links.map((link) => (
        <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
          <span className="sr-only">See the post: </span>
          {link.text} →
        </a>
      ))}
    </p>
  );
}
