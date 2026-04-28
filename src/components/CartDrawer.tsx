import { Minus, Plus, ShoppingBasket, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { DELIVERY_FEE_CDF, FREE_DELIVERY_THRESHOLD_CDF, formatCdf } from "@/lib/format";

export const CartDrawer = () => {
  const { items, isOpen, setOpen, updateQuantity, removeItem, subtotal } = useCart();

  const deliveryFee =
    subtotal >= FREE_DELIVERY_THRESHOLD_CDF || subtotal === 0 ? 0 : DELIVERY_FEE_CDF;
  const total = subtotal + deliveryFee;

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col gap-0 bg-card sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl">Votre panier</SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-secondary text-muted-foreground">
              <ShoppingBasket className="h-7 w-7" />
            </span>
            <p className="font-display text-xl">Votre panier est vide</p>
            <p className="max-w-xs text-sm text-muted-foreground">
              Choisissez vos fruits préférés et nous les livrons partout à Kinshasa.
            </p>
            <Button variant="hero" onClick={() => setOpen(false)} className="mt-2">
              Voir le catalogue
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-4">
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex gap-3 rounded-2xl border border-border bg-background p-3"
                  >
                    <img
                      src={item.image_url}
                      alt={item.name}
                      width={80}
                      height={80}
                      className="h-20 w-20 rounded-xl object-cover"
                      loading="lazy"
                    />
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-medium leading-tight">{item.name}</p>
                          <p className="text-xs text-muted-foreground">{item.unit}</p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-muted-foreground transition-smooth hover:text-destructive"
                          aria-label={`Retirer ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="inline-flex items-center gap-1 rounded-full border border-border">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="grid h-8 w-8 place-items-center rounded-full hover:bg-secondary"
                            aria-label="Diminuer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="grid h-8 w-8 place-items-center rounded-full hover:bg-secondary"
                            aria-label="Augmenter"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="font-display text-lg">
                          {formatCdf(item.price_cdf * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border bg-secondary/40 p-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sous-total</span>
                  <span>{formatCdf(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Livraison Kinshasa</span>
                  <span>{deliveryFee === 0 ? "Offerte" : formatCdf(deliveryFee)}</span>
                </div>
                {subtotal < FREE_DELIVERY_THRESHOLD_CDF && (
                  <p className="text-xs text-accent">
                    Plus que {formatCdf(FREE_DELIVERY_THRESHOLD_CDF - subtotal)} pour la livraison gratuite
                  </p>
                )}
                <div className="flex items-baseline justify-between border-t border-border pt-3">
                  <span className="font-medium">Total</span>
                  <span className="font-display text-2xl">{formatCdf(total)}</span>
                </div>
              </div>
              <Button variant="hero" size="lg" className="mt-4 w-full" asChild>
                <Link to="/checkout" onClick={() => setOpen(false)}>
                  Passer commande
                </Link>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};