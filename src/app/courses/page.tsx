import CourseCard from "@/components/CourseCard";
import ActiveLoad from "@/components/ActiveLoad";

// TODO: replace these with the four CIT-U CPE courses from the final slide
const courses = [
  { id: "cpe-101", code: "CPE 101", title: "Introduction to Computer Engineering", units: 3 },
  { id: "cpe-102", code: "CPE 102", title: "Programming Logic and Design", units: 3 },
  { id: "cpe-103", code: "CPE 103", title: "Data Structures and Algorithms", units: 4 },
  { id: "cpe-104", code: "CPE 104", title: "Digital Logic Design", units: 3 },
];

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-surface px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-navy sm:text-3xl">
            Course Load Planner
          </h1>
          <p className="mt-1 text-base text-slate-600">
            Enroll in the courses you plan to take this term.
          </p>
        </header>

        <ActiveLoad />

        <section className="grid gap-4 sm:grid-cols-2">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              code={course.code}
              title={course.title}
              units={course.units}
            />
          ))}
        </section>
      </div>
    </main>
  );
}