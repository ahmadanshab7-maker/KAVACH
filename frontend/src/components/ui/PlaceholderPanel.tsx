type PlaceholderPanelProps = {
  label: string;
};

export default function PlaceholderPanel({ label }: PlaceholderPanelProps) {
  return (
    <section className="rounded-lg border border-kavach-border bg-kavach-panel p-6 shadow-glow">
      <div className="flex items-center justify-between border-b border-kavach-border pb-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-kavach-cyan">
            Module
          </div>
          <h3 className="mt-2 text-lg font-semibold text-white">{label}</h3>
        </div>
        <div className="h-3 w-3 rounded-full bg-kavach-green shadow-[0_0_16px_rgba(53,242,154,0.7)]" />
      </div>
      <div className="grid gap-4 pt-5 md:grid-cols-3">
        <div className="h-24 rounded-md border border-kavach-border bg-kavach-panel2" />
        <div className="h-24 rounded-md border border-kavach-border bg-kavach-panel2" />
        <div className="h-24 rounded-md border border-kavach-border bg-kavach-panel2" />
      </div>
    </section>
  );
}
