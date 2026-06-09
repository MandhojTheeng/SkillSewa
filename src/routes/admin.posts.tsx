import { createFileRoute } from "@tanstack/react-router";
import { SimpleCrud } from "@/components/admin/SimpleCrud";

export const Route = createFileRoute("/admin/posts")({
  component: () => (
    <SimpleCrud
      table="blog_posts"
      title="Blog posts"
      description="Insights, articles, and updates."
      displayField="title"
      fields={[
        { name: "title", label: "Title" },
        { name: "slug", label: "Slug" },
        { name: "excerpt", label: "Excerpt", type: "textarea" },
        { name: "content", label: "Content (Markdown)", type: "textarea" },
        { name: "cover_image", label: "Cover image URL" },
        { name: "author", label: "Author" },
        { name: "published", label: "Published", type: "switch" },
      ]}
    />
  ),
});
