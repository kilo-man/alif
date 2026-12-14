interface StatCardProps { label: string; value: number; unit?: string }

export default function StatCard({ label, value, unit }: StatCardProps) {
  return (
    <div className="px-6 py-5">
      <p className="text-sm text-mute">{label}</p>
      <p className="mt-1 font-display text-3xl font-semibold tracking-[-0.02em]">
        {value}{unit && <span className="ml-1 text-base font-normal text-mute">{unit}</span>}
      </p>
    </div>
  );
}
