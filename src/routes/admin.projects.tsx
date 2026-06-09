import { createFileRoute } from "@tanstack/react-router";
import { SimpleCrud } from "@/components/admin/SimpleCrud";

export const Route = createFileRoute("/admin/projects")({
  component: () => (
    <SimpleCrud
      table="projects"
      title="Projects"
      description="Case studies and portfolio entries."
      displayField="title"
      fields={[
        { name: "title", label: "Title" },
        { name: "slug", label: "Slug" },
        { name: "client", label: "Client" },
        { name: "summary", label: "Summary", type: "textarea" },
        { name: "description", label: "Full description", type: "textarea" },
        { name: "cover_image", label: "Cover image URL" },
        { name: "featured", label: "Featured", type: "switch" },
        { name: "published", label: "Published", type: "switch" },
      ]}
    />
  ),
});
