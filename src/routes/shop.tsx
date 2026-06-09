import { createFileRoute } from "@tanstack/react-router";
import { Nav, Shop, Footer } from "@/components/site";

export const Route = createFileRoute("/shop")({
  component: ShopPage,
});

function ShopPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Shop />
      <Footer />
    </div>
  );
}