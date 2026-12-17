"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  FileText,
  MapPin,
  ImageIcon,
} from "lucide-react";
import {
  PROFILE,
  PROJECTS,
  EXPERIENCE,
  EDUCATION,
  SKILLS,
} from "../data/resume";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function SectionHeading({ children }) {
  // Sticky label on mobile (so you always know where you are), hidden on desktop
  // because the left-column nav already shows the active section.
  return (
    <div className="sticky top-0 z-20 -mx-6 mb-6 bg-[var(--bg)]/90 px-6 py-4 backdrop-blur lg:sr-only">
      <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--text)]">
        {children}
      </h2>
    </div>
  );
}

function Tags({ items }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies used">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent)]"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function ProjectThumb({ project }) {
  if (project.video) {
    return (
      <video
        src={project.video}
        autoPlay
        muted
        loop
        playsInline
        className="aspect-video w-full rounded-md border border-[var(--border)] object-cover"
      />
    );
  }
  if (project.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        className="aspect-video w-full rounded-md border border-[var(--border)] object-cover"
      />
    );
  }
  // Quiet placeholder until real media is added
  return (
    <div className="flex aspect-video w-full flex-col items-center justify-center gap-1 rounded-md border border-dashed border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-faint)]">
      <ImageIcon className="h-4 w-4" />
      <span className="font-mono text-[10px]">add image</span>
    </div>
  );
}

function ProjectLinks({ links }) {
  const hasSource = links.github && links.github !== PROFILE.links.github;
  if (!links.live && !hasSource) return null;
  return (
    <div className="mt-3 flex gap-4 text-sm font-medium">
      {links.live && (
        <a
          href={links.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[var(--text)] hover:text-[var(--accent)]"
        >
          Live site <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
      {hasSource && (
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[var(--text)] hover:text-[var(--accent)]"
        >
          <Github className="h-3.5 w-3.5" /> Source
        </a>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Portfolio() {
  const [active, setActive] = useState("about");
  const [isLight, setIsLight] = useState(false);

  // Scroll-spy for the left nav
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Theme (persisted)
  useEffect(() => {
    if (localStorage.getItem("zubair-theme") === "light") {
      document.documentElement.classList.add("light");
      setIsLight(true);
    }
  }, []);
  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle("light", next);
    localStorage.setItem("zubair-theme", next ? "light" : "dark");
  };

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-6 md:px-12 lg:px-16">
      <div className="lg:flex lg:justify-between lg:gap-16">
        {/* ============================================================
            LEFT — who I am (sticky on desktop)
        ============================================================ */}
        <header className="pt-16 lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-24">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/8.jpeg"
              alt="Muhammad Zubair"
              className="h-20 w-20 rounded-full border border-[var(--border-strong)] object-cover"
            />

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl">
              Muhammad Zubair
            </h1>
            <p className="mt-3 text-lg font-medium text-[var(--text)] sm:text-xl">
              {PROFILE.role}
            </p>
            <p className="mt-4 max-w-xs leading-relaxed text-[var(--text-muted)]">
              I build AI systems and backends that are accurate, secure and
              hard to break.
            </p>

            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Focus areas">
              {PROFILE.focus.map((f) => (
                <li
                  key={f}
                  className="rounded-full border border-[var(--border-strong)] px-3 py-1 text-xs font-medium text-[var(--text)]"
                >
                  {f}
                </li>
              ))}
            </ul>

            <p className="mt-4 flex items-center gap-1.5 text-sm text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5" />
              Islamabad, Pakistan · Open to remote &amp; on-site roles
            </p>

            {/* Section nav (desktop) */}
            <nav className="mt-14 hidden lg:block" aria-label="In-page navigation">
              <ul className="space-y-1">
                {SECTIONS.map(({ id, label }) => {
                  const isActive = active === id;
                  return (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        className="group flex items-center py-2.5"
                      >
                        <span
                          className={`mr-4 h-px transition-all duration-200 ${
                            isActive
                              ? "w-16 bg-[var(--text)]"
                              : "w-8 bg-[var(--text-faint)] group-hover:w-16 group-hover:bg-[var(--text)]"
                          }`}
                        />
                        <span
                          className={`text-xs font-bold uppercase tracking-widest transition-colors ${
                            isActive
                              ? "text-[var(--text)]"
                              : "text-[var(--text-faint)] group-hover:text-[var(--text)]"
                          }`}
                        >
                          {label}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Links */}
          <div className="mt-8 flex flex-wrap items-center gap-5 lg:mt-0">
            <a
              href={PROFILE.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FileText className="h-4 w-4" />
              Résumé
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            >
              <Mail className="h-5 w-5" />
            </a>
            <button
              onClick={toggleTheme}
              className="ml-auto font-mono text-xs text-[var(--text-faint)] transition-colors hover:text-[var(--text)] lg:ml-0"
              aria-label="Toggle light or dark theme"
            >
              {isLight ? "dark mode" : "light mode"}
            </button>
          </div>
        </header>

        {/* ============================================================
            RIGHT — the evidence
        ============================================================ */}
        <main className="pt-16 lg:w-[56%] lg:py-24">
          {/* ---------------- About ---------------- */}
          <section id="about" className="mb-20 scroll-mt-16 lg:mb-28 lg:scroll-mt-24">
            <SectionHeading>About</SectionHeading>
            <div className="space-y-4 leading-relaxed text-[var(--text-muted)]">
              <p>
                I work where{" "}
                <span className="text-[var(--text)]">AI, security and backend systems</span>{" "}
                meet. I like building things that are smart and safe at the same
                time: models that know when they&apos;re unsure, deployment
                pipelines that refuse to break production, and APIs that keep
                every user&apos;s data isolated.
              </p>
              <p>
                On the AI side, my final-year project{" "}
                <span className="text-[var(--text)]">TME-Insight</span> analyses
                biopsy images for pathologists. It reaches 90.9% F1 on cancer-cell
                classification and is designed to step back and defer to a human
                when it isn&apos;t confident. I&apos;ve also shipped LLM products
                with real users (<span className="text-[var(--text)]">EverlearnAI</span>,{" "}
                <span className="text-[var(--text)]">DevPost AI</span>) and a RAG
                platform for ESG documents.
              </p>
              <p>
                On the security and infrastructure side, I&apos;m a{" "}
                <span className="text-[var(--text)]">Certified Ethical Hacker</span>.
                With my team I built{" "}
                <span className="text-[var(--text)]">Strata</span>, a self-hosted
                deployment platform on AWS EC2 that scans repos for leaked
                secrets, health-checks every release and rolls back automatically.
              </p>
              <p>
                Professionally I&apos;ve built Kafka-based fintech services at{" "}
                <span className="text-[var(--text)]">VaultsPay</span> (Dubai,
                remote) and Node.js APIs at CodeCrafters and QuantaByte. I finish
                my BS in Computer Science at Bahria University in January 2027 and
                I&apos;m looking for roles in{" "}
                <span className="text-[var(--text)]">
                  AI engineering, security, or backend &amp; cloud infrastructure
                </span>
                .
              </p>
            </div>
          </section>

          {/* ---------------- Experience ---------------- */}
          <section id="experience" className="mb-20 scroll-mt-16 lg:mb-28 lg:scroll-mt-24">
            <SectionHeading>Experience</SectionHeading>
            <ol className="space-y-3">
              {EXPERIENCE.map((exp) => (
                <li
                  key={exp.company + exp.period}
                  className="group relative grid gap-2 rounded-lg p-0 transition-colors sm:grid-cols-8 sm:gap-6 lg:-mx-4 lg:p-4 lg:hover:bg-[var(--surface)]"
                >
                  <div className="pt-0.5 font-mono text-xs uppercase tracking-wide text-[var(--text-faint)] sm:col-span-2">
                    {exp.period}
                  </div>
                  <div className="sm:col-span-6">
                    <h3 className="font-medium leading-snug text-[var(--text)]">
                      {exp.role} ·{" "}
                      {exp.url ? (
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-baseline gap-0.5 hover:text-[var(--accent)]"
                        >
                          {exp.company}
                          <ArrowUpRight className="h-3.5 w-3.5 translate-y-0.5" />
                        </a>
                      ) : (
                        exp.company
                      )}
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--text-faint)]">{exp.location}</p>
                    <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {exp.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <Tags items={exp.tech} />
                  </div>
                </li>
              ))}
            </ol>

            <a
              href={PROFILE.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-1 font-medium text-[var(--text)]"
            >
              <span className="border-b border-transparent transition-colors group-hover:border-[var(--accent)]">
                View full résumé
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </section>

          {/* ---------------- Projects ---------------- */}
          <section id="projects" className="mb-20 scroll-mt-16 lg:mb-28 lg:scroll-mt-24">
            <SectionHeading>Projects</SectionHeading>
            <ul className="space-y-10 lg:space-y-3">
              {PROJECTS.map((p) => (
                <li
                  key={p.id}
                  className="group relative grid gap-4 transition-colors sm:grid-cols-8 sm:gap-6 lg:-mx-4 lg:rounded-lg lg:p-4 lg:hover:bg-[var(--surface)]"
                >
                  <div className="order-2 sm:order-1 sm:col-span-3">
                    <ProjectThumb project={p} />
                  </div>

                  <div className="order-1 sm:order-2 sm:col-span-5">
                    <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                      {p.focus.join(" · ")}
                    </p>
                    <h3 className="font-medium leading-snug text-[var(--text)]">
                      {p.title}{" "}
                      <span className="font-normal text-[var(--text-muted)]">
                        · {p.subtitle}
                      </span>
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-[var(--text-faint)]">
                      {p.status} · {p.year}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {p.summary}
                    </p>
                    <ul className="mt-2 space-y-1 text-sm leading-relaxed text-[var(--text-muted)]">
                      {p.highlights.slice(0, 3).map((h) => (
                        <li key={h} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text-faint)]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <Tags items={p.tech} />
                    <ProjectLinks links={p.links} />
                  </div>
                </li>
              ))}
            </ul>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-1 font-medium text-[var(--text)]"
            >
              <span className="border-b border-transparent transition-colors group-hover:border-[var(--accent)]">
                More on GitHub
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </section>

          {/* ---------------- Skills ---------------- */}
          <section id="skills" className="mb-20 scroll-mt-16 lg:mb-28 lg:scroll-mt-24">
            <SectionHeading>Skills</SectionHeading>
            <dl className="divide-y divide-[var(--border)]">
              {SKILLS.map((row) => (
                <div key={row.group} className="grid gap-1 py-3 sm:grid-cols-8 sm:gap-6">
                  <dt className="text-sm font-medium text-[var(--text)] sm:col-span-3">
                    {row.group}
                  </dt>
                  <dd className="text-sm leading-relaxed text-[var(--text-muted)] sm:col-span-5">
                    {row.items.join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ---------------- Education & Certifications ---------------- */}
          <section id="education" className="mb-20 scroll-mt-16 lg:mb-24 lg:scroll-mt-24">
            <SectionHeading>Education</SectionHeading>
            <div className="grid gap-2 sm:grid-cols-8 sm:gap-6">
              <div className="pt-0.5 font-mono text-xs uppercase tracking-wide text-[var(--text-faint)] sm:col-span-2">
                2022 — 2027
              </div>
              <div className="sm:col-span-6">
                <h3 className="font-medium text-[var(--text)]">
                  {EDUCATION.degree} · {EDUCATION.institution}
                </h3>
                <p className="mt-0.5 text-sm text-[var(--text-faint)]">
                  Expected graduation: January 2027
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  Final-year project: TME-Insight, a decision-support system for
                  pathologists analysing H&amp;E biopsy images (team of 2).
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  <span className="text-[var(--text)]">Relevant coursework:</span>{" "}
                  {EDUCATION.coursework.join(", ")}
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-2 sm:grid-cols-8 sm:gap-6">
              <div className="pt-0.5 font-mono text-xs uppercase tracking-wide text-[var(--text-faint)] sm:col-span-2">
                Certified
              </div>
              <div className="sm:col-span-6">
                <h3 className="font-medium text-[var(--text)]">
                  Certified Ethical Hacker (CEH) · EC-Council
                </h3>
                <ul className="mt-2 space-y-1 text-sm text-[var(--text-muted)]">
                  <li>VS Code extensions with 10,000+ installs</li>
                  <li>1M+ views on engineering content (@zubified)</li>
                  <li>Open-source packages published on GitHub</li>
                </ul>
              </div>
            </div>
          </section>

          {/* ---------------- Contact / footer ---------------- */}
          <footer className="border-t border-[var(--border)] pb-16 pt-10 text-sm text-[var(--text-muted)]">
            <p className="text-[var(--text)]">
              Hiring for a backend or full-stack role? I&apos;d love to hear
              about it.
            </p>
            <p className="mt-1">
              Email me at{" "}
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-medium text-[var(--text)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent)]"
              >
                {PROFILE.email}
              </a>{" "}
              or reach out on{" "}
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--text)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent)]"
              >
                LinkedIn
              </a>
              .
            </p>
            <p className="mt-8 font-mono text-xs text-[var(--text-faint)]">
              © {new Date().getFullYear()} Muhammad Zubair · Built with Next.js
              &amp; Tailwind CSS
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
