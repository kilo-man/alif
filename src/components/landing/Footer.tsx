import { Globe, Mail, MessageCircle } from "lucide-react";
import Logo from "@/components/Logo";

const columns = [
  { title: "Platform", links: ["Courses", "Instructors", "Pricing"] },
  { title: "Company", links: ["About", "Careers", "Contact"] },
];
const socials = [
  { label: "Website", icon: Globe },
  { label: "Email", icon: Mail },
  { label: "Community", icon: MessageCircle },
];

export default function Footer() {
  return (
    <footer id="about" className="border-t border-line">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-mute">Practical, well-structured courses for students and career changers building their first real skills.</p>
          <div className="mt-4 flex gap-2">
            {socials.map(({ label, icon: Icon }) => (
              <a key={label} href="#" aria-label={label} className="rounded-[3px] p-2 text-mute hover:bg-panel hover:text-paper"><Icon className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h4 className="text-sm font-semibold">{column.title}</h4>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link}><a href="#" className="text-sm text-mute hover:text-paper">{link}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="border-t border-line py-5 text-center text-sm text-mute">© 2026 Alif Learning. All rights reserved.</p>
    </footer>
  );
}
