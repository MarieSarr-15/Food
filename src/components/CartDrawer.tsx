import { AnimatePresence, motion } from "framer-motion";
import { FaTimes, FaMinus, FaPlus, FaTrash, FaWhatsapp, FaShoppingBag } from "react-icons/fa";
import { useCart } from "@/lib/cart";
import { formatFCFA } from "@/lib/products";

const WHATSAPP_NUMBER = "33123456789"; // change this to your real number

export function CartDrawer() {
  const { open, setOpen, items, setQty, remove, total, clear } = useCart();

  const orderOnWhatsApp = () => {
    if (items.length === 0) return;
    const lines = items.map((i) => `• ${i.qty}x ${i.name} — ${formatFCFA(i.price * i.qty)}`).join("\n");
    const msg = `Bonjour foodRush 👋, je souhaite commander :\n\n${lines}\n\n*Total : ${formatFCFA(total)}*`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-background/70 backdrop-blur-sm z-[60]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:max-w-md bg-surface border-l border-border z-[70] flex flex-col"
          >
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h3 className="text-xl font-extrabold flex items-center gap-2">
                <FaShoppingBag className="text-flame" /> Votre commande
              </h3>
              <button onClick={() => setOpen(false)} className="p-2 rounded-full hover:bg-card">
                <FaTimes />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 && (
                <div className="text-center py-20 text-muted-foreground">
                  <FaShoppingBag className="mx-auto text-5xl mb-4 opacity-40" />
                  <p>Votre panier est vide</p>
                </div>
              )}
              {items.map((i) => (
                <div key={i.id} className="flex gap-3 p-3 rounded-xl bg-card border border-border">
                  <img src={i.image} alt={i.name} className="w-20 h-20 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-bold truncate">{i.name}</h4>
                      <button onClick={() => remove(i.id)} className="text-muted-foreground hover:text-destructive">
                        <FaTrash className="text-sm" />
                      </button>
                    </div>
                    <p className="text-sm text-gradient-flame font-bold">{formatFCFA(i.price * i.qty)}</p>
                    <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-border bg-surface">
                      <button onClick={() => setQty(i.id, i.qty - 1)} className="p-2 hover:text-flame"><FaMinus className="text-xs" /></button>
                      <span className="w-6 text-center font-bold">{i.qty}</span>
                      <button onClick={() => setQty(i.id, i.qty + 1)} className="p-2 hover:text-flame"><FaPlus className="text-xs" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border p-5 space-y-4 bg-surface-elevated">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total</span>
                <span className="text-2xl font-extrabold text-gradient-flame">{formatFCFA(total)}</span>
              </div>
              <button
                onClick={orderOnWhatsApp}
                disabled={items.length === 0}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 font-bold text-white shadow-glow hover:scale-[1.02] active:scale-95 transition-transform disabled:opacity-40 disabled:hover:scale-100"
              >
                <FaWhatsapp className="text-xl" /> Commander sur WhatsApp
              </button>
              {items.length > 0 && (
                <button onClick={clear} className="w-full text-sm text-muted-foreground hover:text-destructive">
                  Vider le panier
                </button>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
