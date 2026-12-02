"use client";

import { useEffect, useState } from "react";

const MAX_UNITS = 24;
const MIN_UNITS = 15;

type Enrolled = Record<string, number>; // code -> units

interface ToggleDetail {
  code: string;
  units: number;
  enrolled: boolean;
}

export default function ActiveLoad() {
  const [enrolled, setEnrolled] = useState<Enrolled>({});

  // Listen for enroll/drop events from every CourseCard
  useEffect(() => {
    function handleToggle(event: Event) {
      const { code, units, enrolled: isEnrolled } = (
        event as CustomEvent<ToggleDetail>
      ).detail;

      setEnrolled((prev) => {
        const next = { ...prev };
        if (isEnrolled) {
          next[code] = units;
        } else {
          delete next[code];
        }
        return next;
      });
    }

    window.addEventListener("course-toggle", handleToggle);
    return () => window.removeEventListener("course-toggle", handleToggle);
  }, []);

  const totalUnits = Object.values(enrolled).reduce((sum, u) => sum + u, 0);
  const courseCount = Object.keys(enrolled).length;
  const percent = Math.min((totalUnits / MAX_UNITS) * 100, 100);
  const isOver = totalUnits > MAX_UNITS;

  const statusText =
    totalUnits === 0
      ? "No courses selected yet."
      : isOver
        ? `Over the ${MAX_UNITS}-unit limit. Drop a course.`
        : totalUnits < MIN_UNITS
          ? "Light load. You can add more courses."
          : "Balanced load. You're good to go.";

  return (
    <section
      aria-live="polite"
      className="mb-6 rounded-xl bg-white p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-sm font-medium text-slate-500">Active Load</p>
          <p className="text-3xl font-bold text-navy">
            {totalUnits}{" "}
            <span className="text-base font-semibold">
              / {MAX_UNITS} units
            </span>
          </p>
        </div>
        <p className="text-sm text-slate-600">
          {courseCount} {courseCount === 1 ? "course" : "courses"} enrolled
        </p>
      </div>

      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={MAX_UNITS}
        aria-valuenow={totalUnits}
        className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-200"
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            isOver ? "bg-accent" : "bg-navy"
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>

      <p
        className={`mt-3 text-sm font-medium ${
          isOver ? "text-accent" : "text-slate-600"
        }`}
      >
        {statusText}
      </p>
    </section>
  );
}