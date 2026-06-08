import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { deviceStore } from "@/lib/device-store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/_app/devices/add")({
  head: () => ({ meta: [{ title: "Add Device — Trust OS" }] }),
  component: AddDevicePage,
});

function AddDevicePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", brand: "", model: "", type: "Smartphone" as "Smartphone" | "Laptop", serial: "", owner: "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const d = deviceStore.add(form);
    navigate({ to: "/devices/$id", params: { id: d.id } });
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link to="/devices" className="text-sm text-muted-foreground inline-flex items-center gap-1 hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to devices
      </Link>
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Register a new device</h1>
        <p className="text-muted-foreground mt-1">Start a new lifecycle record. You can update diagnostics and repairs afterward.</p>
      </div>
      <Card className="p-8">
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="name">Device Name</Label>
            <Input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. iPhone 14 Pro - Unit A" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="brand">Brand</Label>
            <Input id="brand" required value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} placeholder="Apple" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="model">Model</Label>
            <Input id="model" required value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} placeholder="iPhone 14 Pro" />
          </div>
          <div className="space-y-2">
            <Label>Device Type</Label>
            <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v as "Smartphone" | "Laptop" })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Smartphone">Smartphone</SelectItem>
                <SelectItem value="Laptop">Laptop</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="serial">IMEI / Serial Number</Label>
            <Input id="serial" required value={form.serial} onChange={(e) => setForm({ ...form, serial: e.target.value })} />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="owner">Owner Name</Label>
            <Input id="owner" required value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} />
          </div>
          <div className="md:col-span-2 flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => navigate({ to: "/devices" })}>Cancel</Button>
            <Button type="submit">Register Device</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
