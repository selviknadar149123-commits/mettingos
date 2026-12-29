import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const dashboardSections = [
  { label: "Dashboard", target: "overview" },
  { label: "My Actions", target: "actions" },
  { label: "Team Performance", target: "team" },
  { label: "Recent Meetings", target: "meetings" },
];

const itemBase =
  "relative shrink-0 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring";
const itemActive = "bg-primary/25 text-foreground";
const itemIdle = "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground";

function Indicator({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute rounded-full bg-primary transition-opacity max-md:inset-x-3 max-md:bottom-0 max-md:h-0.5 md:inset-y-2 md:left-0 md:w-1 ${
        on ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}

/**
 * Top bar and left sidebar shared by the signed-in pages.
 * `active` is a dashboard section target or "settings". With `onSelect` (the dashboard),
 * section items switch in place; without it they link to the dashboard section.
 */
export function AppShell({
  active,
  onSelect,
  children,
}: {
  active: string;
  onSelect?: (target: string) => void;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 border-b bg-sidebar/95 backdrop-blur">
        <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link to="/" className="font-display text-lg font-bold">
            MeetingOS
          </Link>
          <div className="flex min-w-0 items-center gap-3 text-sm text-muted-foreground">
            <span className="truncate font-medium text-foreground">John Doe</span>
            <span aria-hidden="true">|</span>
            <Link to="/settings" className="shrink-0 hover:text-foreground">
              Settings
            </Link>
            <span aria-hidden="true">|</span>
            <Link to="/" className="shrink-0 hover:text-foreground">
              Sign Out
            </Link>
          </div>
        </div>
      </header>

      <div className="md:flex">
        <aside className="sticky top-[57px] z-10 border-b bg-sidebar md:h-[calc(100vh-57px)] md:w-60 md:shrink-0 md:border-r md:border-b-0">
          <nav
            aria-label="Sections"
            className="flex gap-1 overflow-x-auto p-3 md:h-full md:flex-col md:p-4"
          >
            {dashboardSections.map((item) => {
              const isActive = active === item.target;
              const className = `${itemBase} ${isActive ? itemActive : itemIdle}`;
              return onSelect ? (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => onSelect(item.target)}
                  aria-current={isActive ? "true" : undefined}
                  className={className}
                >
                  <Indicator on={isActive} />
                  {item.label}
                </button>
              ) : (
                <Link key={item.target} to="/dashboard" hash={item.target} className={className}>
                  <Indicator on={false} />
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/settings"
              aria-current={active === "settings" ? "page" : undefined}
              className={`${itemBase} md:mt-auto ${active === "settings" ? itemActive : itemIdle}`}
            >
              <Indicator on={active === "settings"} />
              Settings
            </Link>
          </nav>
        </aside>

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
