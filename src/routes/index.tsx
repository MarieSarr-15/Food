import { createFileRoute } from "@tanstack/react-router";
import { CartProvider } from "@/lib/cart";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Menu } from "@/components/Menu";
import { Promos } from "@/components/Promos";
import { Reviews } from "@/components/Reviews";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "foodRush — Tacos, burgers & fast-food premium livrés chez vous" },
      { name: "description", content: "Commandez vos tacos, burgers, sandwichs et combos préparés frais chez foodRush. Livraison rapide en 30 minutes." },
      { property: "og:title", content: "foodRush — Le goût qui enflamme votre journée" },
      { property: "og:description", content: "Tacos, burgers et fast-food premium livrés en 30 minutes." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main>
          <Hero />
          <Menu />
          <Promos />
          <Reviews />
          <Contact />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
