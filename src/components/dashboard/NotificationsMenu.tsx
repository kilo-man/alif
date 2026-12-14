import { Bell } from "lucide-react";
import type { Notification } from "@/types";

interface NotificationsMenuProps { items: Notification[] }

// Native popover: the button's popoverTarget opens the panel. No state needed.
export default function NotificationsMenu({ items }: NotificationsMenuProps) {
  return (
    <>
      <button popoverTarget="notifications-menu" aria-label="Notifications" className="relative flex h-10 w-10 items-center justify-center rounded-[3px] border border-line hover:bg-panel">
        <Bell className="h-4 w-4" />
        <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-brand-hover" />
      </button>
      <div id="notifications-menu" popover="auto" className="fixed inset-auto right-4 top-20 m-0 w-80 max-w-[calc(100vw-2rem)] rounded-md border border-line bg-panel p-2 text-paper shadow-[0_4px_16px_rgba(0,0,0,0.4)]">
        <p className="px-3 py-2 text-sm font-medium">Notifications</p>
        <ul>
          {items.map((item) => (
            <li key={item.id} className="rounded-[3px] px-3 py-2 hover:bg-ink">
              <p className="text-sm">{item.text}</p>
              <p className="text-xs text-mute">{item.time}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
