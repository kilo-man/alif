import { Award, BookOpen, CheckCircle2, FileUp } from "lucide-react";
import type { Activity } from "@/types";

const icons = { lesson: CheckCircle2, assignment: FileUp, course: BookOpen, milestone: Award };

export default function ActivityItem({ type, text, time }: Activity) {
  const Icon = icons[type];
  return (
    <li className="flex gap-3 py-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-hover" />
      <div>
        <p className="text-sm">{text}</p>
        <p className="text-xs text-mute">{time}</p>
      </div>
    </li>
  );
}
