import { Menu } from "lucide-react";
import Logo from "@/components/Logo";
import { openDialog } from "@/lib/dialog";
import { btnOutline, btnPrimary } from "@/lib/ui";

const links = [
  { label: "Home", href: "#home" },
  { label: "Explore Courses", href: "#courses" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-3 z-20 px-3 sm:px-6">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between rounded-md border border-line bg-ink/90 px-4 shadow-[0_4px_16px_rgba(0,0,0,0.4)] backdrop-blur">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="text-sm text-paper/80 hover:text-paper">{link.label}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <button onClick={() => openDialog("login-dialog")} className={btnOutline}>Login</button>
          <button onClick={() => openDialog("signup-dialog")} className={btnPrimary}>Get Started</button>
        </div>
        {/* Mobile menu: native <details>, opens and closes by itself */}
        <details className="relative md:hidden">
          <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-[3px] hover:bg-panel"><Menu className="h-5 w-5" /></summary>
          <div className="absolute right-0 mt-3 w-60 space-y-1 rounded-md border border-line bg-panel p-2 shadow-[0_4px_16px_rgba(0,0,0,0.4)]">
            {links.map((link) => (
              <a key={link.label} href={link.href} className="block rounded-[3px] px-3 py-2 text-sm hover:bg-ink">{link.label}</a>
            ))}
            <button onClick={() => openDialog("login-dialog")} className={`${btnOutline} w-full`}>Login</button>
            <button onClick={() => openDialog("signup-dialog")} className={`${btnPrimary} w-full`}>Get Started</button>
          </div>
        </details>
      </div>
    </header>
  );
}
