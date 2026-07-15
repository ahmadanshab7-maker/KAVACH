export default function TopNav() {
  return (
    <header className="border-b border-kavach-border bg-kavach-panel/80 px-6 py-4 backdrop-blur lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-[0.18em] text-white">KAVACH</h1>
          <p className="mt-1 text-sm text-slate-400">Zero-trust access intelligence</p>
        </div>
        <div className="rounded-md border border-kavach-border bg-kavach-panel2 px-3 py-2 text-xs font-medium uppercase tracking-[0.16em] text-kavach-green">
          Frontend Foundation
        </div>
      </div>
    </header>
  );
}
