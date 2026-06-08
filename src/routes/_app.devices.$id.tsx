import { createFileRoute, useNavigate, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { deviceStore, useDevices } from "@/lib/device-store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, BatteryCharging, Camera, Monitor, Speaker, Gauge, CheckCircle2, Plus, FileCheck2, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/devices/$id")({
  head: () => ({ meta: [{ title: "Device Details — Trust OS" }] }),
  component: DeviceDetailsPage,
  notFoundComponent: () => (
    <div className="text-center py-20">
      <p className="text-muted-foreground">Device not found.</p>
      <Link to="/devices" className="text-primary underline mt-3 inline-block">Back to devices</Link>
    </div>
  ),
});

const statusStyles: Record<string, string> = {
  Active: "bg-primary/10 text-primary",
  "Under Repair": "bg-warning/15 text-warning-foreground/90",
  "Ready For Resale": "bg-success/15 text-success",
  Retired: "bg-muted text-muted-foreground",
};

const componentBadge: Record<string, string> = {
  OEM: "bg-success/15 text-success border-success/20",
  "Certified Compatible": "bg-primary/10 text-primary border-primary/20",
  "Third Party": "bg-warning/15 text-warning-foreground/90 border-warning/20",
};

const diagIcon: Record<string, React.ComponentType<{ className?: string }>> = {
  "Battery Health": BatteryCharging,
  "Display Test": Monitor,
  "Camera Test": Camera,
  "Speaker Test": Speaker,
  "Performance Score": Gauge,
};

function DeviceDetailsPage() {
  const { id } = Route.useParams();
  useDevices();
  const device = deviceStore.getById(id);
  if (!device) throw notFound();

  const navigate = useNavigate();
  const [showPassport, setShowPassport] = useState(false);
  const [repairOpen, setRepairOpen] = useState(false);
  const [repair, setRepair] = useState({ type: "", technician: "", notes: "" });

  function addRepair(e: React.FormEvent) {
    e.preventDefault();
    deviceStore.addRepair(device!.id, repair);
    setRepair({ type: "", technician: "", notes: "" });
    setRepairOpen(false);
  }

  const breakdownTotal = device.trustBreakdown.reduce((a, b) => a + b.value, 0);
  const breakdownMax = device.trustBreakdown.reduce((a, b) => a + b.max, 0);

  return (
    <div className="space-y-6">
      <button onClick={() => navigate({ to: "/devices" })} className="text-sm text-muted-foreground inline-flex items-center gap-1 hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to devices
      </button>

      <Card className="p-6 md:p-8" style={{ background: "var(--gradient-hero)" }}>
        <div className="flex flex-wrap items-start justify-between gap-6 text-white">
          <div>
            <div className="flex items-center gap-2 text-xs text-white/70 uppercase tracking-wider mb-2">
              <ShieldCheck className="h-3.5 w-3.5" /> Trust Verified Device
            </div>
            <h1 className="text-3xl font-bold">{device.name}</h1>
            <p className="text-white/80 mt-1">{device.brand} · {device.model} · <span className="font-mono">{device.serial}</span></p>
            <div className="flex flex-wrap gap-2 mt-3">
              <Badge className={cn("rounded-full bg-white/20 text-white border-0")}>{device.status}</Badge>
              <Badge className="rounded-full bg-white/20 text-white border-0">{device.type}</Badge>
              <Badge className="rounded-full bg-white/20 text-white border-0">Owner: {device.owner}</Badge>
            </div>
          </div>
          <div className="text-right">
            <div className="text-white/70 text-sm">Trust Score</div>
            <div className="text-5xl font-bold tracking-tight">{device.trustScore}<span className="text-2xl text-white/60">/100</span></div>
          </div>
        </div>
      </Card>

      <Tabs defaultValue="overview">
        <TabsList className="flex flex-wrap h-auto">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="diagnostics">Diagnostics</TabsTrigger>
          <TabsTrigger value="repairs">Repairs</TabsTrigger>
          <TabsTrigger value="components">Components</TabsTrigger>
          <TabsTrigger value="trust">Trust Score</TabsTrigger>
          <TabsTrigger value="resale">Resale</TabsTrigger>
          <TabsTrigger value="passport">Passport</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6 grid md:grid-cols-3 gap-4">
          <Card className="p-6"><div className="text-sm text-muted-foreground">Status</div><div className="text-xl font-semibold mt-1">{device.status}</div></Card>
          <Card className="p-6"><div className="text-sm text-muted-foreground">Trust Score</div><div className="text-xl font-semibold mt-1">{device.trustScore}/100</div></Card>
          <Card className="p-6"><div className="text-sm text-muted-foreground">Resale Readiness</div><div className="text-xl font-semibold mt-1">{device.resaleReadiness}%</div></Card>
          <Card className="p-6 md:col-span-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div><div className="text-xs text-muted-foreground uppercase">Brand</div><div className="font-medium mt-1">{device.brand}</div></div>
            <div><div className="text-xs text-muted-foreground uppercase">Model</div><div className="font-medium mt-1">{device.model}</div></div>
            <div><div className="text-xs text-muted-foreground uppercase">Serial</div><div className="font-mono text-sm mt-1">{device.serial}</div></div>
            <div><div className="text-xs text-muted-foreground uppercase">Owner</div><div className="font-medium mt-1">{device.owner}</div></div>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="mt-6">
          <Card className="p-6 md:p-8">
            <h2 className="text-lg font-semibold mb-1">Device Evidence Timeline</h2>
            <p className="text-sm text-muted-foreground mb-6">Verified lifecycle events</p>
            <ol className="relative border-l-2 border-primary/30 ml-3 space-y-6">
              {device.timeline.map((e) => (
                <li key={e.id} className="ml-6">
                  <span className="absolute -left-[11px] h-5 w-5 rounded-full bg-primary border-4 border-card" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold">{e.title}</h3>
                    <time className="text-xs text-muted-foreground">{e.date}</time>
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">{e.description}</p>
                </li>
              ))}
            </ol>
          </Card>
        </TabsContent>

        <TabsContent value="diagnostics" className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {device.diagnostics.map((d) => {
            const Icon = diagIcon[d.label] || Gauge;
            return (
              <Card key={d.label} className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center"><Icon className="h-4 w-4" /></div>
                  {d.type === "pass" && <CheckCircle2 className="h-5 w-5 text-success" />}
                </div>
                <div className="text-sm text-muted-foreground">{d.label}</div>
                <div className="text-2xl font-bold mt-1">
                  {d.type === "percent" ? `${d.value}%` : d.value}
                </div>
                {(d.type === "percent" || d.type === "score") && (
                  <Progress value={Number(d.value)} className="mt-3 h-1.5" />
                )}
              </Card>
            );
          })}
        </TabsContent>

        <TabsContent value="repairs" className="mt-6">
          <Card className="overflow-hidden">
            <div className="flex items-center justify-between p-6 pb-4">
              <div>
                <h2 className="text-lg font-semibold">Repair History</h2>
                <p className="text-sm text-muted-foreground">Verified service events</p>
              </div>
              <Dialog open={repairOpen} onOpenChange={setRepairOpen}>
                <DialogTrigger asChild>
                  <Button><Plus className="h-4 w-4" /> Add Repair</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>Log a repair</DialogTitle></DialogHeader>
                  <form onSubmit={addRepair} className="space-y-4">
                    <div className="space-y-2"><Label>Repair Type</Label><Input required value={repair.type} onChange={(e) => setRepair({ ...repair, type: e.target.value })} placeholder="e.g. Battery Replacement" /></div>
                    <div className="space-y-2"><Label>Technician</Label><Input required value={repair.technician} onChange={(e) => setRepair({ ...repair, technician: e.target.value })} /></div>
                    <div className="space-y-2"><Label>Notes</Label><Textarea value={repair.notes} onChange={(e) => setRepair({ ...repair, notes: e.target.value })} /></div>
                    <DialogFooter><Button type="submit">Save Repair</Button></DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-muted-foreground">
                  <tr>
                    <th className="text-left font-medium px-6 py-3">Date</th>
                    <th className="text-left font-medium px-6 py-3">Repair Type</th>
                    <th className="text-left font-medium px-6 py-3">Technician</th>
                    <th className="text-left font-medium px-6 py-3">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {device.repairs.map((r) => (
                    <tr key={r.id}>
                      <td className="px-6 py-4 text-muted-foreground">{r.date}</td>
                      <td className="px-6 py-4 font-medium">{r.type}</td>
                      <td className="px-6 py-4">{r.technician}</td>
                      <td className="px-6 py-4 text-muted-foreground">{r.notes}</td>
                    </tr>
                  ))}
                  {device.repairs.length === 0 && <tr><td colSpan={4} className="px-6 py-10 text-center text-muted-foreground">No repairs recorded yet.</td></tr>}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="components" className="mt-6">
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-1">Component Provenance</h2>
            <p className="text-sm text-muted-foreground mb-6">Verified parts powering this device</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {device.components.map((c) => (
                <div key={c.name} className="flex items-center justify-between p-4 rounded-lg border bg-card">
                  <div className="font-medium">{c.name}</div>
                  <Badge variant="outline" className={cn("rounded-full font-medium", componentBadge[c.category])}>{c.category}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="trust" className="mt-6 grid lg:grid-cols-3 gap-6">
          <Card className="p-6 lg:col-span-1 flex flex-col items-center justify-center text-center">
            <div className="relative h-44 w-44">
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="var(--muted)" strokeWidth="10" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="url(#trustGrad)" strokeWidth="10" strokeLinecap="round"
                  strokeDasharray={`${(device.trustScore / 100) * 263.9} 263.9`} />
                <defs>
                  <linearGradient id="trustGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="oklch(0.45 0.16 250)" />
                    <stop offset="100%" stopColor="oklch(0.62 0.18 250)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-4xl font-bold">{device.trustScore}</div>
                <div className="text-xs text-muted-foreground">/ 100</div>
              </div>
            </div>
            <h3 className="font-semibold mt-4">Overall Trust Score</h3>
            <p className="text-sm text-muted-foreground">Aggregate lifecycle confidence</p>
          </Card>
          <Card className="p-6 lg:col-span-2">
            <h2 className="text-lg font-semibold mb-1">Score Breakdown</h2>
            <p className="text-sm text-muted-foreground mb-6">{breakdownTotal} / {breakdownMax} contributing points</p>
            <div className="space-y-5">
              {device.trustBreakdown.map((b) => (
                <div key={b.label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium">{b.label}</span>
                    <span className="text-muted-foreground">{b.value} / {b.max}</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${(b.value / b.max) * 100}%`, background: "var(--gradient-primary)" }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="resale" className="mt-6 space-y-4">
          <Card className="p-6 md:p-8 flex flex-wrap items-center justify-between gap-6">
            <div>
              <div className="text-sm text-muted-foreground">Resale Readiness</div>
              <div className="text-5xl font-bold tracking-tight mt-1">{device.resaleReadiness}%</div>
              <Badge className="mt-3 bg-success/15 text-success rounded-full">
                {device.resaleReadiness >= 80 ? "Ready For Resale" : "Needs Attention"}
              </Badge>
            </div>
            <div className="h-32 w-32 rounded-full flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
              <CheckCircle2 className="h-14 w-14 text-white" />
            </div>
          </Card>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Battery Health", value: 30 },
              { label: "Diagnostic Results", value: 25 },
              { label: "Repair History", value: 20 },
              { label: "Component Quality", value: 25 },
            ].map((s) => (
              <Card key={s.label} className="p-5">
                <div className="text-sm text-muted-foreground">{s.label}</div>
                <div className="text-2xl font-bold mt-1">{s.value}%</div>
                <div className="text-xs text-muted-foreground mt-1">Contribution</div>
                <Progress value={s.value * 3} className="mt-3 h-1.5" />
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="passport" className="mt-6">
          <Card className="p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-semibold">Digital Device Passport</h2>
                <p className="text-sm text-muted-foreground">A complete, verifiable lifecycle record.</p>
              </div>
              <Button onClick={() => setShowPassport(true)}><FileCheck2 className="h-4 w-4" /> Generate Passport</Button>
            </div>
            <PassportPreview device={device} />
          </Card>
          <Dialog open={showPassport} onOpenChange={setShowPassport}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader><DialogTitle className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-primary" /> Device Passport — Issued</DialogTitle></DialogHeader>
              <PassportPreview device={device} formal />
            </DialogContent>
          </Dialog>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function PassportPreview({ device, formal }: { device: ReturnType<typeof deviceStore.getById> & {}; formal?: boolean }) {
  return (
    <div className={cn("rounded-xl border-2 p-6 md:p-8 space-y-6", formal ? "border-primary/30 bg-card" : "bg-muted/20")}>
      <div className="flex items-center justify-between border-b pb-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Device Lifecycle Trust OS</div>
            <div className="font-semibold">Verified Digital Passport</div>
          </div>
        </div>
        <div className="text-right text-xs text-muted-foreground">
          <div>Passport ID</div>
          <div className="font-mono text-foreground">DLT-{device!.id.toUpperCase()}</div>
        </div>
      </div>

      <section>
        <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Device Information</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          <div><div className="text-xs text-muted-foreground">Brand</div><div className="font-semibold">{device!.brand}</div></div>
          <div><div className="text-xs text-muted-foreground">Model</div><div className="font-semibold">{device!.model}</div></div>
          <div><div className="text-xs text-muted-foreground">IMEI / Serial</div><div className="font-mono text-sm">{device!.serial}</div></div>
        </div>
      </section>

      <section>
        <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Diagnostics Summary</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {device!.diagnostics.map((d) => (
            <div key={d.label} className="flex justify-between p-2 rounded border bg-background">
              <span className="text-sm">{d.label}</span>
              <span className="text-sm font-semibold">{d.type === "percent" ? `${d.value}%` : d.value}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Repair History</h3>
        {device!.repairs.length ? (
          <ul className="space-y-2">
            {device!.repairs.map((r) => (
              <li key={r.id} className="flex justify-between p-2 rounded border bg-background text-sm">
                <span>{r.date} · <strong>{r.type}</strong></span><span className="text-muted-foreground">{r.technician}</span>
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-muted-foreground">No repairs recorded.</p>}
      </section>

      <section>
        <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Components Used</h3>
        <div className="flex flex-wrap gap-2">
          {device!.components.map((c) => (
            <Badge key={c.name} variant="outline" className={cn("rounded-full", componentBadge[c.category])}>{c.name} · {c.category}</Badge>
          ))}
        </div>
      </section>

      <div className="grid sm:grid-cols-2 gap-4 border-t pt-6">
        <div className="rounded-lg p-4 text-white" style={{ background: "var(--gradient-primary)" }}>
          <div className="text-xs uppercase tracking-wider opacity-80">Trust Score</div>
          <div className="text-4xl font-bold mt-1">{device!.trustScore}<span className="text-xl opacity-70">/100</span></div>
        </div>
        <div className="rounded-lg p-4 bg-success text-success-foreground">
          <div className="text-xs uppercase tracking-wider opacity-80">Resale Readiness</div>
          <div className="text-4xl font-bold mt-1">{device!.resaleReadiness}%</div>
        </div>
      </div>
    </div>
  );
}
