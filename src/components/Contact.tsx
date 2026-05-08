import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { FaMapMarkerAlt, FaPhone, FaClock, FaPaperPlane, FaCheckCircle, FaEnvelope } from "react-icons/fa";

const schema = z.object({
  name: z.string().trim().min(2, "Nom trop court").max(80),
  email: z.string().trim().email("Email invalide").max(160),
  phone: z.string().trim().min(6, "Numéro invalide").max(30),
  message: z.string().trim().min(5, "Message trop court").max(800),
});

type FormState = z.infer<typeof schema>;

export function Contact() {
  const [data, setData] = useState<FormState>({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData((d) => ({ ...d, [k]: e.target.value }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(data);
    if (!r.success) {
      const errs: Partial<Record<keyof FormState, string>> = {};
      r.error.issues.forEach((i) => {
        const key = i.path[0] as keyof FormState;
        errs[key] = i.message;
      });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSent(true);
    setData({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-background relative overflow-hidden">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full bg-brand/10 blur-[140px] -z-0" />
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-flame font-semibold tracking-widest text-sm uppercase">Contact</p>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-2">
            Une <span className="text-gradient-flame">question</span> ? Écrivez-nous
          </h2>
          <p className="text-muted-foreground mt-3">Notre équipe vous répond dans l'heure.</p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4"
          >
            {[
              { Icon: FaMapMarkerAlt, title: "Adresse", text: "Route des Almadies, Dakar" },
              { Icon: FaPhone, title: "Téléphone", text: "+221 77 885 77 36" },
              { Icon: FaEnvelope, title: "Email", text: "foodRush@gmail.com" },
              { Icon: FaClock, title: "Horaires", text: "11h — 23h tous les jours" },
            ].map(({ Icon, title, text }) => (
              <div key={title} className="flex gap-4 p-5 rounded-2xl bg-card border border-border hover:shadow-glow transition-shadow">
                <div className="grid place-items-center w-12 h-12 rounded-xl bg-gradient-flame text-white shrink-0 shadow-glow">
                  <Icon />
                </div>
                <div>
                  <h4 className="font-bold">{title}</h4>
                  <p className="text-muted-foreground text-sm">{text}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 rounded-2xl bg-card border border-border p-6 md:p-8 space-y-4 shadow-card"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Nom" error={errors.name}>
                <input
                  type="text"
                  value={data.name}
                  onChange={update("name")}
                  className="input"
                  placeholder="Votre nom"
                  maxLength={80}
                />
              </Field>
              <Field label="Téléphone" error={errors.phone}>
                <input
                  type="tel"
                  value={data.phone}
                  onChange={update("phone")}
                  className="input"
                  placeholder="+221 77 ..."
                  maxLength={30}
                />
              </Field>
            </div>
            <Field label="Email" error={errors.email}>
              <input
                type="email"
                value={data.email}
                onChange={update("email")}
                className="input"
                placeholder="vous@exemple.com"
                maxLength={160}
              />
            </Field>
            <Field label="Message" error={errors.message}>
              <textarea
                value={data.message}
                onChange={update("message")}
                rows={5}
                className="input resize-none"
                placeholder="Votre message..."
                maxLength={800}
              />
            </Field>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-flame px-6 py-4 font-bold text-white shadow-glow"
            >
              {sent ? (
                <>
                  <FaCheckCircle /> Message envoyé !
                </>
              ) : (
                <>
                  <FaPaperPlane /> Envoyer le message
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold mb-1.5 inline-block">{label}</span>
      {children}
      {error && <span className="text-xs text-destructive mt-1 block">{error}</span>}
    </label>
  );
}
