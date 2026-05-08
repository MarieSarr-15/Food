import { motion } from "framer-motion";
import { FaPlus } from "react-icons/fa";
import { type Product, formatFCFA } from "@/lib/products";
import { useCart } from "@/lib/cart";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group relative rounded-2xl bg-card border border-border overflow-hidden shadow-card hover:shadow-glow transition-all"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={768}
          height={576}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-gradient-flame px-3 py-1 text-xs font-bold text-white shadow-glow">
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-bold text-lg leading-tight">{product.name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-1">{product.description}</p>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xl font-extrabold text-gradient-flame">{formatFCFA(product.price)}</span>
          <button
            onClick={() => add(product)}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-flame px-4 py-2 text-sm font-semibold text-white shadow-glow hover:scale-105 active:scale-95 transition-transform"
          >
            <FaPlus className="text-xs" /> Ajouter
          </button>
        </div>
      </div>
    </motion.div>
  );
}
