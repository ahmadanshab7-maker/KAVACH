import { NavLink } from "react-router-dom";

const navigation = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Telemetry", path: "/telemetry" },
  { label: "Trust Engine", path: "/trust-engine" },
  { label: "Evidence", path: "/evidence" },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-kavach-border bg-kavach-panel/95 px-4 py-6 md:block">
      <div className="mb-8 px-3">
        <div className="text-xs font-semibold uppercase tracking-[0.28em] text-kavach-cyan">
          Command
        </div>
        <div className="mt-2 text-sm text-slate-400">SOC workspace</div>
      </div>

      <nav className="space-y-1">
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              [
                "block rounded-md px-3 py-2 text-sm font-medium transition",
                isActive
                  ? "bg-kavach-panel2 text-kavach-green shadow-glow"
                  : "text-slate-300 hover:bg-kavach-panel2 hover:text-white",
              ].join(" ")
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
