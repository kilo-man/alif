import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { Course } from "@/types";

// Shared by landing (no progress) and dashboard (with progress).
export default function CourseCard({ title, instructor, category, duration, level, icon: Icon, tone, progress }: Course) {
  return (
    <article className="flex flex-col overflow-hidden rounded-md border border-line bg-panel transition-colors hover:border-paper/30">
      <div className={`flex h-32 items-end justify-between p-4 ${tone}`}>
        <Icon className="h-8 w-8 text-white/90" strokeWidth={1.5} />
        <Badge variant="secondary" className="rounded-[3px] bg-ink/80 text-paper">{category}</Badge>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="font-display text-base font-semibold leading-snug text-paper">{title}</h3>
          <p className="mt-1 text-sm text-mute">{instructor}</p>
        </div>
        {progress === undefined ? (
          <p className="mt-auto flex items-center gap-3 text-sm text-mute">
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{duration}</span>
            <span className="text-line">|</span>
            <span>{level}</span>
          </p>
        ) : (
          <div className="mt-auto space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-mute">Continue learning</span>
              <span className="font-medium text-paper">{progress}%</span>
            </div>
            <Progress value={progress} className="h-1.5 bg-paper/10 [&>*]:bg-brand" />
          </div>
        )}
      </div>
    </article>
  );
}
