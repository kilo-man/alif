import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Testimonial } from "@/types";

export default function TestimonialCard({ name, role, quote }: Testimonial) {
  const initials = name.split(" ").map((part) => part[0]).join("");
  return (
    <figure className="rounded-md border border-line bg-panel p-6">
      <blockquote className="text-paper/90">“{quote}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <Avatar><AvatarFallback className="bg-brand text-white">{initials}</AvatarFallback></Avatar>
        <div>
          <p className="text-sm font-medium">{name}</p>
          <p className="text-sm text-mute">{role}</p>
        </div>
      </figcaption>
    </figure>
  );
}
