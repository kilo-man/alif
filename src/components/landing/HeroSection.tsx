import { ArrowRight, Check, Circle } from "lucide-react";
import { openDialog } from "@/lib/dialog";
import { btnOutline, btnPrimary } from "@/lib/ui";
import type { Module } from "@/types";

interface HeroSectionProps { modules: Module[] }

export default function HeroSection({ modules }: HeroSectionProps) {
  return (
    <section id="home" className="rounded-b-[48px] bg-panel">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-4 pb-20 pt-36 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <p className="inline-flex items-center gap-2 rounded-[3px] border border-line px-2 py-1 text-xs text-paper/80">
            <span className="font-semibold text-brand-hover">NEW</span> Spring cohorts are open for enrolment
          </p>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
            Learn one lesson at a time.
            <span className="block text-paper/45">Keep the habit.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-mute">Alif gives you clear learning paths, practical projects, and a dashboard that shows exactly how far you have come.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => openDialog("signup-dialog")} className={btnPrimary}>Get Started <ArrowRight className="h-4 w-4" /></button>
            <a href="#courses" className={btnOutline}>Explore Courses</a>
          </div>
        </div>
        <div className="rounded-md border border-line bg-ink p-6">
          <p className="text-xs font-medium uppercase tracking-wider text-mute">Course outline</p>
          <h2 className="mt-1 font-display text-xl font-semibold">Complete React Development</h2>
          <ol className="mt-5 divide-y divide-line">
            {modules.map((module, index) => (
              <li key={module.id} className="flex items-center gap-4 py-3">
                <span className="w-5 text-sm text-mute">0{index + 1}</span>
                <span className={`flex-1 text-sm ${module.done ? "text-mute" : "font-medium text-paper"}`}>{module.title}</span>
                {module.done ? <Check className="h-4 w-4 text-brand-hover" /> : <Circle className="h-4 w-4 text-line" />}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
