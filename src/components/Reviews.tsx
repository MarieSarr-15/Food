import { FaStar, FaQuoteLeft } from "react-icons/fa";
import { motion } from "framer-motion";

const reviews = [
  { name: "Mouhamed Ndiaye", text: "Les meilleurs tacos de Dakar ! Livraison ultra rapide, tout était encore chaud. 🔥", rating: 5 },
  { name: "Marie Sarr", text: "Le combo burger est énorme et délicieux. Je recommande à 100%.", rating: 5 },
  { name: "Ibrahima Senghor", text: "Service au top, prix raisonnable et qualité au rendez-vous.", rating: 5 },
];

export function Reviews() {
  return (
    <section id="avis" className="py-20 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-flame font-semibold tracking-widest text-sm uppercase">Avis clients</p>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-2">Ils nous <span className="text-gradient-flame">adorent</span></h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl p-6 bg-card border border-border shadow-card hover:shadow-glow transition-shadow"
            >
              <FaQuoteLeft className="text-flame text-2xl mb-3" />
              <p className="text-foreground/90 leading-relaxed">{r.text}</p>
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
                <span className="font-bold">{r.name}</span>
                <span className="flex text-flame">{[...Array(r.rating)].map((_, k) => <FaStar key={k} />)}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
