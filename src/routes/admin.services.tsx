import { createFileRoute } from "@tanstack/react-router";
import { SimpleCrud } from "@/components/admin/SimpleCrud";

export const Route = createFileRoute("/admin/services")({
  component: () => (
    <SimpleCrud
      table="services"
      title="Services"
      description="Manage the service offerings shown on your public site."
      displayField="title"
      fields={[
        { name: "title", label: "Title" },
        { name: "slug", label: "Slug (e.g. shopify-development)" },
        { name: "summary", label: "Summary", type: "textarea" },
        { name: "description", label: "Full description", type: "textarea" },
        { name: "icon", label: "Icon name (lucide)" },
        { name: "price_from", label: "Price from", type: "number" },
        { name: "sort_order", label: "Sort order", type: "number" },
        { name: "featured", label: "Featured", type: "switch" },
        { name: "published", label: "Published", type: "switch" },
      ]}
    />
  ),
});
