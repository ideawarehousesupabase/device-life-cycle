import { createFileRoute, Link } from "@tanstack/react-router";
import { useDevices } from "@/lib/device-store";
import { Card } from "@/components/ui/card";
import { Smartphone, Wrench, CheckCircle2, ShieldCheck, ArrowUpRight, Activity, Cpu, BatteryCharging, FileCheck2 } from "lucide-react";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Trust OS" }] }),
  component: Dashboard,
});

function Dashboard() {
  const devices = useDevices();
  const total = devices.length;
  const underRepair = devices.filter((d) => d.status === "Under Repair").length;
  const readyResale = devices.filter((d) => d.status === "Ready For Resale").length;
  const avgTrust = Math.round(devices.reduce((a, d) => a + d.trustScore, 0) / (devices.length || 1));

  const kpis = [
    { label: "Total Devices", value: total, icon: Smartphone, trend: "+12%", tone: "primary" as const },
    { label: "Under Repair", value: underRepair, icon: Wrench, trend: "+3%", tone: "warning" as const },
    { label: "Ready For Resale", value: readyResale, icon: CheckCircle2, trend: "+8%", tone: "success" as const },
    { label: "Avg. Trust Score", value: avgTrust, icon: ShieldCheck, trend: "+2pts", tone: "primary" as const },
  ];

  const activities = [
    { icon: Smartphone, title: "Device Registered", detail: "MacBook Pro 14 added by S. Johnson", time: "2m ago" },
    { icon: Activity, title: "Diagnostic Completed", detail: "iPhone 14 Pro · 92% battery health", time: "18m ago" },
    { icon: BatteryCharging, title: "Battery Replaced", detail: "Galaxy S23 Ultra · OEM cell", time: "1h ago" },
    { icon: Cpu, title: "Component Verified", detail: "Pixel 8 display · Certified compatible", time: "3h ago" },
    { icon: FileCheck2, title: "Passport Generated", detail: "Trust score 92 issued for iPhone 14 Pro", time: "Yesterday" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Lifecycle overview</h1>
          <p className="text-muted-foreground mt-1">Real-time trust signals across your device fleet.</p>
        </div>
        <Link to="/devices" className="text-sm font-medium text-primary inline-flex items-center gap-1 hover:underline">
          View all devices <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <Card key={k.label} className="p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-shadow">
            <div className="flex items-start justify-between">
              <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                k.tone === "primary" ? "bg-primary/10 text-primary" :
                k.tone === "success" ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
              }`}>
                <k.icon className="h-5 w-5" />
              </div>
              <span className="text-xs font-medium text-success">{k.trend}</span>
            </div>
            <div className="mt-4">
              <div className="text-3xl font-bold tracking-tight">{k.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{k.label}</div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold">Recent Activity</h2>
              <p className="text-sm text-muted-foreground">Lifecycle events across all devices</p>
            </div>
          </div>
          <ol className="relative border-l-2 border-border ml-3 space-y-6">
            {activities.map((a, i) => (
              <li key={i} className="ml-6">
                <span className="absolute -left-[13px] flex h-6 w-6 items-center justify-center rounded-full bg-card border-2 border-primary text-primary">
                  <a.icon className="h-3 w-3" />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-medium text-sm">{a.title}</h3>
                  <time className="text-xs text-muted-foreground">{a.time}</time>
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">{a.detail}</p>
              </li>
            ))}
          </ol>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-1">Trust Distribution</h2>
          <p className="text-sm text-muted-foreground mb-6">Devices by trust band</p>
          <div className="space-y-4">
            {[
              { label: "Excellent (90+)", value: devices.filter((d) => d.trustScore >= 90).length, color: "var(--success)" },
              { label: "Good (75–89)", value: devices.filter((d) => d.trustScore >= 75 && d.trustScore < 90).length, color: "var(--primary)" },
              { label: "Fair (60–74)", value: devices.filter((d) => d.trustScore >= 60 && d.trustScore < 75).length, color: "var(--warning)" },
              { label: "Poor (<60)", value: devices.filter((d) => d.trustScore < 60).length, color: "var(--destructive)" },
            ].map((row) => {
              const pct = total ? (row.value / total) * 100 : 0;
              return (
                <div key={row.label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span>{row.label}</span>
                    <span className="text-muted-foreground">{row.value}</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: row.color }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
