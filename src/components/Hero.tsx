import { motion } from "framer-motion";
import { FaArrowRight, FaFire } from "react-icons/fa";
import hero from "@/assets/hero-tacos.jpg";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] pt-16 md:pt-20 overflow-hidden">
      {/* Background gradient layers */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-background" />
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img src={hero} alt="Tacos foodRush" className="w-full h-full object-cover opacity-60" width={1536} height={1024} />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
        {/* Animated glows */}
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -left-20 w-[36rem] h-[36rem] rounded-full bg-brand/30 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-0 w-[40rem] h-[40rem] rounded-full bg-flame/30 blur-[140px]"
        />
      </div>

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center min-h-[calc(100svh-5rem)] py-12">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
          }}
          className="space-y-6 max-w-xl"
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-flame opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-flame" />
            </span>
            Livraison en 30 min — ouvert maintenant
          </motion.div>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.7 }}
            className="text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-tight"
          >
            Le goût qui{" "}
            <span className="relative inline-block">
              <span className="text-gradient-flame">enflamme</span>
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
                className="absolute left-0 -bottom-1 h-1 w-full rounded-full bg-gradient-flame origin-left"
              />
            </span>{" "}
            votre journée.
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="text-lg text-muted-foreground"
          >
            Tacos, burgers, sandwichs et combos préparés frais. Commandez en quelques clics et savourez
            le meilleur du fast-food premium chez vous.
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="flex flex-wrap gap-3"
          >
            <motion.a
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-flame px-7 py-4 font-semibold text-white shadow-glow"
            >
              <FaFire /> Commander maintenant <FaArrowRight />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              href="#promos"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 backdrop-blur px-7 py-4 font-semibold text-foreground hover:bg-surface-elevated transition-colors"
            >
              Voir les promos
            </motion.a>
          </motion.div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
          className="hidden lg:block relative"
        >
          <div className="relative animate-float">
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -inset-10 bg-gradient-flame rounded-full blur-3xl"
            />
            <img src={hero} alt="" className="relative rounded-3xl shadow-glow w-full h-[520px] object-cover ring-1 ring-border" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
