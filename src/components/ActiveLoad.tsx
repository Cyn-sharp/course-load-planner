"use client";

import { useEffect, useRef, useState } from "react";
import {
  MAX_UNITS,
  MIN_UNITS,
  statusCopy,
  type Course,
  type Enrolled,
  type LoadStatus,
} from "@/lib/courses";
import {
  AlertTriangle,
  Check,
  CheckCircle,
  Gauge,
  Info,
  Layers,
  RotateCcw,
  Sparkles,
  X,
} from "@/components/icons";

const statusStyles: Record<
  LoadStatus,
  { pill: string; icon: typeof Info; ring: [string, string] }
> = {
  empty: {
    pill: "border-[#d8cebd] bg-paper text-muted",
    icon: Info,
    ring: ["#a8a29e", "#78716c"],
  },
  light: {
    pill: "border-[#e7cd9b] bg-[#fbf1dc] text-[#8f610f]",
    icon: Gauge,
    ring: ["#e9a23b", "#d97706"],
  },
  balanced: {
    pill: "border-[#b8c7aa] bg-[#e9efe2] text-[#41603a]",
    icon: CheckCircle,
    ring: ["#557050", "#8aa273"],
  },
  over: {
    pill: "border-[#e2a89c] bg-[#fbe9e1] text-[#9c3b2a]",
    icon: AlertTriangle,
    ring: ["#d94f1e", "#b91c1c"],
  },
};

const accentDot: Record<Course["accent"], string> = {
  terracotta: "bg-[#d94f1e]",
  ochre: "bg-[#d9962b]",
  sage: "bg-[#557050]",
  clay: "bg-[#a8543c]",
};

function useAnimatedNumber(value: number, duration = 550) {
  const [display, setDisplay] = useState(value);
  const currentRef = useRef(value);

  useEffect(() => {
    const from = currentRef.current;
    if (from === value) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = reduceMotion ? 1 : Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(from + (value - from) * eased);
      currentRef.current = next;
      setDisplay(next);
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return display;
}

interface ActiveLoadProps {
  courses: Course[];
  enrolled: Enrolled;
  totalUnits: number;
  status: LoadStatus;
  onDrop: (code: string) => void;
  onClear: () => void;
}

export default function ActiveLoad({
  courses,
  enrolled,
  totalUnits,
  status,
  onDrop,
  onClear,
}: ActiveLoadProps) {
  const animatedUnits = useAnimatedNumber(totalUnits);
  const courseCount = Object.keys(enrolled).length;
  const percent = Math.min((totalUnits / MAX_UNITS) * 100, 100);
  const isOver = status === "over";
  const copy = statusCopy[status];
  const StatusIcon = statusStyles[status].icon;
  const [ringFrom, ringTo] = statusStyles[status].ring;

  const enrolledCourses = courses.filter(
    (course) => enrolled[course.code] !== undefined
  );

  const size = 184;
  const stroke = 12;
  const radius = (size - stroke) / 2;

  return (
    <aside
      aria-label="Active course load"
      style={{ "--delay": "220ms" } as React.CSSProperties}
      className="surface animate-fade-up order-first mx-auto w-full max-w-2xl rounded-2xl p-5 sm:p-6 xl:sticky xl:top-24 xl:order-none xl:max-w-none"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand">
            Study load
          </p>
          <h2 className="mt-1 font-display text-xl font-semibold tracking-tight text-ink">
            Your active load
          </h2>
        </div>
        {courseCount > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-medium text-muted transition hover:border-[#c98a7d] hover:bg-[#fbe9e1] hover:text-[#9c3b2a] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <RotateCcw className="size-3.5" />
            Reset
          </button>
        )}
      </div>

      <div className="relative mx-auto mt-5 grid size-44 place-items-center">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="absolute inset-0 size-full -rotate-90"
          role="progressbar"
          aria-label="Total enrolled units"
          aria-valuemin={0}
          aria-valuemax={MAX_UNITS}
          aria-valuenow={totalUnits}
        >
          <defs>
            <linearGradient id="load-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={ringFrom} />
              <stop offset="100%" stopColor={ringTo} />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#e7ddcb"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="url(#load-ring)"
            strokeWidth={stroke}
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={100 - percent}
            className="transition-[stroke-dashoffset] duration-700 ease-out"
          />
        </svg>
        <div className="text-center">
          <p
            className={`font-display text-5xl font-semibold leading-none tracking-tight ${
              isOver ? "text-[#b91c1c]" : "text-ink"
            }`}
          >
            {animatedUnits}
          </p>
          <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            / {MAX_UNITS} units
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col items-center" aria-live="polite">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[status].pill}`}
        >
          <StatusIcon className="size-3.5" />
          {copy.label}
        </span>
        <p
          className={`mt-2 text-center text-sm ${
            isOver ? "text-[#b91c1c]" : "text-muted"
          }`}
        >
          {copy.message}
        </p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-line bg-paper p-3.5">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            Courses
          </p>
          <p className="mt-1 font-display text-2xl font-semibold text-ink">
            {courseCount}
            <span className="text-sm font-medium text-muted">
              {" "}
              / {courses.length}
            </span>
          </p>
        </div>
        <div className="rounded-xl border border-line bg-paper p-3.5">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            {isOver ? "Over by" : "Units left"}
          </p>
          <p
            className={`mt-1 font-display text-2xl font-semibold ${
              isOver ? "text-[#b91c1c]" : "text-ink"
            }`}
          >
            {isOver ? totalUnits - MAX_UNITS : MAX_UNITS - totalUnits}
          </p>
        </div>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
          Enrolled courses
        </p>
        {enrolledCourses.length === 0 ? (
          <div className="grid place-items-center gap-2 rounded-xl border border-dashed border-[#d8cebd] bg-paper px-4 py-6 text-center">
            <Layers className="size-5 text-[#b3a48d]" />
            <p className="text-sm text-muted">
              No courses yet. Enroll from the list to build your load.
            </p>
          </div>
        ) : (
          <ul className="space-y-2">
            {enrolledCourses.map((course) => (
              <li
                key={course.id}
                className="animate-fade-in flex items-center gap-3 rounded-xl border border-line bg-paper px-3 py-2.5"
              >
                <span
                  aria-hidden="true"
                  className={`size-2 shrink-0 rounded-full ${accentDot[course.accent]}`}
                />
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9a8a74]">
                    {course.code}
                  </p>
                  <p className="truncate text-xs text-[#4c4339]">
                    {course.title}
                  </p>
                </div>
                <span className="font-mono text-xs text-muted">
                  {course.units}u
                </span>
                <button
                  type="button"
                  onClick={() => onDrop(course.code)}
                  aria-label={`Drop ${course.code}`}
                  className="grid size-10 shrink-0 place-items-center rounded-lg text-[#a89a86] transition hover:bg-[#fbe9e1] hover:text-[#b91c1c] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:size-8"
                >
                  <X className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#ecd3a3] bg-[#fbf1dc] p-3.5">
        <Sparkles className="mt-0.5 size-4 shrink-0 text-[#a86f0c]" />
        <p className="text-xs leading-relaxed text-[#7a5a1a]">
          The sweet spot is {MIN_UNITS}–{MAX_UNITS} units. Your load is saved
          automatically on this device.
        </p>
      </div>

      {status === "balanced" && (
        <p className="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-[#41603a]">
          <Check className="size-3.5" strokeWidth={2.6} />
          Ready for enrollment
        </p>
      )}
    </aside>
  );
}