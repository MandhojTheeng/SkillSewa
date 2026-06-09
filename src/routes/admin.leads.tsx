import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/leads")({
  component: LeadsPage,
});

type Lead = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  budget: string | null;
  message: string;
  status: string;
  created_at: string;
};

function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    setLeads((data ?? []) as Lead[]);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("leads").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Updated");
    load();
  };

  const deleteLead = async (id: string) => {
    if (!confirm("Delete this lead?")) return;
    const { error } = await supabase.from("leads").delete().eq("id", id);
    if (error) return toast.error(error.message);
    load();
  };

  return (
    <div className="p-10 max-w-6xl">
      <h1 className="text-3xl font-bold tracking-tight">Leads</h1>
      <p className="text-muted-foreground mt-2">Contact form submissions and inbound inquiries.</p>

      {loading ? (
        <p className="mt-8 text-muted-foreground">Loading…</p>
      ) : leads.length === 0 ? (
        <p className="mt-8 text-muted-foreground">No leads yet.</p>
      ) : (
        <div className="mt-8 space-y-3">
          {leads.map((l) => (
            <div key={l.id} className="border border-border rounded-lg p-5 bg-card">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold">{l.name}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                      {l.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {l.email}{l.company && ` · ${l.company}`}{l.phone && ` · ${l.phone}`}
                    {l.budget && ` · Budget: ${l.budget}`}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {new Date(l.created_at).toLocaleDateString()}
                </span>
              </div>
              <p className="mt-3 text-sm whitespace-pre-wrap">{l.message}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button size="sm" variant="outline" onClick={() => updateStatus(l.id, "contacted")}>
                  Mark contacted
                </Button>
                <Button size="sm" variant="outline" onClick={() => updateStatus(l.id, "won")}>
                  Mark won
                </Button>
                <Button size="sm" variant="outline" onClick={() => updateStatus(l.id, "lost")}>
                  Mark lost
                </Button>
                <Button size="sm" variant="ghost" onClick={() => deleteLead(l.id)}>
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
