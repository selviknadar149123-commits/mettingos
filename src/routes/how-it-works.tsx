import { createFileRoute, Link } from "@tanstack/react-router";

const description =
  "4 simple steps to never forget an action item again: connect your calendar, let AI extract commitments, notify owners and track completion.";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How MeetingOS Works — 4 simple steps" },
      { name: "description", content: description },
      { property: "og:title", content: "How MeetingOS Works — 4 simple steps" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HowItWorks,
});

const steps = [
  {
    icon: "📅",
    title: "Connect Your Calendar",
    text: "Link your Zoom or Google Meet account. MeetingOS starts recording automatically.",
  },
  {
    icon: "🤖",
    title: "AI Listens & Extracts",
    text: "Our AI watches the meeting and finds all commitments: 'John will send proposal by Friday'",
  },
  {
    icon: "📬",
    title: "Owners Get Notified",
    text: "John gets a Slack message: 'You committed to send proposal. Due Friday 5pm.'",
  },
  {
    icon: "✅",
    title: "Track Completion",
    text: "Dashboard shows who's on track, who's behind. No more forgotten follow-ups.",
  },
];

function HowItWorks() {
  return (
    <div className="min-h-screen bg-background">
      <header className="absolute inset-x-0 top-0 z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
          <Link to="/" className="font-display text-lg font-bold">
            MeetingOS
          </Link>
          <nav className="flex items-center gap-5 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground">
              Home
            </Link>
            <Link to="/dashboard" className="hover:text-foreground">
              Dashboard
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="bg-(image:--gradient-hero) px-5 pt-32 pb-14 text-center sm:pt-40 sm:pb-20">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl font-bold text-balance sm:text-6xl">How MeetingOS Works</h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground sm:text-xl">
              4 simple steps to never forget an action item again
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 pb-16 sm:pb-20">
          <ol className="grid gap-5 md:grid-cols-2">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-xl border bg-card p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span
                    aria-label={`Step ${i + 1}`}
                    className="flex size-11 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground shadow-(--shadow-glow)"
                  >
                    {i + 1}
                  </span>
                  <span className="text-4xl" aria-hidden="true">
                    {step.icon}
                  </span>
                </div>
                <h2 className="mt-6 text-xl font-semibold sm:text-2xl">{step.title}</h2>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 text-center">
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-(--shadow-glow) transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              See It In Action
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t px-5 py-8 text-center text-sm text-muted-foreground">
        MeetingOS — every meeting ends with owners and deadlines.
      </footer>
    </div>
  );
}
