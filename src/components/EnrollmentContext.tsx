"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Enrolled } from "@/lib/courses";

const STORAGE_KEY = "courseload:enrolled:v3";

interface EnrollmentContextValue {
  enrolled: Enrolled;
  setEnrollment: (
    code: string,
    units: number,
    isEnrolled: boolean
  ) => void;
  clearEnrollment: () => void;
  loadEnrollment: (next: Enrolled) => void;
}

const EnrollmentContext = createContext<EnrollmentContextValue | null>(null);

function readStored(): Enrolled | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};

    const valid: Enrolled = {};
    for (const [code, units] of Object.entries(parsed)) {
      if (typeof units === "number" && Number.isFinite(units) && units > 0) {
        valid[code] = units;
      }
    }
    return valid;
  } catch {
    return {};
  }
}

export function EnrollmentProvider({ children }: { children: React.ReactNode }) {
  const [enrolled, setEnrolled] = useState<Enrolled>({});

  // Read browser-only storage after hydration, never during render.
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const stored = readStored();
      if (stored) setEnrolled(stored);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const commit = useCallback((next: Enrolled) => {
    setEnrolled(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage can be unavailable in private mode; planning still works.
    }
  }, []);

  const setEnrollment = useCallback(
    (code: string, units: number, isEnrolled: boolean) => {
      const next = { ...enrolled };
      if (isEnrolled) {
        next[code] = units;
      } else {
        delete next[code];
      }
      commit(next);
    },
    [enrolled, commit]
  );

  const clearEnrollment = useCallback(() => commit({}), [commit]);
  const loadEnrollment = useCallback(
    (next: Enrolled) => commit(next),
    [commit]
  );

  const value = useMemo(
    () => ({ enrolled, setEnrollment, clearEnrollment, loadEnrollment }),
    [enrolled, setEnrollment, clearEnrollment, loadEnrollment]
  );

  return (
    <EnrollmentContext.Provider value={value}>
      {children}
    </EnrollmentContext.Provider>
  );
}

export function useEnrollment() {
  const context = useContext(EnrollmentContext);
  if (!context) {
    throw new Error("useEnrollment must be used inside EnrollmentProvider");
  }
  return context;
}