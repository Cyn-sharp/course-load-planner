"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  MAX_UNITS,
  MIN_UNITS,
  currentLoad,
  getStatus,
  type Course,
  type Enrolled,
} from "@/lib/courses";
import CourseCard from "@/components/CourseCard";
import ActiveLoad from "@/components/ActiveLoad";
import Confetti from "@/components/Confetti";
import { CheckCircle, RotateCcw, X } from "@/components/icons";

const STORAGE_KEY = "courseload:enrolled:v2";

type ToastKind = "add" | "drop" | "clear";

interface Toast {
  id: number;
  kind: ToastKind;
  code?: string;
  title?: string;
}

function readStored(validCodes: Set<string>): Enrolled | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};

    const valid: Enrolled = {};
    for (const [code, units] of Object.entries(parsed)) {
      if (
        validCodes.has(code) &&
        typeof units === "number" &&
        Number.isFinite(units) &&
        units > 0
      ) {
        valid[code] = units;
      }
    }
    return valid;
  } catch {
    return {};
  }
}

export default function Planner({ courses }: { courses: Course[] }) {
  const [enrolled, setEnrolled] = useState<Enrolled>(currentLoad);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [confettiFire, setConfettiFire] = useState(0);

  const interacted = useRef(false);
  const previousTotal = useRef(0);

  // Read browser-only storage after hydration, never during render. A saved
  // plan wins; first-time visitors start from the current study load.
  useEffect(() => {
    const validCodes = new Set(courses.map((course) => course.code));
    const raf = requestAnimationFrame(() => {
      const stored = readStored(validCodes);
      if (stored) setEnrolled(stored);
    });
    return () => cancelAnimationFrame(raf);
  }, [courses]);

  const commit = useCallback((next: Enrolled) => {
    setEnrolled(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage can be unavailable in private mode; planning still works.
    }
  }, []);

  const totalUnits = useMemo(
    () => Object.values(enrolled).reduce((sum, units) => sum + units, 0),
    [enrolled]
  );
  const status = getStatus(totalUnits);

  useEffect(() => {
    const wasBalanced =
      previousTotal.current >= MIN_UNITS &&
      previousTotal.current <= MAX_UNITS;
    const isBalanced =
      totalUnits >= MIN_UNITS && totalUnits <= MAX_UNITS;

    if (interacted.current && !wasBalanced && isBalanced) {
      setConfettiFire((n) => n + 1);
    }
    previousTotal.current = totalUnits;
  }, [totalUnits]);

  const pushToast = useCallback((toast: Omit<Toast, "id">) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3000);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  function toggleCourse(course: Course) {
    interacted.current = true;
    const isEnrolled = enrolled[course.code] !== undefined;
    const next = { ...enrolled };

    if (isEnrolled) {
      delete next[course.code];
    } else {
      next[course.code] = course.units;
    }
    commit(next);

    pushToast({
      kind: isEnrolled ? "drop" : "add",
      code: course.code,
      title: course.title,
    });
  }

  function dropCourse(code: string) {
    interacted.current = true;
    const course = courses.find((item) => item.code === code);
    const next = { ...enrolled };
    delete next[code];
    commit(next);

    pushToast({ kind: "drop", code, title: course?.title });
  }

  function clearAll() {
    interacted.current = true;
    commit({});
    pushToast({ kind: "clear" });
  }

  const totalCatalogUnits = courses.reduce(
    (sum, course) => sum + course.units,
    0
  );

  return (
    <>
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_370px]">
        <section aria-label="Available courses" className="min-w-0">
          <div
            style={{ "--delay": "80ms" } as React.CSSProperties}
            className="animate-fade-up mb-4 flex flex-wrap items-end justify-between gap-2"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand">
                This term
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink">
                Your study load
              </h2>
            </div>
            <p className="text-sm text-muted">
              {courses.length} subjects · {totalCatalogUnits} listed units
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {courses.map((course, index) => (
              <CourseCard
                key={course.id}
                course={course}
                index={index}
                enrolled={enrolled[course.code] !== undefined}
                onToggle={toggleCourse}
              />
            ))}
          </div>
        </section>

        <ActiveLoad
          courses={courses}
          enrolled={enrolled}
          totalUnits={totalUnits}
          status={status}
          onDrop={dropCourse}
          onClear={clearAll}
        />
      </div>

      <Confetti fire={confettiFire} />

      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[70] flex justify-center px-4 sm:justify-end sm:px-6">
        <div className="flex w-full max-w-sm flex-col gap-2">
          {toasts.map((toast) => {
            const isAdd = toast.kind === "add";
            const isClear = toast.kind === "clear";

            return (
              <div
                key={toast.id}
                role="status"
                className="surface animate-toast-in pointer-events-auto flex items-center gap-3 rounded-2xl p-3.5"
              >
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-xl ${
                    isAdd
                      ? "bg-[#e4eddc] text-[#41603a]"
                      : isClear
                        ? "bg-[#fbf1dc] text-[#8f610f]"
                        : "bg-paper-deep text-muted"
                  }`}
                >
                  {isAdd ? (
                    <CheckCircle className="size-5" />
                  ) : isClear ? (
                    <RotateCcw className="size-4" />
                  ) : (
                    <X className="size-4" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink">
                    {isAdd
                      ? "Course added"
                      : isClear
                        ? "Load cleared"
                        : "Course dropped"}
                  </p>
                  <p className="truncate text-xs text-muted">
                    {isClear
                      ? "Your active load is empty."
                      : `${toast.code} · ${toast.title}`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => dismissToast(toast.id)}
                  aria-label="Dismiss notification"
                  className="grid size-9 shrink-0 place-items-center rounded-lg text-[#a89a86] transition hover:bg-paper-deep hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}