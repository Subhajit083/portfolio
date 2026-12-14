import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { ContactSection } from "@/components/ContactSection";
import { CountUp } from "@/components/CountUp";
import { HeroCanvas } from "@/components/HeroCanvas";
import { HeroVisualCard } from "@/components/HeroVisualCard";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Reveal } from "@/components/Reveal";
import { RoleSwitcher } from "@/components/RoleSwitcher";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SectionShell } from "@/components/SectionShell";
import { TechMarquee } from "@/components/TechMarquee";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function PortfolioPage() {
  const {
    profile,
    marqueeItems,
    projects,
    experience,
    education,
    certifications,
    skills,
    socials,
  } = PORTFOLIO_DATA;

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none fixed inset-0 z-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_90%)]"
      />
      <HeroCanvas />
      <ScrollProgress />
      <Navbar
        name={profile.name}
        monogram={profile.monogram}
        role={profile.role}
      />

      <main className="relative z-10">
        {/* Split Interactive Hero */}
        <section className="relative overflow-hidden">
          <div className="relative mx-auto grid max-w-editorial grid-cols-1 items-center gap-12 px-6 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/90 px-3.5 py-1 font-mono text-xs text-muted backdrop-blur-sm">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-status-ring absolute inline-flex h-full w-full rounded-full bg-accent" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span>{profile.availability}</span>
              </div>

              <div className="animate-fade-up mt-6">
                <RoleSwitcher roles={profile.roles} />
              </div>

              <h1 className="animate-fade-up-delay-1 mt-4 font-serif text-5xl leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]">
                Building software,{" "}
                <span className="italic text-accent">data visuals</span>, and
                AI-focused foundations.
              </h1>

              <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {profile.aboutLead}
              </p>

              <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="btn-shimmer group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-canvas shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Explore Projects
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-6 py-3 text-sm font-medium text-ink backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Get in Touch
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="animate-fade-up-delay-3 lg:col-span-5">
              <HeroVisualCard
                name={profile.name}
                monogram={profile.monogram}
                avatarUrl={profile.avatarUrl}
                location={profile.location}
                projects={projects}
              />
            </div>
          </div>
        </section>

        {/* Continuous Tech Stack Ribbon */}
        <TechMarquee items={marqueeItems} />

        {/* 01 / About Me */}
        <SectionShell
          id="about"
          index="01"
          label="About"
          title="Learning, building, and sharpening fundamentals."
        >
          <Reveal>
            <div className="space-y-6 text-base leading-relaxed text-muted sm:text-[17px]">
              {profile.aboutBody.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          {/* Animated Count-Up Metrics */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-border pt-8 sm:grid-cols-4">
            {profile.stats.map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 65}>
                <div className="rounded-lg border border-border bg-surface p-4 transition-colors duration-200 hover:border-accent/40">
                  <p className="font-serif text-3xl text-accent sm:text-4xl">
                    <CountUp
                      target={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </p>
                  <p className="mt-1 font-mono text-[11px] leading-snug text-muted">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {profile.facts.map((fact, idx) => (
              <Reveal key={fact.label} delay={idx * 70}>
                <div className="h-full rounded-md border border-border bg-surface px-4 py-3.5 transition-colors duration-200 hover:border-ink/25">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    {fact.value}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </SectionShell>

        {/* 02 / Featured Projects */}
        <SectionShell
          id="projects"
          index="02"
          label="Selected Work"
          title="Featured projects & case studies."
        >
          <ProjectsSection projects={projects} />
        </SectionShell>

        {/* 03 / Experience, Education & Certifications */}
        <SectionShell
          id="experience"
          index="03"
          label="Background"
          title="Academic work, education & certifications."
        >
          <Reveal>
            <div className="relative border-l border-border pl-6 sm:pl-8">
              {experience.map((item, idx) => (
                <article
                  key={`${item.company}-${item.period}`}
                  className="relative pb-8 last:pb-2"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 flex h-3 w-3 items-center justify-center sm:-left-[37px]"
                  >
                    {idx === 0 ? (
                      <span className="animate-status-ring absolute inline-flex h-full w-full rounded-full bg-accent" />
                    ) : null}
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                  </span>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-tight text-ink">
                      {item.role} ·{" "}
                      <span className="font-serif text-xl font-normal italic text-accent">
                        {item.company}
                      </span>
                    </h3>
                    <span className="font-mono text-xs text-subtle">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {item.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.summary}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-ink/90">
                    {item.highlights.map((highlight, hIdx) => (
                      <Reveal key={highlight} delay={hIdx * 60}>
                        <li className="flex gap-2.5">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      </Reveal>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Reveal>

          <div className="mt-10">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">
              Education
            </h3>
            <div className="mt-4 space-y-4">
              {education.map((edu, idx) => (
                <Reveal key={edu.institution} delay={idx * 70}>
                  <div className="rounded-md border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-base font-semibold text-ink">
                        {edu.degree}
                      </p>
                      <span className="font-mono text-xs text-subtle">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-accent">{edu.institution}</p>
                    <p className="mt-2 text-sm text-muted">{edu.notes}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={100} className="mt-10">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">
              Licenses &amp; Certifications
            </h3>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {certifications.map((cert) => (
                <li
                  key={`${cert.title}-${cert.issued}`}
                  className="flex flex-col justify-between gap-1 rounded px-2 py-3.5 transition-colors duration-200 hover:bg-surface/65 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="text-sm font-medium text-ink">{cert.title}</p>
                    <p className="text-xs text-muted">{cert.issuer}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="font-mono text-xs text-subtle">
                      Issued {cert.issued}
                    </p>
                    {cert.credentialId ? (
                      <p className="font-mono text-[11px] text-subtle">
                        ID: {cert.credentialId}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </SectionShell>

        {/* 04 / Skills & Tech Stack */}
        <SectionShell
          id="skills"
          index="04"
          label="Capabilities"
          title="Tools & technical stack."
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {skills.map((group, idx) => (
              <Reveal key={group.category} delay={idx * 75} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-lg">
                  <div>
                    <h3 className="font-serif text-2xl text-ink">
                      {group.category}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {group.description}
                    </p>
                  </div>

                  <ul className="mt-6 divide-y divide-border border-t border-border">
                    {group.items.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-center justify-between py-2 text-sm"
                      >
                        <span className="font-medium text-ink">
                          {skill.name}
                        </span>
                        {skill.focus ? (
                          <span className="rounded bg-canvas px-2 py-0.5 font-mono text-[10px] text-subtle">
                            {skill.focus}
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </SectionShell>

        {/* 05 / Contact */}
        <SectionShell
          id="contact"
          index="05"
          label="Contact"
          title="Let’s build something durable."
        >
          <Reveal>
            <ContactSection
              email={profile.email}
              location={profile.location}
              socials={socials}
            />
          </Reveal>
        </SectionShell>
      </main>

      <footer className="relative z-10 border-t border-border py-10">
        <Reveal>
          <div className="mx-auto flex max-w-editorial flex-col items-start justify-between gap-4 px-6 text-xs text-subtle sm:flex-row sm:items-center sm:px-8">
            <p className="inline-flex items-center gap-2 font-mono">
              <Sparkles
                className="h-3.5 w-3.5 animate-pulse text-accent"
                aria-hidden="true"
              />
              <span>
                {profile.name} · Built with Next.js &amp; Tailwind CSS
              </span>
            </p>
            <a
              href="#"
              className="nav-link-underline font-mono uppercase tracking-wider text-muted transition-all duration-200 hover:-translate-y-0.5 hover:text-ink"
            >
              Back to top ↑
            </a>
          </div>
        </Reveal>
      </footer>
    </div>
  );
}