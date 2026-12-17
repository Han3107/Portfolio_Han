"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, TrendingUp } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/components/providers/LanguageProvider";

type ActivityLevel = "peak" | "high" | "moderate" | "low";

// Relative monthly intensity trend mapped from 2026 GitHub contribution heatmap (451 total)
const monthlyActivity: Array<{
  month: string;
  intensity: number;
  level: ActivityLevel;
}> = [
  { month: "Jan", intensity: 45, level: "moderate" },
  { month: "Feb", intensity: 14, level: "low" },
  { month: "Mar", intensity: 72, level: "high" },
  { month: "Apr", intensity: 85, level: "high" },
  { month: "May", intensity: 100, level: "peak" },
  { month: "Jun", intensity: 28, level: "low" },
  { month: "Jul", intensity: 10, level: "low" },
  { month: "Aug", intensity: 12, level: "low" },
  { month: "Sep", intensity: 18, level: "low" },
  { month: "Oct", intensity: 48, level: "moderate" },
  { month: "Nov", intensity: 82, level: "high" },
  { month: "Dec", intensity: 64, level: "moderate" },
];

const languageColors = [
  "#1C4D8D",
  "#4988C4",
  "#0F2854",
  "#7cb4e8",
  "#BDE8F5",
  "#3568a8",
];

const languages = [
  { name: "TypeScript", value: 44.36, color: languageColors[0] },
  { name: "Java", value: 19.08, color: languageColors[1] },
  { name: "C#", value: 12.75, color: languageColors[2] },
  { name: "CSS", value: 8.6, color: languageColors[3] },
  { name: "SCSS", value: 7.75, color: languageColors[4] },
  { name: "Less", value: 7.46, color: languageColors[5] },
];

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function MonthlyCommitChart() {
  const { t } = useLanguage();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const chartWidth = 960;
  const chartHeight = 230;
  const paddingX = 24;
  const topY = 42;
  const baselineY = 168;
  const maxValue = Math.max(...monthlyActivity.map((item) => item.intensity));
  const minValue = Math.min(...monthlyActivity.map((item) => item.intensity));
  const valueRange = Math.max(maxValue - minValue, 1);
  const peakIndex = monthlyActivity.findIndex((item) => item.intensity === maxValue);

  const points = monthlyActivity.map((item, index) => {
    const x =
      paddingX +
      (index / (monthlyActivity.length - 1)) * (chartWidth - paddingX * 2);
    const y =
      baselineY - ((item.intensity - minValue) / valueRange) * (baselineY - topY);

    return { ...item, x, y };
  });

  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  const activeIndex = hoveredIndex ?? peakIndex;
  const activePoint = points[activeIndex];

  const scrollToDetails = () => {
    document
      .getElementById("github-details")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="rounded-[8px] border border-[var(--border)] bg-[var(--github-card-bg)] p-6 shadow-sm reveal lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <TrendingUp size={22} className="text-[var(--foreground)]" />
          <h3 className="text-lg font-semibold text-[var(--foreground)] sm:text-xl">
            {t.github.chartTitle}
          </h3>
        </div>
        <span className="shrink-0 text-sm font-semibold text-[var(--muted)] sm:text-base">
          {t.github.chartPeriod}
        </span>
      </div>

      <div className="mt-6 overflow-x-auto">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="h-[260px] min-w-[760px] overflow-visible"
          role="img"
          aria-label={t.github.chartTitle}
        >
          <line
            x1={paddingX}
            y1={baselineY}
            x2={chartWidth - paddingX}
            y2={baselineY}
            stroke="var(--github-chart-axis)"
            strokeWidth="2"
          />
          <path
            d={linePath}
            fill="none"
            stroke="var(--accent)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="4"
          />
          {points.map((point, index) => {
            const isHighlighted = index === activeIndex;

            return (
              <g
                key={point.month}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={18}
                  fill="transparent"
                />
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={isHighlighted ? 8 : 4.5}
                  fill="var(--accent)"
                  stroke="var(--github-card-bg)"
                  strokeWidth={isHighlighted ? 4 : 2}
                />
                <text
                  x={point.x}
                  y={baselineY + 36}
                  textAnchor="middle"
                  className={
                    isHighlighted
                      ? "fill-[var(--foreground)] text-sm font-bold"
                      : "fill-[var(--muted)] text-sm font-semibold"
                  }
                >
                  {point.month}
                </text>
              </g>
            );
          })}
          <text
            x={activePoint.x}
            y={activePoint.y - 16}
            textAnchor="middle"
            className="fill-[var(--foreground)] text-sm font-bold"
          >
            {`${activePoint.month} · ${t.github.levels[activePoint.level]}`}
          </text>
        </svg>
      </div>

      <div className="mt-1 flex justify-end">
        <button
          type="button"
          onClick={scrollToDetails}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--foreground)] shadow-lg shadow-black/10 transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
          aria-label={t.github.scrollDetails}
        >
          <ArrowDown size={20} />
        </button>
      </div>
    </div>
  );
}

function LanguageLegend() {
  return (
    <div className="space-y-7">
      <div className="flex h-3 overflow-hidden rounded-full bg-[var(--surface-cream)]">
        {languages.map((language) => (
          <span
            key={language.name}
            className="h-full"
            style={{
              width: `${language.value}%`,
              backgroundColor: language.color,
            }}
          />
        ))}
      </div>

      <div className="grid gap-4 text-sm text-[var(--muted)] sm:grid-cols-2">
        {languages.map((language) => (
          <div key={language.name} className="flex items-center gap-2">
            <span
              className="h-3.5 w-3.5 rounded-full"
              style={{ backgroundColor: language.color }}
            />
            <span>
              {language.name} {language.value.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GitHubActivity() {
  useScrollReveal();
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--background)] py-16 lg:py-24">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute right-0 top-0 h-[360px] w-[360px] rounded-full bg-[var(--accent-warm)]/20 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto w-full max-w-7xl px-6">
        <div className="mb-8 flex items-center gap-3 reveal">
          <div className="flex h-11 w-11 items-end justify-center gap-1 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-2 shadow-sm">
            <span className="h-4 w-1.5 rounded-full bg-[#BDE8F5]" />
            <span className="h-7 w-1.5 rounded-full bg-[var(--accent)]" />
            <span className="h-5 w-1.5 rounded-full bg-[#4988C4]" />
          </div>
          <h2 className="text-3xl font-semibold text-[var(--foreground)]">
            {t.github.title}
          </h2>
        </div>

        <MonthlyCommitChart />

        <div id="github-details" className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-[8px] border border-[var(--border)] bg-[var(--surface)]/72 p-6 shadow-sm backdrop-blur-sm reveal lg:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-[8px] border border-[var(--border)] bg-[var(--surface-cream)]/60 p-6 text-center">
                <p className="text-4xl font-bold text-[var(--accent)]">451</p>
                <p className="mt-2 text-[var(--muted)]">
                  {t.github.contributionsLabel}
                </p>
              </div>
              <div className="rounded-[8px] border border-[var(--border)] bg-[var(--surface-cream)]/60 p-6 text-center">
                <p className="text-4xl font-bold text-[var(--accent-cyan)]">10+</p>
                <p className="mt-2 text-[var(--muted)]">{t.github.projectsLabel}</p>
              </div>
            </div>

            <div className="mt-10 text-center">
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
                {t.github.coreStackLabel}
              </p>
              <p className="mt-4 text-xl font-bold text-transparent bg-gradient-to-r from-[var(--accent)] via-[var(--accent-cyan)] to-[#1C4D8D] bg-clip-text">
                {t.github.coreStackValue}
              </p>
            </div>
          </div>

          <div className="rounded-[8px] border border-[var(--border)] bg-[var(--surface)]/72 p-6 shadow-sm backdrop-blur-sm reveal lg:p-10">
            <h3 className="mb-8 text-3xl font-semibold text-[var(--foreground)]">
              {t.github.languagesTitle}
            </h3>
            <LanguageLegend />
          </div>
        </div>

        <div className="mt-10 flex justify-center reveal">
          <a
            href="https://github.com/Han3107"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center gap-4 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-8 text-sm font-bold text-[var(--foreground)] no-underline shadow-sm transition hover:border-[var(--accent-cyan)] hover:bg-[var(--surface-cream)]"
          >
            <GithubIcon size={22} />
            {t.github.viewProfile}
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
