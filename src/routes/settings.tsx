import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";

import { AppShell } from "@/components/AppShell";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — MeetingOS" },
      {
        name: "description",
        content: "Manage your MeetingOS account, notifications and privacy preferences.",
      },
      { property: "og:title", content: "Settings — MeetingOS" },
      {
        property: "og:description",
        content: "Manage your MeetingOS account, notifications and privacy preferences.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Settings,
});

const reminderTimes = ["8am", "9am", "10am", "12pm", "3pm", "6pm"];

function Section({
  id,
  title,
  danger,
  children,
}: {
  id: string;
  title: string;
  danger?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={`rounded-xl border bg-card p-5 sm:p-6 ${danger ? "border-destructive/40" : ""}`}
    >
      <h2 id={id} className={`text-lg font-semibold ${danger ? "text-destructive" : ""}`}>
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Row({ label, htmlFor, children }: { label: string; htmlFor?: string; children: ReactNode }) {
  return (
    <div className="grid gap-2 border-b py-4 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center sm:gap-4">
      {htmlFor ? (
        <label htmlFor={htmlFor} className="text-sm text-muted-foreground">
          {label}
        </label>
      ) : (
        <span className="text-sm text-muted-foreground">{label}</span>
      )}
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Toggle({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b py-4 first:pt-0 last:border-0 last:pb-0">
      <label htmlFor={id} className="min-w-0 cursor-pointer">
        {label}
      </label>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

function Settings() {
  const [name, setName] = useState("John Doe");
  const [reminderTime, setReminderTime] = useState("9am");
  const [toggles, setToggles] = useState({
    email: true,
    slack: true,
    deadline: true,
    sharePerformance: true,
    showActions: true,
  });
  const toggle = (key: keyof typeof toggles) => (value: boolean) =>
    setToggles((prev) => ({ ...prev, [key]: value }));

  return (
    <AppShell active="settings">
      <h1 className="text-2xl font-bold sm:text-3xl">Settings</h1>
      <p className="mt-1 text-muted-foreground">Manage your account and how MeetingOS reaches you.</p>

      <div className="mt-6 grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-5">
        <Section id="account-title" title="Account Settings">
          <Row label="Email" htmlFor="email">
            <Input id="email" type="email" value="john@company.com" readOnly className="opacity-70" />
          </Row>
          <Row label="Display name" htmlFor="display-name">
            <Input
              id="display-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
          </Row>
          <Row label="Subscription">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">Free</span>
              <Button asChild>
                <Link to="/" hash="pricing">
                  Upgrade to Pro
                </Link>
              </Button>
            </div>
          </Row>
        </Section>

        <Section id="notifications-title" title="Notifications">
          <Toggle
            id="email-reminders"
            label="Email reminders"
            checked={toggles.email}
            onChange={toggle("email")}
          />
          <Toggle
            id="slack-notifications"
            label="Slack notifications"
            checked={toggles.slack}
            onChange={toggle("slack")}
          />
          <Toggle
            id="deadline-reminder"
            label="24-hour deadline reminder"
            checked={toggles.deadline}
            onChange={toggle("deadline")}
          />
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 pt-4">
            <span id="reminder-time-label">Reminder time</span>
            <Select value={reminderTime} onValueChange={setReminderTime}>
              <SelectTrigger aria-labelledby="reminder-time-label" className="w-28">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {reminderTimes.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </Section>

        <Section id="privacy-title" title="Privacy">
          <Toggle
            id="share-performance"
            label="Share performance with team"
            checked={toggles.sharePerformance}
            onChange={toggle("sharePerformance")}
          />
          <Toggle
            id="show-actions"
            label="Allow team to see my action items"
            checked={toggles.showActions}
            onChange={toggle("showActions")}
          />
        </Section>

        <Section id="danger-title" title="Danger Zone" danger>
          <div className="flex flex-wrap gap-3">
            <Button
              asChild
              variant="outline"
              className="border-destructive bg-transparent text-destructive hover:bg-destructive/15 hover:text-destructive"
            >
              <Link to="/">Sign Out</Link>
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="text-background">
                  Delete Account
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete your account?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This would permanently remove your meetings and action items.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    className="bg-destructive text-background hover:bg-destructive/90"
                    onClick={() => toast("This is a demo, so no account was deleted.")}
                  >
                    Delete Account
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </Section>
      </div>
    </AppShell>
  );
}
