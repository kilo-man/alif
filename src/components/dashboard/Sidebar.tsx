import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import Logo from "@/components/Logo";
import type { NavItem, Student } from "@/types";

interface SidebarProps { items: NavItem[]; student: Student }

export default function Sidebar({ items, student }: SidebarProps) {
  const initials = student.name.split(" ").map((part) => part[0]).join("");
  return (
    <>
      {/* Desktop: fixed sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line bg-panel p-4 lg:flex">
        <div className="px-2 py-2"><Logo /></div>
        <nav className="mt-8 flex-1 space-y-1">
          {items.map(({ label, href, icon: Icon, active }) => (
            <a key={label} href={href} className={`flex items-center gap-3 rounded-[3px] border-l-2 px-3 py-2 text-sm ${active ? "border-brand bg-ink font-medium text-paper" : "border-transparent text-mute hover:bg-ink/60 hover:text-paper"}`}>
              <Icon className="h-4 w-4" />{label}
            </a>
          ))}
        </nav>
        <Separator className="bg-line" />
        <div className="flex items-center gap-3 px-2 pt-4">
          <Avatar><AvatarFallback className="bg-brand text-white">{initials}</AvatarFallback></Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{student.name}</p>
            <p className="truncate text-xs text-mute">{student.program}</p>
          </div>
        </div>
      </aside>
      {/* Mobile and tablet: scrollable top bar */}
      <nav className="flex gap-1 overflow-x-auto border-b border-line bg-panel px-3 py-2 lg:hidden">
        {items.map(({ label, href, icon: Icon, active }) => (
          <a key={label} href={href} className={`flex shrink-0 items-center gap-2 rounded-[3px] px-3 py-2 text-sm ${active ? "bg-ink font-medium" : "text-mute"}`}>
            <Icon className="h-4 w-4" />{label}
          </a>
        ))}
      </nav>
    </>
  );
}
