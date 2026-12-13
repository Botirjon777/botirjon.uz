"use client";

import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { EmText } from "@/components/em";
import { socials } from "@/data/socials";
import { useI18n } from "@/i18n/provider";
import { useReveal } from "@/hooks/use-reveal";

const channels = [
  socials.telegram,
  socials.instagram,
  socials.email,
  socials.channel,
  socials.youtube,
  socials.linkedin,
  socials.github,
];

/** Where each "what to write about" topic leads. */
const TOPIC_PATHS = ["/services", "/experience", "/blog"] as const;

const ContactComponent = () => {
  useReveal();
  const { t, href } = useI18n();
  const c = t.contact;
  const nav = t.common.nav;
  const topicLabels = [nav.services, nav.experience, nav.blog];

  return (
    <div className="min-h-screen py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <p className="eyebrow animate-fade-in-up mb-6">{t.contact.eyebrow}</p>
        <h1 className="display animate-fade-in-up delay-100 text-6xl sm:text-8xl">
          <EmText value={t.contact.title} />
        </h1>
        <p className="animate-fade-in-up delay-200 mt-8 max-w-lg text-lg leading-relaxed text-paper/70">
          {t.contact.intro}
        </p>

        <ul className="animate-fade-in-up delay-300 mt-16 border-t border-line">
          {channels.map(({ key, handle, href, icon: Icon }) => (
            <li key={key} className="border-b border-line">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-6 py-6"
              >
                <span className="flex items-center gap-4">
                  <Icon className="h-5 w-5 text-mute transition-colors group-hover:text-flame" />
                  <span className="eyebrow hidden w-40 shrink-0 sm:block">{t.contact.labels[key]}</span>
                </span>
                <span className="flex min-w-0 items-center gap-3">
                  <span className="truncate font-display text-2xl text-paper transition-colors group-hover:text-flame sm:text-4xl">
                    {handle}
                  </span>
                  <FiArrowUpRight className="h-5 w-5 shrink-0 text-mute transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-flame" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="animate-fade-in-up delay-300 grid gap-3 border-b border-line py-6 sm:grid-cols-[12.25rem_1fr] sm:gap-0">
          <p className="eyebrow">{c.whereEyebrow}</p>
          <p className="leading-relaxed text-paper/70">{c.whereText}</p>
        </div>

        {/* ═══ WHAT TO WRITE ABOUT ═══════════════════════════ */}
        <section className="mt-24">
          <p className="eyebrow reveal mb-8">{c.topicsEyebrow}</p>
          <div className="grid gap-px border border-line bg-line md:grid-cols-3">
            {c.topics.map(({ title, text }, i) => (
              <article
                key={title}
                className="reveal flex flex-col justify-between bg-black p-8"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div>
                  <span className="font-mono text-[12px] text-flame">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-6 font-display text-3xl text-paper">{title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-paper/70">{text}</p>
                </div>
                <Link
                  href={href(TOPIC_PATHS[i])}
                  className="eyebrow group mt-8 inline-flex items-center gap-2 transition-colors hover:text-flame"
                >
                  {topicLabels[i]}
                  <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* ═══ A GOOD FIRST MESSAGE ══════════════════════════ */}
        <section className="mt-24 border-t border-line pt-10">
          <div className="reveal grid gap-10 md:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="eyebrow mb-6">{c.briefEyebrow}</p>
              <h2 className="display text-5xl sm:text-6xl">
                <EmText value={c.briefTitle} />
              </h2>
            </div>
            <div>
              <p className="leading-relaxed text-paper/70">{c.briefIntro}</p>
              <ol className="mt-6 border-t border-line">
                {c.brief.map((item, i) => (
                  <li key={item} className="flex gap-4 border-b border-line py-4 text-paper/80">
                    <span className="font-mono text-[12px] leading-6 text-mute">{String(i + 1).padStart(2, "0")}</span>
                    {item}
                  </li>
                ))}
              </ol>
              <p className="mt-6 leading-relaxed text-paper/70">{t.services.pricingText}</p>
            </div>
          </div>
        </section>

        {/* ═══ SERVICES ══════════════════════════════════════ */}
        <section className="mt-24 border-t border-line pt-10">
          <div className="reveal mb-8 flex flex-wrap items-end justify-between gap-6">
            <p className="eyebrow">{c.servicesEyebrow}</p>
            <Link
              href={href("/services")}
              className="eyebrow group -my-2 inline-flex items-center gap-2 py-2 transition-colors hover:text-flame"
            >
              {nav.services}
              <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <ul className="reveal border-t border-line">
            {t.services.items.map(({ title, description }) => (
              <li key={title} className="border-b border-line">
                <Link
                  href={href("/services")}
                  className="group grid gap-2 py-6 md:grid-cols-[16rem_1fr_auto] md:items-baseline md:gap-10"
                >
                  <span className="font-display text-3xl text-paper transition-colors group-hover:text-flame">{title}</span>
                  <span className="text-sm leading-relaxed text-paper/60">{description}</span>
                  <FiArrowUpRight className="hidden h-5 w-5 text-mute transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-flame md:block" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default ContactComponent;
