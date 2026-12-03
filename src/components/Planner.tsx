"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  MAX_UNITS,
  MIN_UNITS,
  currentLoad,
  getStatus,
  type Course,
} from "@/lib/courses";
import { useEnrollment } from "@/components/EnrollmentContext";
import ActiveLoad from "@/components/ActiveLoad";
import Confetti from "@/components/Confetti";
import {
  CheckCircle,
  RotateCcw,
  Sparkles,
  X,
} from "@/components/icons";

type ToastKind = "add" | "drop" | "clear" | "load";

interface Toast {
  id: number;
  kind: ToastKind;
  code?: string;
  title?: string;
}

interface ToggleDetail {
  code: string;
  title: string;
  units: number;
  enrolled: boolean;
}

export default function Planner({
  courses,
  children,
}: {
  courses: Course[];
  children: React.ReactNode;
}) {
  const { enrolled, setEnrollment, clearEnrollment, loadEnrollment } =
    useEnrollment();
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [confettiFire, setConfettiFire] = useState(0);

  const interacted = useRef(false);
  const previousTotal = useRef(0);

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

  // Cards own their toggle state; this event keeps the summary and toasts in
  // sync without lifting every card's Boolean into the page.
  useEffect(() => {
    function handleToggle(event: Event) {
      const { code, title, enrolled: isEnrolled } = (
        event as CustomEvent<ToggleDetail>
      ).detail;
      interacted.current = true;
      pushToast({
        kind: isEnrolled ? "add" : "drop",
        code,
        title,
      });
    }

    window.addEventListener("course-toggle", handleToggle);
    return () => window.removeEventListener("course-toggle", handleToggle);
  }, [pushToast]);

  function dropCourse(code: string) {
    const course = courses.find((item) => item.code === code);
    setEnrollment(code, 0, false);
    window.dispatchEvent(
      new CustomEvent<ToggleDetail>("course-toggle", {
        detail: {
          code,
          title: course?.title ?? code,
          units: 0,
          enrolled: false,
        },
      })
    );
  }

  function clearAll() {
    interacted.current = true;
    clearEnrollment();
    pushToast({ kind: "clear" });
  }

  function loadCurrent() {
    interacted.current = true;
    loadEnrollment(currentLoad);
    pushToast({ kind: "load" });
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
            className="animate-fade-up mb-4 flex flex-wrap items-end justify-between gap-3"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand">
                This term
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink">
                Your study load
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm text-muted">
                {courses.length} subjects · {totalCatalogUnits} listed units
              </p>
              <button
                type="button"
                onClick={loadCurrent}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-[#c9bba3] hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <RotateCcw className="size-3.5" />
                Load current load
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {children}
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
            const isLoad = toast.kind === "load";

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
                        : isLoad
                          ? "bg-[#fbe9e1] text-brand"
                          : "bg-paper-deep text-muted"
                  }`}
                >
                  {isAdd ? (
                    <CheckCircle className="size-5" />
                  ) : isClear ? (
                    <RotateCcw className="size-4" />
                  ) : isLoad ? (
                    <Sparkles className="size-4" />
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
                        : isLoad
                          ? "Current load loaded"
                          : "Course dropped"}
                  </p>
                  <p className="truncate text-xs text-muted">
                    {isClear
                      ? "Your active load is empty."
                      : isLoad
                        ? "All seven subjects are enrolled."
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