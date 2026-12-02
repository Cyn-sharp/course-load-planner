"use client";

import { useState } from "react";

interface CourseCardProps {
  code: string;
  title: string;
  units: number;
}

export default function CourseCard({ code, title, units }: CourseCardProps) {
  const [enrolled, setEnrolled] = useState(false);

  function handleClick() {
    const nextState = !enrolled;
    setEnrolled(nextState);

    // Let the Active Load badge know this course changed
    window.dispatchEvent(
      new CustomEvent("course-toggle", {
        detail: { code, units, enrolled: nextState },
      })
    );
  }

  return (
    <article
      className={`flex flex-col gap-4 rounded-xl border bg-white p-5 shadow-sm transition ${
        enrolled ? "border-navy border-l-4" : "border-slate-200"
      }`}
    >
      <div className="min-w-0">
        <p className="text-sm font-semibold text-navy">{code}</p>
        <h2 className="mt-1 break-words text-lg font-bold text-slate-900">
          {title}
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          {units} {units === 1 ? "unit" : "units"}
        </p>
      </div>

      <button
        type="button"
        onClick={handleClick}
        className={`min-h-11 w-full rounded-lg px-4 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
          enrolled
            ? "border-2 border-navy bg-white text-navy hover:bg-slate-100"
            : "bg-accent text-white hover:brightness-110"
        }`}
      >
        {enrolled ? "Enrolled (Click to Drop)" : "Enroll Now"}
      </button>
    </article>
  );
}