import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useDevices } from "@/lib/device-store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/devices/")({
  head: () => ({ meta: [{ title: "Devices — Trust OS" }] }),
  component: DevicesPage,
});

const statusStyles: Record<string, string> = {
  Active: "bg-primary/10 text-primary",
  "Under Repair": "bg-warning/15 text-warning-foreground/90",
  "Ready For Resale": "bg-success/15 text-success",
  Retired: "bg-muted text-muted-foreground",
};

function DevicesPage() {
  const devices = useDevices();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = devices.filter((d) => {
    const matchSearch = [d.name, d.brand, d.model, d.serial, d.owner].some((f) => f.toLowerCase().includes(search.toLowerCase()));
    const matchStatus = statusFilter === "all" || d.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Devices</h1>
          <p className="text-muted-foreground mt-1">Track every device through its lifecycle.</p>
        </div>
        <Button asChild>
          <Link to="/devices/add"><Plus className="h-4 w-4" /> Add Device</Link>
        </Button>
      </div>

      <Card className="p-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, serial, owner…" className="pl-9" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[200px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Under Repair">Under Repair</SelectItem>
            <SelectItem value="Ready For Resale">Ready For Resale</SelectItem>
            <SelectItem value="Retired">Retired</SelectItem>
          </SelectContent>
        </Select>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="text-left font-medium px-6 py-3">Device</th>
                <th className="text-left font-medium px-6 py-3">Brand</th>
                <th className="text-left font-medium px-6 py-3">Model</th>
                <th className="text-left font-medium px-6 py-3">IMEI / Serial</th>
                <th className="text-left font-medium px-6 py-3">Status</th>
                <th className="text-left font-medium px-6 py-3">Trust Score</th>
                <th className="text-right font-medium px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map((d) => (
                <tr key={d.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-medium">{d.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">{d.brand}</td>
                  <td className="px-6 py-4 text-muted-foreground">{d.model}</td>
                  <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{d.serial}</td>
                  <td className="px-6 py-4">
                    <Badge className={cn("rounded-full font-medium", statusStyles[d.status])} variant="secondary">{d.status}</Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${d.trustScore}%`, background: "var(--gradient-primary)" }} />
                      </div>
                      <span className="font-semibold">{d.trustScore}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button asChild size="sm" variant="ghost">
                      <Link to="/devices/$id" params={{ id: d.id }}><Eye className="h-4 w-4" /> View</Link>
                    </Button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-6 py-12 text-center text-muted-foreground">No devices match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
