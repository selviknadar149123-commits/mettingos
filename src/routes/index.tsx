import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MeetingOS — Turn Meeting Chaos Into Action" },
      {
        name: "description",
        content:
          "AI extracts action items from meetings automatically, assigns owners and reminds your team.",
      },
      { property: "og:title", content: "MeetingOS — Turn Meeting Chaos Into Action" },
      {
        property: "og:description",
        content:
          "AI extracts action items from meetings automatically, assigns owners and reminds your team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const problems = [
  { icon: "❌", title: "60% Forgotten", text: "Action items are forgotten" },
  { icon: "👥", title: "No Ownership", text: "Nobody knows who owns what" },
  { icon: "⏱️", title: "Wasted Time", text: "Managers chase follow-ups for hours" },
];

const solutions = [
  { icon: "🎙️", title: "Record Meeting", text: "Connect Zoom/Meet" },
  { icon: "🤖", title: "AI Extracts", text: "Finds all commitments" },
  { icon: "✅", title: "Track & Remind", text: "Slack notifications + dashboard" },
];

const plans = [
  {
    name: "Free",
    price: "₹0",
    features: ["5 meetings/month", "AI extraction", "Basic dashboard"],
    cta: "Start Free",
    featured: false,
  },
  {
    name: "Pro",
    price: "₹499",
    features: ["Unlimited meetings", "Slack integration", "Team performance"],
    cta: "Start Trial",
    featured: true,
  },
];

const primaryButton =
  "inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-(--shadow-glow) transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function FeatureCard({
  icon,
  title,
  text,
  step,
}: {
  icon: string;
  title: string;
  text: string;
  step?: number;
}) {
  return (
    <div className="rounded-xl border bg-card p-6">
      <div className="flex items-center justify-between">
        <span className="text-3xl" aria-hidden="true">
          {icon}
        </span>
        {step ? (
          <span className="font-display text-sm font-semibold text-muted-foreground">
            0{step}
          </span>
        ) : null}
      </div>
      <h3 className="mt-5 text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-muted-foreground">{text}</p>
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <header className="absolute inset-x-0 top-0 z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <span className="font-display text-lg font-bold">MeetingOS</span>
          <nav className="flex items-center gap-5 text-sm text-muted-foreground">
            <Link to="/how-it-works" className="hover:text-foreground">
              How It Works
            </Link>
            <a href="#pricing" className="hover:text-foreground">
              Pricing
            </a>
            <Link to="/dashboard" className="hover:text-foreground">
              Dashboard
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="bg-(image:--gradient-hero) px-5 pt-36 pb-24 text-center sm:pt-44 sm:pb-32">
          <div className="mx-auto max-w-3xl">
            <p className="inline-block rounded-full border bg-card/60 px-4 py-1 text-sm text-muted-foreground">
              AI meeting action tracker
            </p>
            <h1 className="mt-6 text-4xl font-bold text-balance sm:text-6xl lg:text-7xl">
              Turn Meeting Chaos Into Action
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
              AI extracts action items from meetings automatically
            </p>
            <div className="mt-10">
              <Link to="/dashboard" className={primaryButton}>
                Try Dashboard
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <p className="text-sm font-semibold tracking-widest text-destructive uppercase">
            The problem
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Meetings end. Follow-through doesn't start.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {problems.map((p) => (
              <FeatureCard key={p.title} {...p} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <p className="text-sm font-semibold tracking-widest text-primary-glow uppercase">
            The solution
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">From conversation to commitment in three steps.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {solutions.map((s, i) => (
              <FeatureCard key={s.title} {...s} step={i + 1} />
            ))}
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-4xl scroll-mt-10 px-5 py-16 sm:py-20">
          <div className="text-center">
            <p className="text-sm font-semibold tracking-widest text-primary-glow uppercase">
              Pricing
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Simple plans for every team.</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col rounded-xl border bg-card p-7 ${
                  plan.featured ? "border-primary shadow-(--shadow-glow)" : ""
                }`}
              >
                <h3 className="text-lg font-semibold tracking-widest text-muted-foreground uppercase">
                  {plan.name}
                </h3>
                <p className="mt-4">
                  <span className="font-display text-5xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <span className="text-success" aria-hidden="true">
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/dashboard"
                  className={
                    plan.featured
                      ? `${primaryButton} mt-8`
                      : "mt-8 inline-flex items-center justify-center rounded-lg border border-primary px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-primary/15"
                  }
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t px-5 py-8 text-center text-sm text-muted-foreground">
        MeetingOS — every meeting ends with owners and deadlines.
      </footer>
    </div>
  );
}
