import { LeetCodePreview } from "@/components/leetcode";
import { ThemeToggle } from "@/components/theme-toggle";
import { Points, Section, TextLink } from "@/components/ui";
import {
  certifications,
  education,
  experience,
  links,
  openSource,
  problemSolving,
  project,
  site,
  skills,
} from "@/content/data";

export default function Page() {
  return (
    <div className="mx-auto w-full min-h-dvh max-w-[96rem] overflow-x-clip border-line sm:border-x">
      <header className="px-5 pt-10 pb-12 sm:px-8 sm:pt-16 lg:px-12">
        <div className="flex items-start justify-between gap-4">
          <p className="font-mono text-sm text-muted">{site.location}</p>
          <ThemeToggle />
        </div>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">{site.name}</h1>
        <p className="mt-2 text-xl font-medium">{site.role}</p>
        <p className="mt-4 max-w-xl text-muted">{site.intro}</p>
        <ul className="mt-7 flex flex-wrap gap-2">
          {links.map((link, index) => {
            const mail = link.href.startsWith("mailto:");
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(mail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  className={`inline-flex h-10 items-center border px-4 text-sm font-medium ${
                    index === 0
                      ? "border-foreground bg-foreground text-background hover:opacity-85"
                      : "border-line bg-background hover:border-foreground"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </header>

      <main>
        <Section id="experience" title="Experience">
          <ol className="ml-1.5 border-l border-line">
            {experience.map((job, index) => (
              <li key={`${job.company}-${job.title}`} className="relative pb-10 pl-6 last:pb-0 sm:pl-8">
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -left-[6.5px] size-3 rounded-full border-2 ${
                    index === 0 ? "border-accent bg-accent" : "border-muted bg-background"
                  }`}
                />
                <p className="font-mono text-sm text-muted">{job.period}</p>
                <h3 className="mt-1 text-lg font-semibold">{job.title}</h3>
                <p className="text-muted">
                  {job.company} · {job.location}
                </p>
                <Points items={job.points} />
              </li>
            ))}
          </ol>
        </Section>

        <Section id="project" title="Featured project">
          <h3 className="text-2xl font-semibold tracking-tight">{project.name}</h3>
          <p className="mt-1">{project.summary}</p>
          <ul aria-label="Built with" className="mt-4 flex max-w-4xl flex-wrap gap-1.5">
            {project.stack.map((item) => (
              <li key={item} className="border border-accent/40 px-2.5 py-1 font-mono text-sm">
                {item}
              </li>
            ))}
          </ul>
          <dl className="mt-5 grid max-w-2xl grid-cols-3 gap-px border border-line bg-line">
            {project.highlights.map((item) => (
              <div key={item.label} className="flex flex-col-reverse justify-end bg-background p-3 sm:p-4">
                <dt className="text-sm text-muted">{item.label}</dt>
                <dd className="font-mono text-2xl font-semibold text-accent">{item.value}</dd>
              </div>
            ))}
          </dl>
          <Points items={project.points} />
          <figure className="mt-6 max-w-4xl">
            {[
              { src: project.image.srcLight, show: "block dark:hidden" },
              { src: project.image.srcDark, show: "hidden dark:block" },
            ].map(({ src, show }) => (
              <img
                key={src}
                src={src}
                width={project.image.width}
                height={project.image.height}
                alt={project.image.alt}
                loading="lazy"
                className={`h-auto w-full border border-line ${show}`}
              />
            ))}
            <figcaption className="mt-2 text-sm text-muted">{project.image.caption}</figcaption>
          </figure>
          <p className="mt-4 flex flex-wrap gap-5">
            <TextLink href={project.live}>Live app</TextLink>
            <TextLink href={project.code}>Source code</TextLink>
          </p>
        </Section>

        <Section id="open-source" title="Open source">
          <div className="space-y-10">
          {openSource.map((item) => (
            <article key={item.name}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="font-mono text-sm text-muted">{item.meta}</p>
              </div>
              <Points items={item.points} />
              <p className="mt-3 flex flex-wrap gap-5">
                {item.links.map((link) => (
                  <TextLink key={link.href} href={link.href}>
                    {link.label}
                  </TextLink>
                ))}
              </p>
            </article>
          ))}
          </div>
        </Section>

        <Section id="problem-solving" title="Problem solving">
          <dl className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
            {problemSolving.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse bg-background p-4">
                <dt className="text-sm text-muted">{stat.label}</dt>
                <dd className="font-mono text-2xl font-semibold">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <LeetCodePreview />
          <p className="mt-4">
            <TextLink href={problemSolving.href}>{problemSolving.platform} profile</TextLink>
          </p>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="grid gap-5 xl:grid-cols-2 xl:gap-x-12">
            {skills.map((skill) => (
              <div key={skill.group} className="sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="font-medium">{skill.group}</dt>
                <dd>
                  <ul className="mt-2 flex flex-wrap gap-1.5 sm:mt-0">
                    {skill.items.map((item) => (
                      <li key={item} className="border border-line px-2 py-0.5 text-sm text-muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education">
          <ul className="space-y-6">
            {education.map((item) => (
              <li key={item.degree}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-medium">{item.degree}</h3>
                  <p className="font-mono text-sm text-muted">{item.period}</p>
                </div>
                <p className="mt-1 text-muted">{item.school}</p>
                {"details" in item &&
                  item.details?.map((detail) => (
                    <p key={detail} className="mt-1 text-sm text-muted">
                      {detail}
                    </p>
                  ))}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="certifications" title="Certifications">
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {certifications.map((cert) => (
              <li key={cert.name} className="flex flex-col border border-line bg-background">
                {cert.image && (
                  <a href={cert.image} target="_blank" rel="noopener noreferrer" className="border-b border-line">
                    <img
                      src={cert.image.replace("/certificates/", "/certificates/thumbs/")}
                      alt={`${cert.name} certificate`}
                      fetchPriority="low"
                      decoding="async"
                      className="aspect-[3/2] w-full bg-white object-contain"
                    />
                  </a>
                )}
                <div className="flex grow items-baseline justify-between gap-4 p-4">
                  <div>
                    {cert.href ? <TextLink href={cert.href}>{cert.name}</TextLink> : cert.name}
                    <span className="block text-sm text-muted">{cert.issuer}</span>
                  </div>
                  <span className="font-mono text-sm text-muted">{cert.year}</span>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="ruled px-5 py-10 text-sm text-muted sm:px-8 lg:px-12">
        <p>
          Get in touch:{" "}
          <a href={`mailto:${site.email}`} className="text-accent underline underline-offset-4">
            {site.email}
          </a>
        </p>
      </footer>
    </div>
  );
}
