export default function SectionHeader({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-12">
      <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase mb-3 block">
        {label}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
        {title}
      </h2>
      {description && (
        <p className="text-zinc-400 max-w-2xl text-base">{description}</p>
      )}
    </div>
  );
}
