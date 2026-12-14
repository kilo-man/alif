import { Check } from "lucide-react";
import type { Lesson } from "@/types";

// A real checkbox: the browser remembers ticked/unticked, Tailwind's `peer-checked` styles it.
export default function LessonCard({ title, course, day, month, time, done }: Lesson) {
  return (
    <li>
      <label className="flex cursor-pointer items-center gap-4 py-3">
        <input type="checkbox" defaultChecked={done} className="peer sr-only" />
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] border border-line text-transparent peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand-hover">
          <Check className="h-3.5 w-3.5" />
        </span>
        <div className="min-w-0 flex-1 peer-checked:opacity-50 peer-checked:[&>p:first-child]:line-through">
          <p className="truncate text-sm font-medium">{title}</p>
          <p className="truncate text-xs text-mute">{course} · {time}</p>
        </div>
        <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-[3px] bg-ink">
          <span className="text-base font-semibold leading-none">{day}</span>
          <span className="mt-0.5 text-[11px] uppercase text-mute">{month}</span>
        </div>
      </label>
    </li>
  );
}
