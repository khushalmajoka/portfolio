import { ThemeToggle } from "@/components/theme-toggle";
import { Points, Section, TextLink } from "@/components/ui";
import {
  certifications,
  earlierExperience,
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
          <p className="font-semibold">
            {experience.company} <span className="font-normal text-muted">· {experience.location}</span>
          </p>
          <div className="xl:grid xl:grid-cols-2 xl:gap-12">
          {experience.roles.map((role) => (
            <article key={role.title} className="mt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-medium">{role.title}</h3>
                <p className="font-mono text-sm text-muted">{role.period}</p>
              </div>
              <Points items={role.points} />
            </article>
          ))}
          </div>
          <h3 className="mt-10 font-medium">Earlier</h3>
          <ul className="mt-3 space-y-2">
            {earlierExperience.map((job) => (
              <li key={job.company} className="flex flex-wrap items-baseline justify-between gap-x-4">
                <p>
                  {job.title} <span className="text-muted">· {job.company}</span>
                </p>
                <p className="font-mono text-sm text-muted">{job.period}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="project" title="Featured project">
          <h3 className="text-2xl font-semibold tracking-tight">{project.name}</h3>
          <p className="mt-1">{project.summary}</p>
          <Points items={project.points} />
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
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="font-medium">{education.degree}</h3>
            <p className="font-mono text-sm text-muted">{education.period}</p>
          </div>
          <p className="mt-1 text-muted">{education.school}</p>
        </Section>

        <Section id="certifications" title="Certifications">
          <ul className="grid gap-3 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-5">
            {certifications.map((cert) => (
              <li key={cert.name} className="flex items-baseline justify-between gap-4">
                <div>
                  {cert.href ? <TextLink href={cert.href}>{cert.name}</TextLink> : cert.name}
                  <span className="block text-sm text-muted">{cert.issuer}</span>
                </div>
                <span className="font-mono text-sm text-muted">{cert.year}</span>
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
