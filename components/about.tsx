"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { EmText } from "@/components/em";
import OnwardLinks from "@/components/onward-links";
import PageHeader from "@/components/page-header";
import { format } from "@/i18n/get-dictionary";
import { useI18n } from "@/i18n/provider";
import { useReveal } from "@/hooks/use-reveal";

const TECH = [
  "TypeScript",
  "JavaScript",
  "Python",
  "React",
  "Next.js",
  "Node.js",
  "FastAPI",
  "PostgreSQL",
  "MongoDB",
  "Drizzle",
  "Prisma",
  "Docker",
  "Three.js",
  "LLM",
];

const AboutComponent = () => {
  useReveal();
  const { t, href } = useI18n();
  const a = t.about;
  const nav = t.common.nav;

  // What he is building now: the two products, in their own words.
  const now = [
    { name: "Bronit", role: t.bronit.facts[0].value, text: t.bronit.summary, to: "/projects" },
    { name: "Zukkolar", role: t.zukkolar.facts[0].value, text: t.zukkolar.summary, to: "/projects#zukkolar" },
  ];

  const [years, setYears] = useState("3.9");
  useEffect(() => {
    const diff = Date.now() - new Date(2023, 0, 1).getTime();
    setYears((diff / (1000 * 60 * 60 * 24 * 365.25)).toFixed(1));
  }, []);

  return (
    <div className="min-h-screen py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <PageHeader eyebrow={a.eyebrow} title={a.title} />

        <div className="grid gap-16 md:grid-cols-[1fr_1.5fr]">
          <aside className="animate-fade-in-up delay-200">
            {/* Logo mark until there is a photo to put here. */}
            <div className="relative aspect-square w-full max-w-xs border border-line bg-ink-2 p-10">
              <Image src="/logos/logo.png" alt={t.common.name} fill className="object-contain p-12" />
              <span className="absolute -bottom-3 left-6 flex items-center gap-2 bg-flame px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.16em] text-black">
                <span className="h-1.5 w-1.5 rounded-full bg-black" />
                {a.available}
              </span>
            </div>

            <dl className="mt-12 max-w-xs border-t border-line">
              {[a.facts.location, format(a.facts.experience, { years }), a.facts.role].map((fact) => (
                <div key={fact} className="border-b border-line py-4 text-paper/80">
                  {fact}
                </div>
              ))}
            </dl>
          </aside>

          <div className="animate-fade-in-up delay-300">
            <div className="space-y-6 text-lg leading-relaxed text-paper/75">
              {a.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "font-display text-3xl leading-snug text-paper" : ""}>
                  {p}
                </p>
              ))}
            </div>

            <p className="eyebrow mb-5 mt-14">{a.techTitle}</p>
            <ul className="flex flex-wrap gap-2">
              {TECH.map((tech) => (
                <li key={tech} className="tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ═══ NOW ═══════════════════════════════════════════ */}
        <section className="mt-24 border-t border-line pt-10">
          <div className="reveal mb-10 grid gap-6 md:grid-cols-[1fr_1.5fr] md:items-end">
            <p className="eyebrow">{a.nowEyebrow}</p>
            <h2 className="display text-5xl sm:text-6xl">
              <EmText value={a.nowTitle} />
            </h2>
          </div>
          <div className="grid gap-px border border-line bg-line md:grid-cols-2">
            {now.map(({ name, role, text, to }, i) => (
              <article
                key={name}
                className="reveal flex flex-col justify-between bg-black p-8"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-4xl text-paper">{name}</h3>
                  <span className="eyebrow text-right">{role}</span>
                </div>
                <p className="mt-6 leading-relaxed text-paper/70">{text}</p>
                <Link
                  href={href(to)}
                  className="eyebrow group mt-8 inline-flex items-center gap-2 transition-colors hover:text-flame"
                >
                  {format(a.moreAbout, { name })}
                  <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* ═══ HOW I WORK ════════════════════════════════════ */}
        <section className="mt-24 border-t border-line pt-10">
          <div className="reveal mb-10 grid gap-6 md:grid-cols-[1fr_1.5fr] md:items-end">
            <p className="eyebrow">{a.principlesEyebrow}</p>
            <h2 className="display text-5xl sm:text-6xl">
              <EmText value={a.principlesTitle} />
            </h2>
          </div>
          <div className="grid border-t border-line md:grid-cols-2">
            {a.principles.map(({ title, text, post, postTitle }, i) => (
              <article
                key={title}
                className="reveal border-b border-line py-8 md:px-8 md:odd:border-r md:odd:pl-0"
                style={{ transitionDelay: `${(i % 2) * 0.08}s` }}
              >
                <p className="font-mono text-[12px] text-flame">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 font-display text-3xl text-paper">{title}</h3>
                <p className="mt-3 leading-relaxed text-paper/70">{text}</p>
                <Link
                  href={href(`/blog/${post}`)}
                  className="group mt-5 inline-flex items-center gap-2 text-sm text-paper/60 transition-colors hover:text-flame"
                >
                  <span className="eyebrow">{t.blog.readPost}</span>
                  <span>{postTitle}</span>
                  <FiArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* ═══ TIMELINE ══════════════════════════════════════ */}
        <section className="mt-24 border-t border-line pt-10">
          <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-6">{a.timelineEyebrow}</p>
              <h2 className="display text-5xl sm:text-6xl">
                <EmText value={a.timelineTitle} />
              </h2>
            </div>
            <Link
              href={href("/experience")}
              className="eyebrow group -my-2 inline-flex items-center gap-2 py-2 transition-colors hover:text-flame"
            >
              {a.timelineMore}
              <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <ol className="reveal border-t border-line">
            {t.experience.items.map(({ role, company, period }) => (
              <li
                key={company}
                className="grid gap-1 border-b border-line py-4 sm:grid-cols-[14rem_1fr_auto] sm:items-baseline sm:gap-8"
              >
                <span className="eyebrow">{period}</span>
                <span className="font-display text-2xl text-paper">{company}</span>
                <span className="text-sm text-paper/60">{role}</span>
              </li>
            ))}
            <li className="grid gap-1 border-b border-line py-4 sm:grid-cols-[14rem_1fr_auto] sm:items-baseline sm:gap-8">
              <span className="eyebrow">{t.education.period}</span>
              <Link href={href("/education")} className="font-display text-2xl text-paper transition-colors hover:text-flame">
                {t.education.university}
              </Link>
              <span className="text-sm text-paper/60">{t.education.degree}</span>
            </li>
          </ol>
        </section>

        <div className="mt-24">
          <OnwardLinks
            eyebrow={a.nextEyebrow}
            links={[
              { to: "/projects", label: nav.work, text: a.next.projects },
              { to: "/experience", label: nav.experience, text: a.next.experience },
              { to: "/blog", label: nav.blog, text: a.next.blog },
              { to: "/contact", label: nav.contact, text: a.next.contact },
            ]}
          />
        </div>
      </div>
    </div>
  );
};

export default AboutComponent;
