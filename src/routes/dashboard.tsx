import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { AppShell, dashboardSections } from "@/components/AppShell";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
  validateSearch: (search): { status?: string } => {
    const status = search["status"];
    return typeof status === "string" && status ? { status } : {};
  },
  component: Dashboard,
});

type Status = "On Track" | "Completed" | "Pending";

const statuses: Status[] = ["On Track", "Pending", "Completed"];

const actions: { owner: string; task: string; due: string; status: Status; overdue?: boolean }[] =
  [
    { owner: "John", task: "Send proposal", due: "Friday 5pm", status: "On Track" },
    { owner: "Sarah", task: "Schedule call", due: "Tuesday 2pm", status: "Completed" },
    { owner: "Mike", task: "Review PRs", due: "Wednesday 6pm", status: "Pending", overdue: true },
    { owner: "Lisa", task: "Update docs", due: "Thursday 3pm", status: "On Track" },
  ];

const statusStyle: Record<Status, string> = {
  "On Track": "bg-primary/15 text-primary-glow",
  Completed: "bg-success/15 text-success",
  Pending: "bg-warning/15 text-warning",
};

const stats = [
  { label: "Meetings this week", value: "3", tone: "text-foreground" },
  { label: "Total action items", value: "12", tone: "text-foreground" },
  { label: "Completed", value: "10", tone: "text-success" },
  { label: "Completion rate", value: "83%", tone: "text-primary-glow" },
];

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
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [active, setActive] = useState("overview");

  // Arriving from another page with a section link (/dashboard#team) highlights that section.
  useEffect(() => {
    const target = window.location.hash.slice(1);
    if (dashboardSections.some((item) => item.target === target)) setActive(target);
  }, []);

  const filter = statuses.find((s) => s === search.status) ?? "All";
  const visible = filter === "All" ? actions : actions.filter((a) => a.status === filter);
  const overdue = actions.filter((a) => a.overdue);

  const setFilter = (value: string) => {
    void navigate({
      to: ".",
      search: value === "All" ? {} : { status: value },
      replace: true,
      resetScroll: false,
    });
  };

  const goTo = (target: string) => {
    setActive(target);
    if (target === "overview") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <AppShell active={active} onSelect={goTo}>
          <h1 className="text-2xl font-bold sm:text-3xl">Dashboard</h1>
          <p className="mt-1 text-muted-foreground">This week's commitments at a glance.</p>

          <section aria-labelledby="stats-title" className="mt-6">
            <h2 id="stats-title" className="text-sm font-medium text-muted-foreground">
              Quick Stats
            </h2>
            <dl className="mt-3 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl border bg-card p-4 sm:p-5">
                  <dt className="text-sm text-muted-foreground">{s.label}</dt>
                  <dd className={`mt-2 font-display text-3xl font-bold ${s.tone}`}>{s.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {overdue.length > 0 ? (
            <section
              role="alert"
              aria-labelledby="overdue-title"
              className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-4 rounded-xl border border-destructive/40 bg-destructive/10 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-5"
            >
              <div className="min-w-0">
                <h2 id="overdue-title" className="font-semibold text-destructive">
                  <span aria-hidden="true">⚠️ </span>
                  Overdue Items ({overdue.length})
                </h2>
                <ul className="mt-1.5 space-y-1 text-sm">
                  {overdue.map((a) => (
                    <li key={a.task}>
                      <span className="font-medium">{a.owner}</span> — {a.task}{" "}
                      <span className="text-warning">(was due {a.due})</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  setFilter("Pending");
                  goTo("actions");
                }}
                className="inline-flex items-center justify-center rounded-lg bg-destructive px-4 py-2 text-sm font-semibold text-background transition-colors hover:bg-destructive/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                View All
              </button>
            </section>
          ) : null}

          <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-5 xl:grid-cols-3">
            <section
              id="overview"
              aria-labelledby="perf-title"
              className="rounded-xl border bg-card p-6 xl:col-span-3"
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
              className="scroll-mt-32 rounded-xl border bg-card p-6 md:scroll-mt-20 xl:col-span-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 id="actions-title" className="text-lg font-semibold">
                  Action Items
                </h2>
                <div className="flex items-center gap-2 text-sm">
                  <span id="filter-label" className="text-muted-foreground">
                    Filter by:
                  </span>
                  <Select value={filter} onValueChange={setFilter}>
                    <SelectTrigger aria-labelledby="filter-label" className="w-36">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All</SelectItem>
                      {statuses.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-muted-foreground">
                    <tr className="border-b">
                      <th className="py-2.5 pr-3 font-medium sm:pr-4">Owner</th>
                      <th className="py-2.5 pr-3 font-medium sm:pr-4">Action</th>
                      <th className="py-2.5 pr-3 font-medium sm:pr-4">Due</th>
                      <th className="py-2.5 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visible.map((a) => (
                      <tr key={a.task} className="border-b last:border-0">
                        <td className="py-3.5 pr-3 font-medium sm:pr-4">{a.owner}</td>
                        <td className="py-3.5 pr-3 sm:pr-4">{a.task}</td>
                        <td className="py-3.5 pr-3 text-muted-foreground sm:pr-4">
                          {a.due}
                          {a.overdue ? (
                            <span className="ml-2 text-xs font-semibold text-destructive">
                              Overdue
                            </span>
                          ) : null}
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
              className="scroll-mt-32 rounded-xl border bg-card p-6 md:scroll-mt-20"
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
              className="scroll-mt-32 rounded-xl border bg-card p-6 md:scroll-mt-20 xl:col-span-3"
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
    </AppShell>
  );
}
