import { Link } from "react-router-dom";
import { Facebook, Phone, Mail, MapPin, UserCheck, Shield, ChevronRight, Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t-4 border-amber-500">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">

          {/* Identity & Motto */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-mca-blue p-0.5 border border-amber-400 flex items-center justify-center font-bold text-white text-base">
                MCA
              </div>
              <span className="font-extrabold text-lg text-white tracking-wide">
                MCA / HAUT-KATANGA
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Le parti politique engagé pour le progrès socio-économique, la justice, le développement local et la souveraineté du Haut-Katanga et de la RDC.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-transform hover:scale-110"
                aria-label="Facebook Page"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <Link
                to="/admin"
                className="h-9 w-9 rounded-full bg-slate-800 hover:bg-slate-700 text-amber-400 flex items-center justify-center transition-transform hover:scale-110"
                title="Espace Administrateur"
              >
                <Shield className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 border-l-4 border-amber-500 pl-3">
              Navigation Rapide
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-amber-400 flex items-center gap-2 transition-colors">
                  <ChevronRight className="h-3.5 w-3.5 text-amber-500" /> Page d'accueil
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 flex items-center gap-2 transition-colors">
                  <ChevronRight className="h-3.5 w-3.5 text-amber-500" /> À propos du Parti
                </Link>
              </li>
              <li>
                <Link to="/vision" className="hover:text-amber-400 flex items-center gap-2 transition-colors">
                  <ChevronRight className="h-3.5 w-3.5 text-amber-500" /> Vision, Mission & Valeurs
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-amber-400 flex items-center gap-2 transition-colors">
                  <ChevronRight className="h-3.5 w-3.5 text-amber-500" /> Actualités & Communiqués
                </Link>
              </li>
              <li>
                <Link to="/publications" className="hover:text-amber-400 flex items-center gap-2 transition-colors">
                  <ChevronRight className="h-3.5 w-3.5 text-amber-500" /> Publications Officielle Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Actions & Engagement */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 border-l-4 border-amber-500 pl-3">
              Vie du Parti
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/membership" className="hover:text-amber-400 flex items-center gap-2 transition-colors text-amber-400 font-semibold">
                  <UserCheck className="h-4 w-4" /> Formulaire d'Adhésion
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-amber-400 flex items-center gap-2 transition-colors">
                  <ChevronRight className="h-3.5 w-3.5 text-amber-500" /> Agenda des Événements
                </Link>
              </li>
              <li>
                <Link to="/facebook" className="hover:text-amber-400 flex items-center gap-2 transition-colors">
                  <ChevronRight className="h-3.5 w-3.5 text-amber-500" /> Direct Facebook Sync
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-amber-400 flex items-center gap-2 transition-colors">
                  <ChevronRight className="h-3.5 w-3.5 text-amber-500" /> Galerie Photos & Vidéos
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-400 flex items-center gap-2 transition-colors">
                  <ChevronRight className="h-3.5 w-3.5 text-amber-500" /> Nous Contacter
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 border-l-4 border-amber-500 pl-3">
              Siège Provincial
            </h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <span>Avenue Kilela Balanda, Lubumbashi, Province du Haut-Katanga, RDC</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-amber-500 shrink-0" />
                <span>+243 810 000 000 / +243 990 000 000</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-amber-500 shrink-0" />
                <span>contact@mca-hautkatanga.org</span>
              </div>
              <div className="pt-2 text-xs text-slate-400">
                <span className="font-semibold text-slate-300">Circonscriptions:</span> Lubumbashi, Likasi, Kipushi, Kasenga, Kambove, Sakania, Mitwaba.
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} MCA Haut-Katanga. Tous droits réservés.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Pour un Haut-Katanga fort, uni et prospère</span>
            <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500 inline ml-1" />
          </div>
        </div>
      </div>
    </footer>
  );
};
