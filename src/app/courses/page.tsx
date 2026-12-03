import type { CSSProperties } from "react";
import Planner from "@/components/Planner";
import CourseCard from "@/components/CourseCard";
import { EnrollmentProvider } from "@/components/EnrollmentContext";
import { courses, MAX_UNITS, MIN_UNITS } from "@/lib/courses";
import {
  CalendarDays,
  Gauge,
  Layers,
  LogoMark,
  Sparkles,
} from "@/components/icons";

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-brand text-[#fff7ec] shadow-[0_10px_22px_-14px_rgba(184,58,18,0.9)]">
            <LogoMark className="size-6" />
          </span>
          <div>
            <p className="font-display text-xl font-semibold leading-none tracking-tight text-ink">
              CourseLoad
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase leading-none tracking-[0.28em] text-muted">
              Planner
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-xs font-medium text-muted sm:inline-flex">
            <Layers className="size-3.5 text-brand" />
            BSCPE — 3
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#b8c7aa] bg-[#e9efe2] px-2.5 py-1.5 text-[11px] font-semibold text-[#41603a] sm:hidden">
            <span className="size-1.5 animate-pulse-soft rounded-full bg-[#557050]" />
            AY 2026–27
          </span>
          <span className="hidden items-center gap-2 rounded-full border border-[#b8c7aa] bg-[#e9efe2] px-3.5 py-1.5 text-xs font-semibold text-[#41603a] sm:inline-flex">
            <span className="size-1.5 animate-pulse-soft rounded-full bg-[#557050]" />
            1st Semester · AY 2026–2027
          </span>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const chips = [
    { icon: Layers, label: `${courses.length} subjects this term` },
    { icon: Gauge, label: `${MIN_UNITS}–${MAX_UNITS} unit sweet spot` },
    { icon: CalendarDays, label: `${MAX_UNITS} unit ceiling` },
  ];

  return (
    <section className="animate-fade-up relative mb-10 overflow-hidden rounded-[28px] border border-line bg-gradient-to-br from-[#fbf3df] via-card to-[#f8e4d8] px-6 py-10 sm:px-10 sm:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 size-72 rounded-full bg-[#f2b66d]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 size-64 rounded-full bg-[#e68a6d]/20 blur-3xl"
      />

      <div className="relative max-w-xl xl:max-w-[34rem]">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#e7cd9b] bg-[#fbf1dc] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8f610f]">
          <Sparkles className="size-3.5" />
          1st Semester · AY 2026–2027
        </p>
        <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.04] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
          A clearer view of your{" "}
          <span className="marker italic text-brand">study load.</span>
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
          Seven subjects, one calm dashboard. Review your enrolled courses, try
          a lighter week, and keep every unit right where it should be.
        </p>

        <ul className="mt-7 flex flex-wrap gap-2.5">
          {chips.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card/80 px-3.5 py-2 text-xs font-medium text-[#4c4339]"
            >
              <Icon className="size-3.5 text-brand" />
              {label}
            </li>
          ))}
        </ul>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none relative mt-8 w-full max-w-[18rem] xl:absolute xl:right-12 xl:top-1/2 xl:mt-0 xl:w-64 xl:max-w-none xl:-translate-y-1/2"
      >
        <div className="ticket animate-float w-full max-w-64 rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5b3a24]">
              Study load
            </p>
            <span className="rounded-full border border-[#5b3a24]/30 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#5b3a24]">
              Official
            </span>
          </div>
          <p className="mt-4 font-display text-2xl font-semibold leading-tight text-[#2b1c12]">
            BSCPE — 3
          </p>
          <p className="mt-0.5 text-sm text-[#6b452e]">1st Semester</p>

          <div className="my-4 border-t border-dashed border-[#5b3a24]/35" />

          <div className="flex items-end justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6b452e]">
                Unit ceiling
              </p>
              <p className="font-display text-5xl font-semibold leading-none text-[#2b1c12]">
                {MAX_UNITS}
              </p>
            </div>
            <span className="-rotate-6 rounded-md border-2 border-[#41603a] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#41603a]">
              On track
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer
      style={{ "--delay": "400ms" } as CSSProperties}
      className="animate-fade-up mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row"
    >
      <p>CourseLoad Planner · Made for a calmer enrollment day.</p>
      <p className="inline-flex items-center gap-1.5">
        <Sparkles className="size-3.5 text-brand" />
        Your selections never leave this device.
      </p>
    </footer>
  );
}

export default function CoursesPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="app-bg" aria-hidden="true" />
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <Hero />
        <EnrollmentProvider>
          <Planner courses={courses}>
            {courses.map((course, index) => (
              <CourseCard
                key={course.id}
                code={course.code}
                title={course.title}
                units={course.units}
                description={course.description}
                schedule={course.schedule}
                tags={course.tags}
                accent={course.accent}
                icon={course.icon}
                index={index}
              />
            ))}
          </Planner>
        </EnrollmentProvider>
        <SiteFooter />
      </main>
    </div>
  );
}