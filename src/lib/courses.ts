export type CourseAccent = "terracotta" | "ochre" | "sage" | "clay";
export type CourseIcon =
  | "zap"
  | "code"
  | "sigma"
  | "calculator"
  | "lightbulb"
  | "chart"
  | "circuit";

export interface Course {
  id: string;
  code: string;
  title: string;
  units: number;
  description: string;
  schedule: string;
  tags: string[];
  accent: CourseAccent;
  icon: CourseIcon;
}

export const MIN_UNITS = 15;
export const MAX_UNITS = 24;

// 1st Semester, AY 2026–2027 · BSCPE 3 (from the CIT-U study load).
// Codes and schedules are transcribed from the portal screenshot.
export const courses: Course[] = [
  {
    id: "iee-2na",
    code: "IEE2NA",
    title: "Fundamentals of Electrical Circuits",
    units: 3,
    description:
      "Circuit laws, network theorems, and the behavior of resistive circuits with real sources.",
    schedule: "M/Th 9:00–10:30 AM",
    tags: ["Lecture", "Circuits"],
    accent: "terracotta",
    icon: "zap",
  },
  {
    id: "cpepeny",
    code: "CPEPENY",
    title: "Software Development 1",
    units: 3,
    description:
      "Plan, build, and test software from requirements to a working first release.",
    schedule: "Mon & Thu · afternoon",
    tags: ["Lecture + Lab", "Software"],
    accent: "ochre",
    icon: "code",
  },
  {
    id: "cpe-2r",
    code: "CPE2R",
    title: "Numerical Methods",
    units: 3,
    description:
      "Numerical solutions for roots, linear systems, interpolation, and integration.",
    schedule: "Wed 3:00–6:00 PM",
    tags: ["Lecture", "Computation"],
    accent: "sage",
    icon: "sigma",
  },
  {
    id: "cpe-2",
    code: "CPE2",
    title: "Advanced Engineering Mathematics for CPE",
    units: 3,
    description:
      "Advanced mathematics for modeling and solving computer engineering problems.",
    schedule: "M/Th 11:30 AM–1:30 PM",
    tags: ["Lecture", "Mathematics"],
    accent: "clay",
    icon: "calculator",
  },
  {
    id: "es-038",
    code: "ES038",
    title: "Technopreneurship",
    units: 1,
    description:
      "Spot opportunities, shape a business model, and pitch a technology venture.",
    schedule: "W/S 12:00–1:30 PM · Online",
    tags: ["Online", "Entrepreneurship"],
    accent: "terracotta",
    icon: "lightbulb",
  },
  {
    id: "es-0n",
    code: "ES0N",
    title: "Engineering Data Analysis",
    units: 1,
    description:
      "Practical statistics and data analysis for engineering decisions.",
    schedule: "W/S 7:30–9:00 AM · Online",
    tags: ["Online", "Data"],
    accent: "sage",
    icon: "chart",
  },
  {
    id: "ee-28a",
    code: "EE28A",
    title: "Fundamentals of Electrical Circuits · Lab",
    units: 1,
    description:
      "Hands-on measurement and verification of the laws behind electrical circuits.",
    schedule: "Tue 3:00–6:00 PM",
    tags: ["Laboratory", "Circuits"],
    accent: "ochre",
    icon: "circuit",
  },
];

export type Enrolled = Record<string, number>; // course code -> units

// The load shown on the portal: every subject above starts enrolled.
export const currentLoad: Enrolled = Object.fromEntries(
  courses.map((course) => [course.code, course.units])
);

export type LoadStatus = "empty" | "light" | "balanced" | "over";

export function getStatus(totalUnits: number): LoadStatus {
  if (totalUnits === 0) return "empty";
  if (totalUnits > MAX_UNITS) return "over";
  if (totalUnits < MIN_UNITS) return "light";
  return "balanced";
}

export const statusCopy: Record<
  LoadStatus,
  { label: string; message: string }
> = {
  empty: {
    label: "Empty",
    message: "No courses selected yet.",
  },
  light: {
    label: "Light load",
    message: "Light load. You can add more courses.",
  },
  balanced: {
    label: "Balanced",
    message: "Balanced load. You're good to go.",
  },
  over: {
    label: "Overloaded",
    message: `Over the ${MAX_UNITS}-unit limit. Drop a course.`,
  },
};