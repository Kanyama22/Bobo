import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2, Package } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import type { Database } from "@/integrations/supabase/types";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { formatCdf } from "@/lib/format";

type AdminOrder = {
  id: string;
  order_number: string;
  status: "pending" | "confirmed" | "preparing" | "delivering" | "delivered" | "cancelled";
  customer_name: string;
  phone: string;
  commune: string;
  address: string;
  delivery_slot: string | null;
  payment_method: string;
  total_cdf: number;
  created_at: string;
  order_items: { id: string; product_name: string; quantity: number; line_total_cdf: number }[];
};

const statusOptions = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée" },
  { value: "preparing", label: "En préparation" },
  { value: "delivering", label: "En livraison" },
  { value: "delivered", label: "Livrée" },
  { value: "cancelled", label: "Annulée" },
] as const;

const Admin = () => {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [busy, setBusy] = useState(true);
  const [products, setProducts] = useState<Database["public"]["Tables"]["products"]["Row"][]>([]);
  const [productForm, setProductForm] = useState<Partial<Database["public"]["Tables"]["products"]["Insert"]>>({});
  const [editingProduct, setEditingProduct] = useState<string | null>(null);

  useEffect(() => {
    if (loading) return;
    if (!user) {
      navigate("/auth", { replace: true });
      return;
    }
    if (!isAdmin) {
      navigate("/account", { replace: true });
      return;
    }
    fetchOrders();
    fetchProducts();
  }, [user, isAdmin, loading, navigate]);

  // Gestion produits
  const fetchProducts = async () => {
    const { data } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    setProducts(data ?? []);
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      await supabase.from("products").update(productForm).eq("id", editingProduct);
      setEditingProduct(null);
    } else {
      await supabase.from("products").insert([productForm]);
    }
    setProductForm({});
    fetchProducts();
  };

  const handleEditProduct = (product: Database["public"]["Tables"]["products"]["Row"]) => {
    setProductForm(product);
    setEditingProduct(product.id);
  };

  const fetchOrders = async () => {
    setBusy(true);
    const { data } = await supabase
      .from("orders")
      .select(
        "id, order_number, status, customer_name, phone, commune, address, delivery_slot, payment_method, total_cdf, created_at, order_items(id, product_name, quantity, line_total_cdf)"
      )
      .order("created_at", { ascending: false });
    setOrders((data ?? []) as AdminOrder[]);
    setBusy(false);
  };

  const updateStatus = async (id: string, status: AdminOrder["status"]) => {
    const { error } = await supabase.from("orders").update({ status }).eq("id", id);
    if (error) {
      toast({ title: "Erreur", description: error.message, variant: "destructive" });
      return;
    }
    setOrders((current) => current.map((o) => (o.id === id ? { ...o, status } : o)));
    toast({ title: "Statut mis à jour" });
  };

  const addProduct = async () => {
    const { data } = await supabase.from("products").insert(productForm);
    if (data) {
      setProducts((current) => [...current, data]);
      setProductForm({});
      setEditingProduct(null);
    }
  };

  const updateProduct = async (id: string, product: Partial<Database["public"]["Tables"]["products"]["Insert"]>) => {
    const { data } = await supabase.from("products").update(product).eq("id", id);
    if (data) {
      setProducts((current) => current.map((p) => (p.id === id ? { ...p, ...product } : p)));
      setEditingProduct(null);
    }
  };

  if (loading || !user || !isAdmin) {
    return (
      <div className="grid min-h-screen place-items-center bg-paper">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    revenue: orders
      .filter((o) => o.status !== "cancelled")
      .reduce((acc, o) => acc + o.total_cdf, 0),
  };

  return (
    <div className="min-h-screen bg-paper">
      <div className="container py-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Retour à la boutique
        </Link>
        <h1 className="mt-6 font-display text-4xl sm:text-5xl">Espace admin</h1>
        <p className="mt-1 text-muted-foreground">Gestion des commandes Bobo-Market</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          { [
            { label: "Commandes totales", value: stats.total },
            { label: "En attente", value: stats.pending },
            { label: "Chiffre d'affaires", value: formatCdf(stats.revenue) },
          ].map((s) => (
            <div key={s.label} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</p>
              <p className="mt-2 font-display text-3xl">{s.value}</p>
            </div>
          )) }
        </div>

        {/* Gestion des produits */}
        <h2 className="mt-12 font-display text-2xl">Gestion des produits</h2>
        <form onSubmit={handleProductSubmit} className="mb-6 flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Nom"
            value={productForm.name || ""}
            onChange={e => setProductForm({ ...productForm, name: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Prix (CDF)"
            value={productForm.price_cdf || ""}
            onChange={e => setProductForm({ ...productForm, price_cdf: Number(e.target.value) })}
            required
          />
          <input
            type="text"
            placeholder="Unité"
            value={productForm.unit || ""}
            onChange={e => setProductForm({ ...productForm, unit: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Stock"
            value={productForm.stock || ""}
            onChange={e => setProductForm({ ...productForm, stock: Number(e.target.value) })}
            required
          />
          <button type="submit">{editingProduct ? "Modifier" : "Ajouter"}</button>
        </form>

        <table className="mb-12 w-full border-collapse border border-border">
          <thead>
            <tr>
              <th className="border border-border p-2">Nom</th>
              <th className="border border-border p-2">Prix</th>
              <th className="border border-border p-2">Unité</th>
              <th className="border border-border p-2">Stock</th>
              <th className="border border-border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td className="border border-border p-2">{p.name}</td>
                <td className="border border-border p-2">{p.price_cdf}</td>
                <td className="border border-border p-2">{p.unit}</td>
                <td className="border border-border p-2">{p.stock}</td>
                <td className="border border-border p-2">
                  <button onClick={() => handleEditProduct(p)}>Modifier</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className="mt-12 font-display text-2xl">Toutes les commandes</h2>
        { busy ? (
          <div className="mt-6 grid place-items-center py-16">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : orders.length === 0 ? (
          <div className="mt-6 rounded-3xl border border-dashed border-border bg-card p-12 text-center">
            <Package className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="mt-4 font-display text-xl">Aucune commande pour le moment</p>
          </div>
        ) : (
          <ul className="mt-6 space-y-4">
            { orders.map((o) => (
              <li key={o.id} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-3">
                      <p className="font-display text-xl">{o.order_number}</p>
                      <Badge className="bg-secondary">{new Date(o.created_at).toLocaleString("fr-FR")}</Badge>
                    </div>
                    <p className="mt-1 text-sm">
                      <span className="font-medium">{o.customer_name}</span>
                      <span className="text-muted-foreground"> · {o.phone} · {o.commune}</span>
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{o.address}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {o.delivery_slot ?? "Créneau à confirmer"} · Paiement : {o.payment_method}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <span className="font-display text-2xl">{formatCdf(o.total_cdf)}</span>
                    <Select value={o.status} onValueChange={(v) => updateStatus(o.id, v as AdminOrder["status"])}>
                      <SelectTrigger className="w-44">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {statusOptions.map((s) => (
                          <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <ul className="mt-4 space-y-1 border-t border-border pt-3 text-sm">
                  {o.order_items.map((it) => (
                    <li key={it.id} className="flex justify-between text-muted-foreground">
                      <span>{it.quantity} × {it.product_name}</span>
                      <span>{formatCdf(it.line_total_cdf)}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Admin;