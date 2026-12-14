import Sidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import ActivityItem from "@/components/dashboard/ActivityItem";
import LessonCard from "@/components/dashboard/LessonCard";
import CourseCard from "@/components/CourseCard";
import { activities, enrolledCourses, navItems, notifications, stats, student, upcomingLessons } from "@/data/mockData";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-ink text-paper lg:flex">
      <Sidebar items={navItems} student={student} />
      <main className="min-w-0 flex-1 space-y-10 p-4 sm:p-8">
        <DashboardHeader student={student} notifications={notifications} />
        <section className="grid divide-y divide-line rounded-md border border-line bg-panel sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <StatCard label="Total courses" value={stats.totalCourses} />
          <StatCard label="Completed" value={stats.completedCourses} />
          <StatCard label="Learning hours" value={stats.learningHours} unit="hrs" />
        </section>
        <section id="courses">
          <h2 className="mb-4 font-display text-lg font-semibold">My courses</h2>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {enrolledCourses.map((course) => <CourseCard key={course.id} {...course} />)}
          </div>
        </section>
        <div className="grid gap-10 xl:grid-cols-2">
          <section>
            <h2 className="font-display text-lg font-semibold">Recent activity</h2>
            <ul className="mt-2 divide-y divide-line">
              {activities.map((activity) => <ActivityItem key={activity.id} {...activity} />)}
            </ul>
          </section>
          <section>
            <h2 className="font-display text-lg font-semibold">Upcoming lessons <span className="text-sm font-normal text-mute">(tick when done)</span></h2>
            <ul className="mt-2 divide-y divide-line">
              {upcomingLessons.map((lesson) => <LessonCard key={lesson.id} {...lesson} />)}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
