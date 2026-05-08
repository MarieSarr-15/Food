import { FaInstagram, FaFacebook, FaTiktok, FaWhatsapp, FaMapMarkerAlt, FaPhone, FaClock, FaEnvelope } from "react-icons/fa";
import { GiTacos } from "react-icons/gi";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 grid md:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-flame shadow-glow">
              <GiTacos className="text-white text-xl" />
            </span>
            <span className="text-2xl font-extrabold">food<span className="text-gradient-flame">Rush</span></span>
          </div>
          <p className="text-muted-foreground text-sm">Le goût qui enflamme votre journée. Tacos, burgers et plus encore — livrés chauds chez vous.</p>
          <div className="flex gap-3">
            {[FaInstagram, FaFacebook, FaTiktok, FaWhatsapp].map((Icon, i) => (
              <a key={i} href="#" className="grid place-items-center w-10 h-10 rounded-full bg-card border border-border hover:bg-gradient-flame hover:border-transparent hover:text-white transition-all">
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-4">Menu</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#menu" className="hover:text-foreground">Tacos</a></li>
            <li><a href="#menu" className="hover:text-foreground">Burgers</a></li>
            <li><a href="#menu" className="hover:text-foreground">Sandwichs</a></li>
            <li><a href="#menu" className="hover:text-foreground">Combos</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4">Infos</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#promos" className="hover:text-foreground">Promotions</a></li>
            <li><a href="#avis" className="hover:text-foreground">Avis clients</a></li>
            <li><a href="#" className="hover:text-foreground">Mentions légales</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><FaMapMarkerAlt className="text-flame mt-1" /> Route des Almadies, Dakar</li>
            <li className="flex items-center gap-2"><FaPhone className="text-flame" /> +221 77 885 77 36</li>
            <li className="flex items-center gap-2"><FaEnvelope className="text-flame" /> foodRush@gmail.com</li>
            <li className="flex items-center gap-2"><FaClock className="text-flame" /> 11h — 23h tous les jours</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-6 border-t border-border text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} foodRush. Tous droits réservés.
      </div>
    </footer>
  );
}
