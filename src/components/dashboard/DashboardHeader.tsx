import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import NotificationsMenu from "@/components/dashboard/NotificationsMenu";
import type { Notification, Student } from "@/types";

interface DashboardHeaderProps { student: Student; notifications: Notification[] }

export default function DashboardHeader({ student, notifications }: DashboardHeaderProps) {
  const initials = student.name.split(" ").map((part) => part[0]).join("");
  return (
    <header className="flex items-start justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">Welcome back, {student.name.split(" ")[0]}</h1>
        <p className="mt-1 text-mute">You have 3 lessons scheduled this week. Pick up where you left off.</p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <NotificationsMenu items={notifications} />
        <Avatar className="sm:hidden"><AvatarFallback className="bg-brand text-white">{initials}</AvatarFallback></Avatar>
      </div>
    </header>
  );
}
