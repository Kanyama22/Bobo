import { Menu, ShoppingBasket, User } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";

const links = [
  { label: "Accueil", href: "/" },
  { label: "Boutique", href: "/catalogue" },
  { label: "Comment ça marche", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export const Navbar = () => {
  const { itemCount, setOpen } = useCart();
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-4 md:h-20">
        <Link to="/" className="flex items-center gap-2 font-display text-xl md:text-2xl">
          <img src={logo} alt="Logo" className="h-9 w-9 rounded-full shadow-card border border-border object-cover" />
          <span className="font-semibold tracking-tight">
            Bobo<span className="text-accent">·</span>Market
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            link.href.startsWith("/") ? (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            )
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Panier"
            className="relative rounded-full"
            onClick={() => setOpen(true)}
          >
            <ShoppingBasket className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">
                {itemCount}
              </span>
            )}
          </Button>
          {user ? (
            <Button variant="hero" size="default" className="hidden rounded-full md:inline-flex text-orange-500 border-orange-500 hover:bg-orange-50 focus:ring-orange-500" asChild>
              <Link to="/account">
                <User className="h-4 w-4" />
                Mon compte
              </Link>
            </Button>
          ) : (
            <Button variant="hero" size="default" className="hidden rounded-full md:inline-flex" asChild>
              <Link to="/auth">Se connecter</Link>
            </Button>
          )}
          <Button variant="ghost" size="icon" aria-label="Menu" className="md:hidden rounded-full">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};