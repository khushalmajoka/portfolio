export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="ruled px-5 py-10 sm:px-8 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8 lg:px-12 lg:py-14">
      <h2 id={`${id}-title`} className="mb-6 font-mono text-xs uppercase tracking-widest text-muted lg:mb-0 lg:pt-1">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-accent underline decoration-1 underline-offset-4 hover:decoration-2"
    >
      {children}
    </a>
  );
}

export function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 list-disc space-y-2 pl-5 text-muted marker:text-line">
      {items.map((item) => (
        <li key={item}>
          {item.split("**").map((part, index) =>
            index % 2 ? (
              <strong key={index} className="font-semibold text-foreground">
                {part}
              </strong>
            ) : (
              part
            ),
          )}
        </li>
      ))}
    </ul>
  );
}
