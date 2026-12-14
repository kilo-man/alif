import type { Feature } from "@/types";

export default function FeatureCard({ title, description, icon: Icon }: Feature) {
  return (
    <div className="border-t border-line pt-6">
      <Icon className="h-5 w-5 text-brand-hover" />
      <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-mute">{description}</p>
    </div>
  );
}
