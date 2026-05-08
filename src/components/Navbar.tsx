import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { FaShoppingBag, FaBars, FaTimes } from "react-icons/fa";
import { GiTacos } from "react-icons/gi";
import { useCart } from "@/lib/cart";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/#menu", label: "Menu" },
  { to: "/#promos", label: "Promotions" },
  { to: "/#avis", label: "Avis" },
  { to: "/#contact", label: "Contact" },
];

export function Navbar() {
  const { count, setOpen } = useCart();
  const [m, setM] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 glass border-b border-border">
      <div className="container mx-auto flex items-center justify-between px-4 h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-flame shadow-glow group-hover:scale-110 transition-transform">
            <GiTacos className="text-white text-xl" />
          </span>
          <span className="text-xl md:text-2xl font-extrabold tracking-tight">
            food<span className="text-gradient-flame">Rush</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.to} href={l.to} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group">
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-flame transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-full bg-gradient-flame px-4 py-2 md:px-5 md:py-2.5 text-sm font-semibold text-white shadow-glow hover:scale-105 active:scale-95 transition-transform"
          >
            <FaShoppingBag />
            <span className="hidden sm:inline">Panier</span>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 grid place-items-center min-w-5 h-5 px-1 rounded-full bg-foreground text-background text-xs font-bold">
                {count}
              </span>
            )}
          </button>
          <button className="md:hidden text-xl p-2" onClick={() => setM((v) => !v)} aria-label="Menu">
            {m ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {m && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-border bg-surface"
          >
            <div className="flex flex-col px-4 py-4 gap-3">
              {links.map((l) => (
                <a key={l.to} href={l.to} onClick={() => setM(false)} className="py-2 text-foreground font-medium">
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
