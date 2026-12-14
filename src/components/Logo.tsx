interface LogoProps { href?: string }

// "Alif" is the first letter of the Arabic alphabet: a single vertical stroke.
export default function Logo({ href = "/" }: LogoProps) {
  return (
    <a href={href} className="flex items-center gap-2 text-paper">
      <span className="h-5 w-[3px] rounded-full bg-brand" />
      <span className="font-display text-xl font-semibold tracking-tight">Alif</span>
    </a>
  );
}
