import { useEffect, useState } from "react";
import { Loader2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useCart } from "@/hooks/useCart";
import { formatCdf } from "@/lib/format";
import { toast } from "@/hooks/use-toast";

type Product = {
  id: string;
  name: string;
  origin: string;
  unit: string;
  price_cdf: number;
  image_url: string;
  tag: string | null;
  stock: number;
};

const categories = ["Tout", "De saison", "Tropical", "Bio", "Bestsellers"];

export const Catalogue = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem, setOpen } = useCart();

  useEffect(() => {
    supabase
      .from("products")
      .select("id, name, origin, unit, price_cdf, image_url, tag, stock")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .then(({ data }) => {
        setProducts((data ?? []) as Product[]);
        setLoading(false);
      });
  }, []);

  const handleAdd = (p: Product) => {
    addItem({
      id: p.id,
      name: p.name,
      unit: p.unit,
      price_cdf: p.price_cdf,
      image_url: p.image_url,
    });
    toast({ title: "Ajouté au panier", description: p.name });
    setOpen(true);
  };

  return (
    <section id="catalogue" className="relative bg-background py-24 lg:py-32">
      <div className="container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.25em] text-accent">Notre verger</p>
            <h2 className="mt-3 text-balance text-4xl sm:text-5xl lg:text-6xl">
              Le marché du jour, <em className="text-leaf not-italic">livré à Kinshasa.</em>
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Selon les arrivages de nos producteurs sud africain et locaux du congo central,  du kivu et de l’Équateur...
          </p>
        </div>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((cat, i) => (
            <button
              key={cat}
              className={`rounded-full border px-5 py-2 text-sm transition-smooth ${
                i === 0
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="mt-16 grid place-items-center">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((p) => (
              <article
                key={p.id}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="relative aspect-square overflow-hidden bg-secondary">
                  <img
                    src={p.image_url}
                    alt={`${p.name} — ${p.origin}`}
                    loading="lazy"
                    width={800}
                    height={800}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {p.tag && (
                    <span className="absolute left-2 top-2 rounded-full bg-leaf px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-leaf-foreground shadow-card sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-xs">
                      {p.tag}
                    </span>
                  )}
                  {p.stock <= 0 && (
                    <span className="absolute right-2 top-2 rounded-full bg-destructive px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-destructive-foreground sm:right-4 sm:top-4 sm:px-3 sm:py-1 sm:text-xs">
                      Épuisé
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col gap-1 p-3 sm:p-5">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">{p.origin}</p>
                  <h3 className="font-display text-lg leading-tight sm:text-2xl">{p.name}</h3>
                  <p className="text-xs text-muted-foreground sm:text-sm">{p.unit}</p>

                  <div className="mt-3 flex items-center justify-between gap-2 sm:mt-4">
                    <span className="font-display text-base text-foreground sm:text-2xl">{formatCdf(p.price_cdf)}</span>
                    <Button
                      size="icon"
                      variant="hero"
                      aria-label={`Ajouter ${p.name} au panier`}
                      className="h-9 w-9 shrink-0 rounded-full sm:h-11 sm:w-11"
                      disabled={p.stock <= 0}
                      onClick={() => handleAdd(p)}
                    >
                      <Plus className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.5} />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};