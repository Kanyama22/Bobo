import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { ArrowLeft, Loader2, MapPin, Phone, ShoppingBasket } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group";
import { toast } from "@/hooks/use-toast";
import {
  DELIVERY_FEE_CDF,
  FREE_DELIVERY_THRESHOLD_CDF,
  KINSHASA_COMMUNES,
  PAYMENT_METHODS,
  formatCdf,
} from "@/lib/format";

const slots = [
  "Aujourd'hui · 14h–17h",
  "Aujourd'hui · 17h–20h",
  "Demain · 09h–12h",
  "Demain · 14h–17h",
  "Demain · 17h–20h",
];

const checkoutSchema = z.object({
  customer_name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(8).max(20),
  commune: z.string().min(1),
  address: z.string().trim().min(5).max(500),
  delivery_notes: z.string().max(500).optional(),
  delivery_slot: z.string().min(1),
  payment_method: z.enum(["cash", "mpesa", "orange_money", "airtel_money"]),
  payment_reference: z.string().max(100).optional(),
});

const Checkout = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const { items, subtotal, clear } = useCart();
  const [busy, setBusy] = useState(false);
  const [profile, setProfile] = useState<{ full_name: string; phone: string | null } | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "mpesa" | "orange_money" | "airtel_money">("cash");
  const [commune, setCommune] = useState<string>("");
  const [slot, setSlot] = useState<string>("");

  useEffect(() => {
    if (loading) return;
    if (!user) {
      navigate(`/auth?next=/checkout`, { replace: true });
      return;
    }
    if (items.length === 0) {
      navigate("/", { replace: true });
      return;
    }
    supabase
      .from("profiles")
      .select("full_name, phone")
      .eq("id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data) setProfile(data);
      });
  }, [user, loading, items.length, navigate]);

  const deliveryFee =
    subtotal >= FREE_DELIVERY_THRESHOLD_CDF || subtotal === 0 ? 0 : DELIVERY_FEE_CDF;
  const total = subtotal + deliveryFee;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    const fd = new FormData(e.currentTarget);
    const parsed = checkoutSchema.safeParse({
      customer_name: fd.get("customer_name"),
      phone: fd.get("phone"),
      commune,
      address: fd.get("address"),
      delivery_notes: fd.get("delivery_notes") || undefined,
      delivery_slot: slot,
      payment_method: paymentMethod,
      payment_reference: fd.get("payment_reference") || undefined,
    });
    if (!parsed.success) {
      toast({
        title: "Vérifiez votre commande",
        description: parsed.error.issues[0].message,
        variant: "destructive",
      });
      return;
    }

    setBusy(true);

    const { data: order, error: orderErr } = await supabase
      .from("orders")
      .insert({
        user_id: user.id,
        customer_name: parsed.data.customer_name,
        phone: parsed.data.phone,
        commune: parsed.data.commune,
        address: parsed.data.address,
        delivery_notes: parsed.data.delivery_notes ?? null,
        delivery_slot: parsed.data.delivery_slot,
        payment_method: parsed.data.payment_method,
        payment_reference: parsed.data.payment_reference ?? null,
        subtotal_cdf: subtotal,
        delivery_fee_cdf: deliveryFee,
        total_cdf: total,
      })
      .select()
      .single();

    if (orderErr || !order) {
      setBusy(false);
      toast({ title: "Erreur", description: orderErr?.message ?? "Impossible de créer la commande", variant: "destructive" });
      return;
    }

    const orderItems = items.map((i) => ({
      order_id: order.id,
      product_id: i.id,
      product_name: i.name,
      product_unit: i.unit,
      unit_price_cdf: i.price_cdf,
      quantity: i.quantity,
      line_total_cdf: i.price_cdf * i.quantity,
    }));

    const { error: itemsErr } = await supabase.from("order_items").insert(orderItems);
    setBusy(false);

    if (itemsErr) {
      toast({ title: "Erreur", description: itemsErr.message, variant: "destructive" });
      return;
    }

    clear();
    toast({ title: "Commande envoyée 🎉", description: `Numéro ${order.order_number}` });
    navigate(`/account?order=${order.order_number}`, { replace: true });
  };

  if (loading || !user) {
    return (
      <div className="grid min-h-screen place-items-center bg-paper">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const selectedPayment = PAYMENT_METHODS.find((p) => p.value === paymentMethod);

  return (
    <div className="min-h-screen bg-paper">
      <div className="container py-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" />
          Continuer mes achats
        </Link>
        <h1 className="mt-6 font-display text-4xl sm:text-5xl">Finaliser ma commande</h1>
        <p className="mt-2 text-muted-foreground">Livraison partout à Kinshasa, créneau de votre choix.</p>
      </div>

      <form onSubmit={handleSubmit} className="container grid gap-8 pb-20 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Coordonnées */}
          <section className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <h2 className="font-display text-2xl flex items-center gap-2"><Phone className="h-5 w-5 text-accent" /> Vos coordonnées</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="customer_name">Nom complet</Label>
                <Input id="customer_name" name="customer_name" defaultValue={profile?.full_name} required maxLength={100} />
              </div>
              <div>
                <Label htmlFor="phone">Téléphone</Label>
                <Input id="phone" name="phone" type="tel" defaultValue={profile?.phone ?? ""} placeholder="+243 ..." required maxLength={20} />
              </div>
            </div>
          </section>

          {/* Livraison */}
          <section className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <h2 className="font-display text-2xl flex items-center gap-2"><MapPin className="h-5 w-5 text-leaf" /> Adresse à Kinshasa</h2>
            <div className="mt-5 space-y-4">
              <div>
                <Label>Commune</Label>
                <Select value={commune} onValueChange={setCommune}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choisir une commune" />
                  </SelectTrigger>
                  <SelectContent className="max-h-72">
                    {KINSHASA_COMMUNES.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="address">Adresse précise (avenue, numéro, repère)</Label>
                <Textarea id="address" name="address" required maxLength={500} placeholder="Ex : Av. de la Paix n°25, en face de la pharmacie Bel-Air" />
              </div>
              <div>
                <Label htmlFor="delivery_notes">Indications pour le livreur (optionnel)</Label>
                <Textarea id="delivery_notes" name="delivery_notes" maxLength={500} placeholder="Code de la parcelle, étage, etc." />
              </div>
              <div>
                <Label>Créneau de livraison</Label>
                <Select value={slot} onValueChange={setSlot}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choisir un créneau" />
                  </SelectTrigger>
                  <SelectContent>
                    {slots.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </section>

          {/* Paiement */}
          <section className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <h2 className="font-display text-2xl">Paiement</h2>
            <RadioGroup
              value={paymentMethod}
              onValueChange={(v) => setPaymentMethod(v as typeof paymentMethod)}
              className="mt-5 grid gap-3"
            >
              {PAYMENT_METHODS.map((p) => (
                <label
                  key={p.value}
                  htmlFor={`pay-${p.value}`}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-smooth ${
                    paymentMethod === p.value
                      ? "border-accent bg-accent/5"
                      : "border-border hover:border-foreground/30"
                  }`}
                >
                  <RadioGroupItem id={`pay-${p.value}`} value={p.value} className="mt-1" />
                  <div>
                    <p className="font-medium">{p.label}</p>
                    <p className="text-sm text-muted-foreground">{p.description}</p>
                  </div>
                </label>
              ))}
            </RadioGroup>

            {paymentMethod !== "cash" && (
              <div className="mt-5 rounded-2xl bg-secondary/60 p-4">
                <p className="text-sm">
                  Envoyez <span className="font-semibold text-accent">{formatCdf(total)}</span> via {selectedPayment?.label}, puis indiquez le numéro de transaction ci-dessous.
                </p>
                <div className="mt-3">
                  <Label htmlFor="payment_reference">Numéro de transaction</Label>
                  <Input id="payment_reference" name="payment_reference" maxLength={100} />
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Récap */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 rounded-3xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-display text-xl flex items-center gap-2">
              <ShoppingBasket className="h-5 w-5 text-accent" /> Récapitulatif
            </h2>
            <ul className="mt-4 space-y-3">
              {items.map((i) => (
                <li key={i.id} className="flex items-center gap-3 text-sm">
                  <img src={i.image_url} alt={i.name} className="h-12 w-12 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="font-medium">{i.name}</p>
                    <p className="text-xs text-muted-foreground">{i.quantity} × {formatCdf(i.price_cdf)}</p>
                  </div>
                  <p className="font-medium">{formatCdf(i.price_cdf * i.quantity)}</p>
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-1 border-t border-border pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sous-total</span>
                <span>{formatCdf(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Livraison</span>
                <span>{deliveryFee === 0 ? "Offerte" : formatCdf(deliveryFee)}</span>
              </div>
              <div className="flex items-baseline justify-between border-t border-border pt-3">
                <span className="font-medium">Total</span>
                <span className="font-display text-2xl">{formatCdf(total)}</span>
              </div>
            </div>
            <Button type="submit" variant="hero" size="lg" className="mt-6 w-full" disabled={busy}>
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              Confirmer la commande
            </Button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Vous recevrez un appel pour confirmer votre créneau.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
};

export default Checkout;