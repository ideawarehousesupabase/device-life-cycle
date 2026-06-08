import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getSession, updateSession, logout, type SessionUser } from "@/lib/auth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogOut } from "lucide-react";

export const Route = createFileRoute("/_app/profile")({
  head: () => ({ meta: [{ title: "Profile — Trust OS" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [form, setForm] = useState({ name: "", email: "" });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const s = getSession();
    if (s) { setUser(s); setForm({ name: s.name, email: s.email }); }
  }, []);

  if (!user) return null;

  function save(e: React.FormEvent) {
    e.preventDefault();
    updateSession(form);
    setUser({ ...user!, ...form });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-muted-foreground mt-1">Manage your account details.</p>
      </div>
      <Card className="p-6 md:p-8">
        <div className="flex items-center gap-4 pb-6 border-b">
          <div className="h-16 w-16 rounded-full flex items-center justify-center text-white text-2xl font-bold" style={{ background: "var(--gradient-primary)" }}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="text-lg font-semibold">{user.name}</div>
            <div className="text-sm text-muted-foreground">{user.email}</div>
          </div>
        </div>
        <form onSubmit={save} className="space-y-4 pt-6">
          <div className="space-y-2"><Label htmlFor="name">Full Name</Label><Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          {saved && <p className="text-sm text-success">Profile updated.</p>}
          <div className="flex justify-between items-center pt-2">
            <Button type="button" variant="outline" onClick={() => { logout(); navigate({ to: "/login" }); }}>
              <LogOut className="h-4 w-4" /> Logout
            </Button>
            <Button type="submit">Save changes</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
