import { X } from "lucide-react";
import { closeDialog, openDialog } from "@/lib/dialog";
import { btnPrimary } from "@/lib/ui";
import type { AuthField } from "@/types";

interface AuthDialogProps {
  id: string;
  title: string;
  subtitle: string;
  fields: AuthField[];
  submitLabel: string;
  switchText: string;
  switchLabel: string;
  switchToId: string;
}

// A native <dialog>: opened with showModal(), closed with Esc or the X. No state needed.
export default function AuthDialog({ id, title, subtitle, fields, submitLabel, switchText, switchLabel, switchToId }: AuthDialogProps) {
  return (
    <dialog id={id} className="m-auto w-[min(92vw,420px)] rounded-md border border-line bg-panel p-0 text-paper shadow-[0_4px_16px_rgba(0,0,0,0.4)] backdrop:bg-black/70">
      {/* Demo only: there is no backend, so submitting just goes to the dashboard. */}
      <form onSubmit={(event) => { event.preventDefault(); window.location.href = "/dashboard"; }} className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight">{title}</h2>
            <p className="mt-1 text-sm text-mute">{subtitle}</p>
          </div>
          <button type="button" aria-label="Close" onClick={() => closeDialog(id)} className="rounded-[3px] p-1 text-mute hover:text-paper"><X className="h-4 w-4" /></button>
        </div>
        {fields.map((field) => (
          <label key={field.name} className="block text-sm">
            <span className="text-mute">{field.label}</span>
            <input required name={field.name} type={field.type} placeholder={field.placeholder} className="mt-1 h-10 w-full rounded-[3px] border border-line bg-ink px-3 text-paper outline-none focus:border-brand" />
          </label>
        ))}
        <button type="submit" className={`${btnPrimary} w-full`}>{submitLabel}</button>
        <p className="text-center text-sm text-mute">
          {switchText}{" "}
          <button type="button" onClick={() => { closeDialog(id); openDialog(switchToId); }} className="text-paper underline">{switchLabel}</button>
        </p>
      </form>
    </dialog>
  );
}
