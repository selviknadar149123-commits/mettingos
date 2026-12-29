import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — MeetingOS" },
      {
        name: "description",
        content: "Track action items, team performance and recent meetings in MeetingOS.",
      },
      { property: "og:title", content: "Dashboard — MeetingOS" },
      {
        property: "og:description",
        content: "Track action items, team performance and recent meetings in MeetingOS.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

type Status = "On Track" | "Completed" | "Pending";

const actions: { owner: string; task: string; due: string; status: Status }[] = [
  { owner: "John", task: "Send proposal", due: "Friday 5pm", status: "On Track" },
  { owner: "Sarah", task: "Schedule call", due: "Tuesday 2pm", status: "Completed" },
  { owner: "Mike", task: "Review PRs", due: "Wednesday 6pm", status: "Pending" },
  { owner: "Lisa", task: "Update docs", due: "Thursday 3pm", status: "On Track" },
];

const statusStyle: Record<Status, string> = {
  "On Track": "bg-primary/15 text-primary-glow",
  Completed: "bg-success/15 text-success",
  Pending: "bg-warning/15 text-warning",
};

const team = [
  { name: "Sarah", percent: 100, detail: "9/9" },
  { name: "John", percent: 78, detail: "7/9" },
  { name: "Mike", percent: 67, detail: "6/9" },
];

const meetings = [
  { name: "Team Standup", when: "Today 9am", items: 4 },
  { name: "Product Planning", when: "Mon 2pm", items: 3 },
  { name: "Client Sync", when: "Fri 10am", items: 5 },
];

const nav = [
  { label: "Dashboard", href: "#overview", active: true },
  { label: "My Actions", href: "#actions", active: false },
  { label: "Team Performance", href: "#team", active: false },
  { label: "Recent Meetings", href: "#meetings", active: false },
];

function Bar({ percent, tone, label }: { percent: number; tone: string; label: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-2.5 w-full overflow-hidden rounded-full bg-muted"
    >
      <div className={`h-full rounded-full ${tone}`} style={{ width: `${percent}%` }} />
    </div>
  );
}

function Dashboard() {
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
            <button
              type="button"
              className="hover:text-foreground"
              onClick={() => toast("Settings aren't part of this demo.")}
            >
              Settings
            </button>
            <span aria-hidden="true">|</span>
            <Link to="/" className="shrink-0 hover:text-foreground">
              Sign Out
            </Link>
          </div>
        </div>
      </header>

      <div className="md:flex">
        <aside className="border-b bg-sidebar md:sticky md:top-[57px] md:h-[calc(100vh-57px)] md:w-60 md:shrink-0 md:border-r md:border-b-0">
          <nav
            aria-label="Dashboard sections"
            className="flex gap-1 overflow-x-auto p-3 md:flex-col md:p-4"
          >
            {nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={`shrink-0 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  item.active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Dashboard</h1>
          <p className="mt-1 text-muted-foreground">This week's commitments at a glance.</p>

          <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-5 xl:grid-cols-3">
            <section
              id="overview"
              aria-labelledby="perf-title"
              className="scroll-mt-24 rounded-xl border bg-card p-6 xl:col-span-3"
            >
              <h2 id="perf-title" className="text-sm font-medium text-muted-foreground">
                Performance
              </h2>
              <div className="mt-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
                <p className="font-display text-4xl font-bold sm:text-5xl">85% Complete</p>
                <p className="text-muted-foreground">5 out of 6 on track</p>
              </div>
              <div className="mt-5">
                <Bar percent={85} tone="bg-success" label="Overall completion" />
              </div>
            </section>

            <section
              id="actions"
              aria-labelledby="actions-title"
              className="scroll-mt-24 rounded-xl border bg-card p-6 xl:col-span-2"
            >
              <h2 id="actions-title" className="text-lg font-semibold">
                Action Items
              </h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-muted-foreground">
                    <tr className="border-b">
                      <th className="py-2.5 pr-3 sm:pr-4 font-medium">Owner</th>
                      <th className="py-2.5 pr-3 sm:pr-4 font-medium">Action</th>
                      <th className="py-2.5 pr-3 sm:pr-4 font-medium">Due</th>
                      <th className="py-2.5 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {actions.map((a) => (
                      <tr key={a.task} className="border-b last:border-0">
                        <td className="py-3.5 pr-3 sm:pr-4 font-medium">{a.owner}</td>
                        <td className="py-3.5 pr-3 sm:pr-4">{a.task}</td>
                        <td className="py-3.5 pr-3 sm:pr-4 text-muted-foreground">
                          {a.due}
                        </td>
                        <td className="py-3.5">
                          <span
                            className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${statusStyle[a.status]}`}
                          >
                            {a.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section
              id="meetings"
              aria-labelledby="meetings-title"
              className="scroll-mt-24 rounded-xl border bg-card p-6"
            >
              <h2 id="meetings-title" className="text-lg font-semibold">
                Recent Meetings
              </h2>
              <ul className="mt-4 divide-y">
                {meetings.map((m) => (
                  <li key={m.name} className="flex items-center justify-between gap-3 py-3.5">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{m.name}</p>
                      <p className="text-sm text-muted-foreground">{m.when}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold">
                      {m.items} items
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              id="team"
              aria-labelledby="team-title"
              className="scroll-mt-24 rounded-xl border bg-card p-6 xl:col-span-3"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 id="team-title" className="text-lg font-semibold">
                  Team Performance
                </h2>
                <p className="text-sm text-muted-foreground">
                  Average: <span className="font-semibold text-foreground">82%</span>
                </p>
              </div>
              <ul className="mt-5 space-y-5">
                {team.map((t) => (
                  <li key={t.name}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-medium">{t.name}</span>
                      <span className="text-muted-foreground">
                        {t.percent}% ({t.detail})
                      </span>
                    </div>
                    <Bar percent={t.percent} tone="bg-primary" label={`${t.name} completion`} />
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
