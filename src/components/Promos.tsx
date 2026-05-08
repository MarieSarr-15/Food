import { motion } from "framer-motion";
import { FaFire, FaPercent, FaGift } from "react-icons/fa";

const promos = [
  { icon: FaFire, title: "Combo Tacos -20%", desc: "Tacos + frites + boisson à prix réduit toute la semaine.", tag: "Hot" },
  { icon: FaPercent, title: "Étudiants -15%", desc: "Sur présentation de votre carte étudiante.", tag: "Étudiants" },
  { icon: FaGift, title: "1 acheté = 1 offert", desc: "Sur les sandwichs tous les mardis soir.", tag: "Mardi" },
];

export function Promos() {
  return (
    <section id="promos" className="py-20 md:py-24 bg-surface">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-flame font-semibold tracking-widest text-sm uppercase">Promotions</p>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-2">Offres <span className="text-gradient-flame">brûlantes</span></h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {promos.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-2xl p-6 bg-card border border-border overflow-hidden hover:shadow-glow transition-shadow group"
            >
              <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-gradient-flame opacity-20 blur-2xl group-hover:opacity-40 transition-opacity" />
              <div className="relative space-y-3">
                <div className="grid place-items-center w-12 h-12 rounded-xl bg-gradient-flame text-white shadow-glow">
                  <p.icon />
                </div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-flame">{p.tag}</span>
                <h3 className="text-2xl font-extrabold">{p.title}</h3>
                <p className="text-muted-foreground">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
