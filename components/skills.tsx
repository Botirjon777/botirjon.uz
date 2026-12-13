"use client";

import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import OnwardLinks from "@/components/onward-links";
import PageHeader from "@/components/page-header";
import { socials } from "@/data/socials";
import { useI18n } from "@/i18n/provider";
import { useReveal } from "@/hooks/use-reveal";

type Where = "bronit" | "zukkolar" | "experience" | "education" | "blog";

/** Each group of tools, and the pages that show where it was used. */
const CATEGORIES = [
  {
    key: "frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML & CSS", "Tailwind CSS", "MUI", "Three.js"],
    where: ["bronit", "zukkolar", "experience"],
  },
  {
    key: "backend",
    skills: ["Node.js", "Express.js", "Python", "FastAPI", "Django", "REST APIs"],
    where: ["bronit", "experience", "blog"],
  },
  {
    key: "database",
    skills: ["PostgreSQL", "MongoDB", "SQLite", "OpenSearch", "Drizzle ORM", "Prisma ORM", "TypeORM", "Mongoose"],
    where: ["bronit", "zukkolar", "experience"],
  },
  {
    key: "ai",
    skills: ["PyTorch", "TensorFlow", "OpenAI API", "face-api.js", "DeepFace", "ONNX", "LLMs"],
    where: ["bronit", "experience", "education"],
  },
  {
    key: "devops",
    skills: ["Git", "GitHub Actions", "Docker", "AWS", "Linux", "ESLint"],
    where: ["bronit", "zukkolar", "blog"],
  },
  {
    key: "other",
    skills: ["Telegram Bot API", "Flutter", "Facebook Graph API", "MobileNetV2", "Figma"],
    where: ["bronit", "zukkolar", "blog"],
  },
] as const satisfies readonly { key: string; skills: readonly string[]; where: readonly Where[] }[];

const WHERE_PATH: Record<Where, string> = {
  bronit: "/projects",
  zukkolar: "/projects#zukkolar",
  experience: "/experience",
  education: "/education",
  blog: "/blog",
};

const SkillsComponent = () => {
  useReveal();
  const { t, href } = useI18n();
  const s = t.skills;
  const nav = t.common.nav;

  const whereLabel: Record<Where, string> = {
    bronit: "Bronit",
    zukkolar: "Zukkolar",
    experience: nav.experience,
    education: nav.education,
    blog: nav.blog,
  };

  return (
    <div className="min-h-screen py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <PageHeader eyebrow={s.eyebrow} title={s.title}>
          <p className="max-w-2xl text-lg leading-relaxed text-paper/70">{s.intro}</p>
        </PageHeader>

        <div className="border-t border-line">
          {CATEGORIES.map(({ key, skills, where }, i) => (
            <section
              key={key}
              className="animate-fade-in-up grid gap-6 border-b border-line py-10 md:grid-cols-[14rem_1fr] md:gap-12"
              style={{ animationDelay: `${0.15 + i * 0.06}s` }}
            >
              <div className="flex items-baseline justify-between gap-4 md:block">
                <span className="font-mono text-[12px] text-flame">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="font-display text-3xl text-paper md:mt-3">{s.categories[key]}</h2>
              </div>
              <div>
                <ul className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li key={skill} className="tag">
                      {skill}
                    </li>
                  ))}
                </ul>
                <p className="eyebrow mb-3 mt-8">{s.usedTitle}</p>
                <p className="max-w-2xl leading-relaxed text-paper/70">{s.used[key]}</p>
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {where.map((w) => (
                    <li key={w}>
                      <Link
                        href={href(WHERE_PATH[w])}
                        className="eyebrow group -my-2 inline-flex items-center gap-2 py-2 transition-colors hover:text-flame"
                      >
                        {whereLabel[w]}
                        <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>

        <section className="reveal grid gap-6 border-b border-line py-10 md:grid-cols-[14rem_1fr] md:gap-12">
          <p className="eyebrow">{s.githubTitle}</p>
          <div>
            <p className="max-w-2xl leading-relaxed text-paper/70">{s.githubText}</p>
            <a
              href={socials.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost group mt-6"
            >
              github.com/{socials.github.handle}
              <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </section>

        <div className="mt-24">
          <OnwardLinks
            eyebrow={s.nextEyebrow}
            links={[
              { to: "/projects", label: nav.work, text: s.next.projects },
              { to: "/experience", label: nav.experience, text: s.next.experience },
              { to: "/education", label: nav.education, text: s.next.education },
            ]}
          />
        </div>
      </div>
    </div>
  );
};

export default SkillsComponent;
