import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Loader2, LogOut, Package } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCdf } from "@/lib/format";

type OrderRow = {
  id: string;
  order_number: string;
  status: string;
  total_cdf: number;
  commune: string;
  delivery_slot: string | null;
  payment_method: string;
  created_at: string;
  order_items: { id: string; product_name: string; quantity: number; line_total_cdf: number }[];
};

const statusLabels: Record<string, { label: string; tone: string }> = {
  pending: { label: "En attente", tone: "bg-secondary text-foreground" },
  confirmed: { label: "Confirmée", tone: "bg-leaf/20 text-leaf" },
  preparing: { label: "En préparation", tone: "bg-accent/20 text-accent" },
  delivering: { label: "En livraison", tone: "bg-accent/20 text-accent" },
  delivered: { label: "Livrée", tone: "bg-leaf/20 text-leaf" },
  cancelled: { label: "Annulée", tone: "bg-destructive/20 text-destructive" },
};

const Account = () => {
  const { user, loading, signOut, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const justOrdered = params.get("order");
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [busy, setBusy] = useState(true);

  useEffect(() => {
    if (loading) return;
    if (!user) {
      navigate("/auth", { replace: true });
      return;
    }
    supabase
      .from("orders")
      .select("id, order_number, status, total_cdf, commune, delivery_slot, payment_method, created_at, order_items(id, product_name, quantity, line_total_cdf)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setOrders((data ?? []) as OrderRow[]);
        setBusy(false);
      });
  }, [user, loading, navigate]);

  if (loading || !user) {
    return (
      <div className="grid min-h-screen place-items-center bg-paper">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper">
      <div className="container py-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Retour à la boutique
        </Link>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl">Mon compte</h1>
            <p className="mt-1 text-muted-foreground">{user.email}</p>
          </div>
          <div className="flex gap-2">
            {isAdmin && (
              <Button variant="cream" asChild>
                <Link to="/admin" className="text-green-600 font-semibold">Espace admin</Link>
              </Button>
            )}
            <Button variant="ghost" onClick={() => signOut().then(() => navigate("/"))}>
              <LogOut className="h-4 w-4" />
              Déconnexion
            </Button>
          </div>
        </div>

        {justOrdered && (
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-leaf/40 bg-leaf/10 p-5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 text-leaf" />
            <div>
              <p className="font-medium">Commande {justOrdered} bien reçue !</p>
              <p className="text-sm text-muted-foreground">Notre équipe vous appelle pour confirmer votre créneau.</p>
            </div>
          </div>
        )}

        <h2 className="mt-12 font-display text-2xl">Mes commandes</h2>
        {busy ? (
          <div className="mt-6 grid place-items-center py-16">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : orders.length === 0 ? (
          <div className="mt-6 rounded-3xl border border-dashed border-border bg-card p-12 text-center">
            <Package className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="mt-4 font-display text-xl">Aucune commande pour le moment</p>
            <p className="mt-1 text-muted-foreground">Composez votre premier panier de fruits frais.</p>
            <Button variant="hero" className="mt-6" asChild>
              <Link to="/">Voir le catalogue</Link>
            </Button>
          </div>
        ) : (
          <ul className="mt-6 space-y-4">
            {orders.map((o) => {
              const status = statusLabels[o.status] ?? { label: o.status, tone: "bg-secondary text-foreground" };
              return (
                <li key={o.id} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-xl">{o.order_number}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(o.created_at).toLocaleString("fr-FR")} · {o.commune}
                      </p>
                    </div>
                    <Badge className={status.tone}>{status.label}</Badge>
                  </div>
                  <ul className="mt-4 space-y-1 text-sm">
                    {o.order_items.map((it) => (
                      <li key={it.id} className="flex justify-between text-muted-foreground">
                        <span>{it.quantity} × {it.product_name}</span>
                        <span>{formatCdf(it.line_total_cdf)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex items-baseline justify-between border-t border-border pt-3">
                    <span className="text-sm text-muted-foreground">{o.delivery_slot ?? "Créneau à confirmer"}</span>
                    <span className="font-display text-2xl">{formatCdf(o.total_cdf)}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Account;