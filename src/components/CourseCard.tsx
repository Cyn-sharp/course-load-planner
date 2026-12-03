"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { CourseAccent, CourseIcon } from "@/lib/courses";
import { useEnrollment } from "@/components/EnrollmentContext";
import {
  Calculator,
  CalendarDays,
  ChartColumn,
  Check,
  CircuitBoard,
  Code2,
  Lightbulb,
  Plus,
  Sigma,
  Zap,
} from "@/components/icons";

const accentStyles: Record<
  CourseAccent,
  { icon: string; bar: string; wash: string }
> = {
  terracotta: {
    icon: "border-[#e7b7a3] bg-[#fbe9e1] text-[#b83a12]",
    bar: "bg-[#d94f1e]",
    wash: "bg-[#fbe9e1]",
  },
  ochre: {
    icon: "border-[#e7cd9b] bg-[#fbf1dc] text-[#8f610f]",
    bar: "bg-[#d9962b]",
    wash: "bg-[#fbf1dc]",
  },
  sage: {
    icon: "border-[#b8c7aa] bg-[#e9efe2] text-[#41603a]",
    bar: "bg-[#557050]",
    wash: "bg-[#e9efe2]",
  },
  clay: {
    icon: "border-[#dfb7a8] bg-[#f7e6df] text-[#8f4230]",
    bar: "bg-[#a8543c]",
    wash: "bg-[#f7e6df]",
  },
};

const iconMap: Record<CourseIcon, typeof Zap> = {
  zap: Zap,
  code: Code2,
  sigma: Sigma,
  calculator: Calculator,
  lightbulb: Lightbulb,
  chart: ChartColumn,
  circuit: CircuitBoard,
};

interface CourseCardProps {
  code: string;
  title: string;
  units: number;
  description: string;
  schedule: string;
  tags: string[];
  accent: CourseAccent;
  icon: CourseIcon;
  index: number;
}

export default function CourseCard({
  code,
  title,
  units,
  description,
  schedule,
  tags,
  accent,
  icon,
  index,
}: CourseCardProps) {
  const [enrolled, setEnrolled] = useState(false);
  const { enrolled: enrolledMap, setEnrollment } = useEnrollment();

  // Keep the card's own toggle in sync with bulk actions (reset / load).
  useEffect(() => {
    const isEnrolled = enrolledMap[code] !== undefined;
    const raf = requestAnimationFrame(() => setEnrolled(isEnrolled));
    return () => cancelAnimationFrame(raf);
  }, [enrolledMap, code]);

  function handleClick() {
    const next = !enrolled;
    setEnrolled(next);
    setEnrollment(code, units, next);
    window.dispatchEvent(
      new CustomEvent("course-toggle", {
        detail: { code, title, units, enrolled: next },
      })
    );
  }

  const accentStyle = accentStyles[accent];
  const Icon = iconMap[icon];

  return (
    <article
      style={{ "--delay": `${120 + index * 70}ms` } as CSSProperties}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 animate-fade-up transition duration-300 ${
        enrolled
          ? "border-[#9db38d] bg-[#f3f7ee] shadow-[0_22px_45px_-34px_rgba(65,96,58,0.6)]"
          : "border-line bg-card hover:-translate-y-1 hover:border-[#c9bba3] hover:shadow-[0_24px_50px_-34px_rgba(88,62,35,0.5)]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 ${accentStyle.bar} ${
          enrolled ? "opacity-100" : "opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        }`}
      />

      <div className="flex items-start justify-between gap-3">
        <span
          className={`grid size-11 shrink-0 place-items-center rounded-xl border ${accentStyle.icon}`}
        >
          <Icon className="size-5" />
        </span>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {enrolled && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#9db38d] bg-[#e4eddc] px-2.5 py-1 text-[11px] font-semibold text-[#41603a]">
              <Check className="size-3" strokeWidth={2.6} />
              Enrolled
            </span>
          )}
          <span className="rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[11px] font-medium text-muted">
            {units} {units === 1 ? "unit" : "units"}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
          {code}
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
        <span className="font-mono text-[10px] text-[#a89a86]">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h2 className="mt-2 font-display text-[1.35rem] font-semibold leading-snug tracking-tight text-ink">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {description}
      </p>

      <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#8a7a66]">
        <CalendarDays className="size-3.5 shrink-0" />
        {schedule}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-line bg-paper px-2 py-1 text-[11px] font-medium text-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-5">
        <button
          type="button"
          aria-pressed={enrolled}
          onClick={handleClick}
          className={`inline-flex min-h-11 w-full cursor-pointer select-none items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-paper active:scale-[0.98] ${
            enrolled
              ? "border border-[#9db38d] bg-[#e4eddc] text-[#41603a] hover:border-[#c98a7d] hover:bg-[#f7e3de] hover:text-[#9c3b2a]"
              : "bg-ink text-[#faf6ee] shadow-[0_12px_24px_-16px_rgba(34,29,24,0.8)] hover:bg-brand"
          }`}
        >
          {enrolled ? (
            <>
              <Check className="size-4 shrink-0" strokeWidth={2.4} />
              <span>Enrolled (Click to Drop)</span>
            </>
          ) : (
            <>
              <Plus className="size-4 shrink-0" strokeWidth={2.4} />
              <span>Enroll Now</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}