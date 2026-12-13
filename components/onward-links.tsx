"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { useI18n } from "@/i18n/provider";

export interface OnwardLink {
  /** Path without the locale, e.g. "/projects". */
  to: string;
  label: string;
  text: string;
}

/** A row of large links to the next pages worth reading. */
export default function OnwardLinks({ eyebrow, links }: { eyebrow: string; links: OnwardLink[] }) {
  const { href } = useI18n();

  return (
    <section className="reveal border-t border-line pt-10">
      <p className="eyebrow mb-8">{eyebrow}</p>
      <div className={`grid gap-px border border-line bg-line sm:grid-cols-2 ${links.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        {links.map(({ to, label, text }) => (
          <Link
            key={to}
            href={href(to)}
            className="group flex min-h-[160px] flex-col justify-between bg-black p-6 transition-colors duration-300 hover:bg-ink-3"
          >
            <span className="flex items-center justify-between gap-4">
              <span className="font-display text-3xl text-paper transition-colors group-hover:text-flame">{label}</span>
              <FiArrowRight className="h-5 w-5 shrink-0 text-mute transition-transform group-hover:translate-x-1 group-hover:text-flame" />
            </span>
            <span className="mt-6 text-sm leading-relaxed text-paper/60">{text}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
