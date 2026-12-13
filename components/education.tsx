"use client";

import { FiArrowUpRight } from "react-icons/fi";
import { EmText } from "@/components/em";
import OnwardLinks from "@/components/onward-links";
import PageHeader from "@/components/page-header";
import { socials } from "@/data/socials";
import { useI18n } from "@/i18n/provider";
import { useReveal } from "@/hooks/use-reveal";

const EducationComponent = () => {
  useReveal();
  const { t } = useI18n();
  const e = t.education;
  const nav = t.common.nav;

  return (
    <main className="min-h-screen py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <PageHeader eyebrow={e.eyebrow} title={e.title}>
          <p className="max-w-2xl text-lg leading-relaxed text-paper/70">{e.intro}</p>
        </PageHeader>

        <section className="animate-fade-in-up delay-200 grid gap-6 border-t border-line py-10 md:grid-cols-[14rem_1fr] md:gap-12">
          <div>
            <p className="eyebrow">{e.period}</p>
            <p className="mt-2 text-sm text-mute">{e.location}</p>
          </div>
          <div>
            <h2 className="font-display text-4xl text-paper sm:text-5xl">{e.university}</h2>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-flame">{e.degree}</p>

            <p className="eyebrow mb-5 mt-12">{e.coursesTitle}</p>
            <ul className="grid border-t border-line sm:grid-cols-2">
              {e.courses.map((course, i) => (
                <li key={course} className="flex gap-4 border-b border-line py-3 text-paper/80">
                  <span className="font-mono text-[11px] leading-6 text-mute">{String(i + 1).padStart(2, "0")}</span>
                  {course}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ═══ COURSES AT WORK ═══════════════════════════════ */}
        <section className="mt-16 border-t border-line pt-10">
          <div className="reveal mb-10 grid gap-6 md:grid-cols-[14rem_1fr] md:items-end md:gap-12">
            <p className="eyebrow">{e.appliedEyebrow}</p>
            <h2 className="display text-5xl sm:text-6xl">
              <EmText value={e.appliedTitle} />
            </h2>
          </div>
          <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {e.applied.map(({ course, text }, i) => (
              <article
                key={course}
                className="reveal bg-black p-8"
                style={{ transitionDelay: `${(i % 3) * 0.06}s` }}
              >
                <span className="font-mono text-[11px] text-flame">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-display text-2xl text-paper">{course}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/70">{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ═══ TEACHING + IN PUBLIC ══════════════════════════ */}
        <section className="reveal mt-16 grid gap-6 border-t border-line py-10 md:grid-cols-[14rem_1fr] md:gap-12">
          <p className="eyebrow">{e.teachingEyebrow}</p>
          <p className="max-w-2xl text-lg leading-relaxed text-paper/75">{e.teachingText}</p>
        </section>

        <section className="reveal grid gap-6 border-t border-line py-10 md:grid-cols-[14rem_1fr] md:gap-12">
          <p className="eyebrow">{e.publicEyebrow}</p>
          <ul className="border-t border-line">
            {e.repos.map(({ name, text }) => (
              <li key={name} className="border-b border-line">
                <a
                  href={`${socials.github.href}/${name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-6 py-6"
                >
                  <span>
                    <span className="block font-mono text-sm text-paper transition-colors group-hover:text-flame">
                      {socials.github.handle}/{name}
                    </span>
                    <span className="mt-2 block max-w-2xl leading-relaxed text-paper/70">{text}</span>
                  </span>
                  <FiArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-mute transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-flame" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-16">
          <OnwardLinks
            eyebrow={e.nextEyebrow}
            links={[
              { to: "/experience", label: nav.experience, text: e.next.experience },
              { to: "/skills", label: nav.skills, text: e.next.skills },
              { to: "/projects", label: nav.work, text: e.next.projects },
            ]}
          />
        </div>
      </div>
    </main>
  );
};

export default EducationComponent;
