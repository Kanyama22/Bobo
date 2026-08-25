import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Menu, X, UserCheck, Shield, Facebook, Phone, Mail, MapPin, Newspaper, Calendar, Image as GalleryIcon, Info, Target, MessageSquare
} from "lucide-react";

export const navLinks = [
  { label: "Accueil", href: "/", icon: Info },
  { label: "À propos", href: "/about", icon: Info },
  { label: "Vision & Valeurs", href: "/vision", icon: Target },
  { label: "Actualités", href: "/news", icon: Newspaper },
  { label: "Publications Officielles", href: "/publications", icon: MessageSquare },
  { label: "Événements", href: "/events", icon: Calendar },
  { label: "Galerie", href: "/gallery", icon: GalleryIcon },
  { label: "Flux Facebook", href: "/facebook", icon: Facebook },
  { label: "Contact", href: "/contact", icon: Phone },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 shadow-sm">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-mca-blue via-mca-royal to-mca-blue text-white py-2 px-4 text-xs">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1 font-medium text-amber-300">
              <MapPin className="h-3.5 w-3.5" /> Haut-Katanga, République Démocratique du Congo
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-slate-200">
              <Phone className="h-3.5 w-3.5" /> +243 810 000 000
            </span>
            <span className="hidden md:inline-flex items-center gap-1 text-slate-200">
              <Mail className="h-3.5 w-3.5" /> contact@mca-hautkatanga.org
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition-colors flex items-center gap-1 font-semibold"
            >
              <Facebook className="h-3.5 w-3.5" /> Page Facebook Officielle
            </a>
            <span className="text-slate-400">|</span>
            <Link to="/admin" className="hover:text-amber-300 transition-colors flex items-center gap-1 text-slate-200">
              <Shield className="h-3.5 w-3.5" /> Espace Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="h-12 w-12 rounded-full bg-mca-blue p-0.5 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center border-2 border-amber-400">
            <div className="h-full w-full rounded-full bg-gradient-to-br from-amber-400 via-mca-royal to-mca-blue flex items-center justify-center font-bold text-white text-lg tracking-wider">
              MCA
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-tight text-mca-blue leading-none">
              MCA <span className="text-amber-600 font-bold">HAUT-KATANGA</span>
            </span>
            <span className="text-[10px] text-slate-500 font-medium tracking-wide uppercase mt-1">
              Mobilisation • Union • Développement
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? "bg-mca-blue text-white shadow-sm font-semibold"
                    : "text-slate-700 hover:bg-slate-100 hover:text-mca-blue"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Button
            asChild
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold rounded-full shadow-md hover:shadow-lg transition-all"
          >
            <Link to="/membership" className="flex items-center gap-2">
              <UserCheck className="h-4 w-4" /> Devenir Membre
            </Link>
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 px-4 py-4 shadow-xl">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-mca-blue text-white font-semibold"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2">
              <Button
                asChild
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold justify-center"
                onClick={() => setIsOpen(false)}
              >
                <Link to="/membership">
                  <UserCheck className="h-4 w-4 mr-2" /> Formulaire d'Adhésion
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full justify-center text-slate-700 border-slate-300"
                onClick={() => setIsOpen(false)}
              >
                <Link to="/admin">
                  <Shield className="h-4 w-4 mr-2" /> Administration
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
