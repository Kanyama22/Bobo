import { useEffect, useState } from "react";
import { Loader2, Plus, Sparkles } from "lucide-react";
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

export const Featured = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem, setOpen } = useCart();

  useEffect(() => {
    supabase
      .from("products")
      .select("id, name, origin, unit, price_cdf, image_url, tag, stock")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .limit(3)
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
    <section className="relative bg-secondary/30 py-20 lg:py-28">
      <div className="container">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.25em] text-accent">
              <Sparkles className="h-4 w-4" /> Coup de cœur
            </p>
            <h2 className="mt-3 text-balance text-4xl sm:text-5xl">
              Fruits <em className="text-leaf not-italic">en vedette</em>
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Les pépites de la semaine, sélectionnées à la main par notre équipe à Kinshasa.
          </p>
        </div>

        {loading ? (
          <div className="mt-16 grid place-items-center">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-3">
            {products.map((p) => (
              <article
                key={p.id}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={p.image_url}
                    alt={`${p.name} — ${p.origin}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-2 top-2 rounded-full bg-accent px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-accent-foreground shadow-card sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-xs">
                    Vedette
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-1 p-3 sm:p-6">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">{p.origin}</p>
                  <h3 className="font-display text-lg leading-tight sm:text-3xl">{p.name}</h3>
                  <p className="text-xs text-muted-foreground sm:text-sm">{p.unit}</p>
                  <div className="mt-3 flex items-center justify-between gap-2 sm:mt-5">
                    <span className="font-display text-base text-foreground sm:text-2xl">{formatCdf(p.price_cdf)}</span>
                    <Button
                      size="icon"
                      variant="hero"
                      aria-label={`Ajouter ${p.name} au panier`}
                      className="h-9 w-9 shrink-0 rounded-full sm:h-12 sm:w-12"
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