"use client";

import Image from "next/image";
import { Briefcase, Calendar, CheckCircle2, ExternalLink, MapPin } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function WorkExperience() {
  useScrollReveal();
  const { t } = useLanguage();

  return (
    <section
      id="experience"
      className="relative border-b border-[var(--border)] bg-[var(--background)] py-16 lg:py-24 overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute right-0 top-12 h-[320px] w-[320px] rounded-full bg-[var(--accent)]/15 blur-[110px] pointer-events-none" />

      <div className="relative mx-auto w-full max-w-7xl px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 reveal">
          <p className="section-label">{t.experience.label}</p>
          <h2 className="section-title mt-2">{t.experience.title}</h2>
          <p className="section-desc">{t.experience.description}</p>
        </div>

        {/* Experience Cards */}
        <div className="flex flex-col gap-8">
          {t.experience.items.map((item, idx) => (
            <article
              key={idx}
              className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/45 backdrop-blur-sm transition-all duration-300 hover:border-[var(--accent-soft)] hover:shadow-xl hover:shadow-[var(--accent)]/10 reveal"
            >
              <div className="grid lg:grid-cols-[340px_1fr]">
                {/* Company Visual & Meta */}
                <div className="relative flex flex-col justify-between border-b border-[var(--border)] bg-[var(--surface)]/70 p-6 lg:border-b-0 lg:border-r">
                  <div>
                    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                      <Image
                        src="/images/experience/tk-engineering.jpg"
                        alt={item.company}
                        fill
                        unoptimized
                        sizes="(min-width: 1024px) 300px, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/80 via-transparent to-transparent" />
                      <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-[var(--accent-cyan)]/40 bg-[var(--background)]/85 px-3 py-1 text-xs font-semibold text-[var(--accent-cyan)] backdrop-blur-md">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                        {t.experience.statusActive}
                      </span>
                    </div>

                    <div className="mt-5">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                        <Briefcase size={14} />
                        <span>{item.role}</span>
                      </div>
                      <h3 className="mt-2 text-xl font-bold text-[var(--foreground)] leading-snug">
                        {item.company}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2 border-t border-[var(--border)] pt-4 text-sm text-[var(--muted)]">
                    <div className="flex items-center gap-2">
                      <Calendar size={15} className="text-[var(--accent-cyan)] shrink-0" />
                      <span className="font-medium text-[var(--foreground)]">{item.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={15} className="text-[var(--accent-cyan)] shrink-0" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                {/* Role Details */}
                <div className="p-6 lg:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <p className="text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                      {item.summary}
                    </p>

                    {/* Responsibilities */}
                    <ul className="mt-5 flex flex-col gap-3 list-none p-0 m-0">
                      {item.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--foreground)]">
                          <CheckCircle2
                            size={17}
                            className="mt-0.5 shrink-0 text-[var(--accent-cyan)]"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Products Tested */}
                    <div className="mt-6">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)] mb-3">
                        {item.projectsLabel}
                      </p>
                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {item.products.map((prod) => (
                          <div
                            key={prod.name}
                            className="rounded-xl border border-[var(--border)] bg-[var(--background)]/60 p-4 transition-colors hover:border-[var(--accent-cyan)]/60"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="text-sm font-semibold text-[var(--foreground)]">
                                {prod.name}
                              </h4>
                              <a
                                href={prod.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={prod.name}
                                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                              >
                                <ExternalLink size={14} />
                              </a>
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                              {prod.scope}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Tools */}
                  <div className="flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
                    {item.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--muted)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
