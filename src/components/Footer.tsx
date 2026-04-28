import { Instagram, Facebook, Mail } from "lucide-react";
import logo from "@/assets/logo.jpeg";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-2 font-display text-2xl">
              <img src={logo} alt="Logo" className="h-9 w-9 rounded-full shadow-card border border-border object-cover" />
              Bobo<span className="text-accent">·</span>Market
            </a>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Livraison de fruits et légumes  frais, importante et locaux et de saison,  cueillis chez nos producteurs,  déposés à votre porte
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#" className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground transition-smooth hover:border-foreground hover:text-foreground" aria-label="Instagram"><Instagram className="h-4 w-4" /></a>
              <a href="#" className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground transition-smooth hover:border-foreground hover:text-foreground" aria-label="Facebook"><Facebook className="h-4 w-4" /></a>
              <a href="mailto:bobomarket229@gmail.com" className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground transition-smooth hover:border-foreground hover:text-foreground" aria-label="Mail"><Mail className="h-4 w-4" /></a>
            </div>
          </div>

          <div>
            <p className="font-display text-lg">Bobo-Market</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><a href="#catalogue" className="hover:text-foreground">Catalogue</a></li>
              <li><a href="#process" className="hover:text-foreground">Livraison</a></li>
              <li><a href="#" className="hover:text-foreground">Recettes</a></li>
            </ul>
          </div>

          <div>
            <p className="font-display text-lg">Aide</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">FAQ</a></li>
              <li><a href="#" className="hover:text-foreground">Contact</a></li>
              <li><a href="#" className="hover:text-foreground">CGV</a></li>
              <li><a href="#" className="hover:text-foreground">Mentions légales</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex items-center justify-center border-t border-border pt-8 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Bobo-Market. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};