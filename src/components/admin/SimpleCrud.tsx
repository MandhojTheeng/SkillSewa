import { useEffect, useState } from "react";
import { supabase } from "@/integration/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

type Field = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "switch" | "number";
};

type Props = {
  table: "services" | "projects" | "blog_posts";
  title: string;
  description: string;
  fields: Field[];
  displayField: string;
};

export function SimpleCrud({ table, title, description, fields, displayField }: Props) {
  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from(table)
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    setItems(data ?? []);
    setLoading(false);
  };

  useEffect(() => { load(); }, [table]);

  const blank = () => {
    const obj: Record<string, unknown> = {};
    fields.forEach((f) => { obj[f.name] = f.type === "switch" ? false : ""; });
    return obj;
  };

  const save = async () => {
    if (!editing) return;
    const payload = { ...editing };
    // Coerce numbers
    fields.forEach((f) => {
      if (f.type === "number" && payload[f.name] !== "" && payload[f.name] != null) {
        payload[f.name] = Number(payload[f.name]);
      }
      if (f.type === "number" && (payload[f.name] === "" || payload[f.name] == null)) {
        delete payload[f.name];
      }
    });

    const id = payload.id as string | undefined;
    delete payload.id;
    delete payload.created_at;
    delete payload.updated_at;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const client = supabase.from(table) as any;
    const { error } = id
      ? await client.update(payload).eq("id", id)
      : await client.insert(payload);
    if (error) return toast.error(error.message);
    toast.success(id ? "Updated" : "Created");
    setEditing(null);
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this item?")) return;
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) return toast.error(error.message);
    load();
  };

  return (
    <div className="p-10 max-w-5xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          <p className="text-muted-foreground mt-2">{description}</p>
        </div>
        <Button onClick={() => setEditing(blank())}>+ New</Button>
      </div>

      {editing && (
        <div className="mt-6 border border-border rounded-lg p-6 bg-card space-y-4">
          <h2 className="font-semibold">{editing.id ? "Edit" : "Create"}</h2>
          {fields.map((f) => (
            <div key={f.name} className="space-y-2">
              <Label htmlFor={f.name}>{f.label}</Label>
              {f.type === "textarea" ? (
                <Textarea
                  id={f.name}
                  value={(editing[f.name] as string) ?? ""}
                  onChange={(e) => setEditing({ ...editing, [f.name]: e.target.value })}
                  rows={5}
                />
              ) : f.type === "switch" ? (
                <div className="flex items-center gap-3">
                  <Switch
                    checked={!!editing[f.name]}
                    onCheckedChange={(v) => setEditing({ ...editing, [f.name]: v })}
                  />
                  <span className="text-sm text-muted-foreground">
                    {editing[f.name] ? "Yes" : "No"}
                  </span>
                </div>
              ) : (
                <Input
                  id={f.name}
                  type={f.type === "number" ? "number" : "text"}
                  value={(editing[f.name] as string) ?? ""}
                  onChange={(e) => setEditing({ ...editing, [f.name]: e.target.value })}
                />
              )}
            </div>
          ))}
          <div className="flex gap-2 pt-2">
            <Button onClick={save}>Save</Button>
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
          </div>
        </div>
      )}

      <div className="mt-8 space-y-2">
        {loading ? (
          <p className="text-muted-foreground">Loading…</p>
        ) : items.length === 0 ? (
          <p className="text-muted-foreground">No items yet.</p>
        ) : (
          items.map((item) => (
            <div
              key={item.id as string}
              className="flex items-center justify-between border border-border rounded-lg p-4 bg-card"
            >
              <div className="min-w-0">
                <p className="font-medium truncate">{(item[displayField] as string) || "Untitled"}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {(item.slug as string) ?? ""}
                  {" · "}
                  {item.published ? "Published" : "Draft"}
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <Button size="sm" variant="outline" onClick={() => setEditing(item)}>Edit</Button>
                <Button size="sm" variant="ghost" onClick={() => remove(item.id as string)}>Delete</Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
