import { createFileRoute } from "@tanstack/react-router";
import { useDevices } from "@/lib/device-store";
import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, PieChart, Pie, Cell, Legend } from "recharts";

export const Route = createFileRoute("/_app/reports")({
  head: () => ({ meta: [{ title: "Reports — Trust OS" }] }),
  component: ReportsPage,
});

function ReportsPage() {
  const devices = useDevices();
  const statuses = ["Active", "Under Repair", "Ready For Resale", "Retired"] as const;
  const byStatus = statuses.map((s) => ({ name: s, count: devices.filter((d) => d.status === s).length }));

  const repairsByType: Record<string, number> = {};
  devices.forEach((d) => d.repairs.forEach((r) => { repairsByType[r.type] = (repairsByType[r.type] || 0) + 1; }));
  const repairData = Object.entries(repairsByType).map(([name, value]) => ({ name, value }));

  const trustBands = [
    { name: "Excellent (90+)", value: devices.filter((d) => d.trustScore >= 90).length, color: "oklch(0.62 0.15 160)" },
    { name: "Good (75-89)", value: devices.filter((d) => d.trustScore >= 75 && d.trustScore < 90).length, color: "oklch(0.55 0.18 250)" },
    { name: "Fair (60-74)", value: devices.filter((d) => d.trustScore >= 60 && d.trustScore < 75).length, color: "oklch(0.75 0.15 75)" },
    { name: "Poor (<60)", value: devices.filter((d) => d.trustScore < 60).length, color: "oklch(0.6 0.22 25)" },
  ].filter((b) => b.value > 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground mt-1">Lifecycle insights across your fleet.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-1">Devices By Status</h2>
          <p className="text-sm text-muted-foreground mb-4">Current lifecycle stage distribution</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={byStatus}>
              <XAxis dataKey="name" stroke="oklch(0.5 0.02 250)" fontSize={12} />
              <YAxis stroke="oklch(0.5 0.02 250)" fontSize={12} allowDecimals={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid var(--border)" }} />
              <Bar dataKey="count" fill="oklch(0.55 0.18 250)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-1">Trust Score Distribution</h2>
          <p className="text-sm text-muted-foreground mb-4">Fleet quality bands</p>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={trustBands} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100} paddingAngle={3}>
                {trustBands.map((b) => <Cell key={b.name} fill={b.color} />)}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold mb-1">Repairs By Type</h2>
          <p className="text-sm text-muted-foreground mb-4">Service event volume</p>
          {repairData.length ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={repairData} layout="vertical">
                <XAxis type="number" stroke="oklch(0.5 0.02 250)" fontSize={12} allowDecimals={false} />
                <YAxis type="category" dataKey="name" stroke="oklch(0.5 0.02 250)" fontSize={12} width={160} />
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid var(--border)" }} />
                <Bar dataKey="value" fill="oklch(0.65 0.15 180)" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <p className="text-muted-foreground text-sm py-10 text-center">No repair data yet.</p>}
        </Card>
      </div>
    </div>
  );
}
