import { useState } from "react";
import { motion } from "framer-motion";
import { CATEGORIES, PRODUCTS, type Category } from "@/lib/products";
import { ProductCard } from "./ProductCard";

export function Menu() {
  const [cat, setCat] = useState<Category | "Tous">("Tous");
  const list = cat === "Tous" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat);

  return (
    <section id="menu" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="text-flame font-semibold tracking-widest text-sm uppercase">Notre menu</p>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-2">
            Choisissez votre <span className="text-gradient-flame">favori</span>
          </h2>
          <p className="text-muted-foreground mt-3">Des produits frais, généreux et préparés à la commande.</p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10">
          {(["Tous", ...CATEGORIES] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all border ${
                cat === c
                  ? "bg-gradient-flame text-white border-transparent shadow-glow"
                  : "bg-surface border-border text-muted-foreground hover:text-foreground hover:bg-surface-elevated"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
