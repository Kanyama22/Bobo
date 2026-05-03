
import React, { useEffect, useState } from "react";
import { supabase } from "../integrations/supabase/client";
import type { Database } from "../integrations/supabase/types";
import { Button } from "../components/ui/button";
import { toast } from "../components/ui/sonner";
import logo from "../assets/logo.jpeg";
import { Link } from "react-router-dom";

type Product = Database["public"]["Tables"]["products"]["Row"];
type NewProduct = {
  name: string;
  image_url: string;
  price_cdf: number;
  stock: number;
  tag: string;
  unit: string;
  featured?: string;
};


const menuItems = [
  { key: "products", label: "Gestion des produits" },
  { key: "notifications", label: "Notifications comptes clients" },
  { key: "orders", label: "Gestion des commandes" },
  { key: "comments", label: "Gestion des commentaires" },
];

const Admin: React.FC = () => {
  const [selectedMenu, setSelectedMenu] = useState("products");
  // ...existing code...
  // (copier/coller ici toute la logique d'état et de gestion des produits, formulaire, etc. depuis l'ancien composant)

  // --- LOGIQUE PRODUITS ---
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<NewProduct>({
    name: "",
    image_url: "",
    price_cdf: 0,
    stock: 0,
    tag: "fruits",
    unit: "kg",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [editId, setEditId] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("id", { ascending: false });
      if (error) {
        toast(`Erreur lors du chargement des produits : ${error.message}`);
      } else {
        setProducts(data || []);
      }
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === "price_cdf" || name === "stock" ? Number(value) : value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    let imageUrl = form.image_url;
    if (imageFile) {
      const fileExt = imageFile.name.split(".").pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("products")
        .upload(fileName, imageFile);
      if (uploadError) {
        toast(`Erreur lors de l'upload de l'image : ${uploadError.message}`);
        setLoading(false);
        return;
      }
       imageUrl = uploadData?.path ? `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/products/${uploadData.path}` : "";
    }
    // On retire 'featured' avant d'envoyer à Supabase
    const { featured, ...formToSend } = form;
    if (editId) {
      // Modification
      const { error } = await supabase
        .from("products")
        .update({ ...formToSend, image_url: imageUrl })
        .eq("id", editId);
      if (error) {
        toast(`Erreur lors de la modification : ${error.message}`);
      } else {
        toast("Produit modifié avec succès");
        setProducts((prev) => prev.map(p => p.id === editId ? { ...p, ...formToSend, image_url: imageUrl } : p));
        setForm({ name: "", image_url: "", price_cdf: 0, stock: 0, tag: "fruits", unit: "kg" });
        setImageFile(null);
        setEditId(null);
      }
    } else {
      // Ajout
      const { data, error } = await supabase
        .from("products")
        .insert([{ ...formToSend, image_url: imageUrl }])
        .select();
      if (error) {
        toast(`Erreur lors de l'ajout du produit : ${error.message}`);
      } else {
        toast("Produit ajouté avec succès");
        setProducts((prev) => (data ? [data[0], ...prev] : prev));
        setForm({ name: "", image_url: "", price_cdf: 0, stock: 0, tag: "fruits", unit: "kg" });
        setImageFile(null);
      }
    }
    setLoading(false);
  };

  // Pré-remplir le formulaire pour modification
  const handleEdit = (product: Product) => {
    setForm({
      name: product.name,
      image_url: product.image_url || "",
      price_cdf: product.price_cdf,
      stock: product.stock,
      tag: product.tag || "fruits",
      unit: product.unit || "kg",
    });
    setEditId(product.id);
    setImageFile(null);
  };

  // Suppression
  const handleDelete = async (id: string) => {
    setLoading(true);
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) {
      toast(`Erreur lors de la suppression : ${error.message}`);
    } else {
      toast("Produit supprimé");
      setProducts((prev) => prev.filter((p) => p.id !== id));
      // Si on était en édition de ce produit, on reset le formulaire
      if (editId === id) {
        setForm({ name: "", image_url: "", price_cdf: 0, stock: 0, tag: "fruits", unit: "kg" });
        setImageFile(null);
        setEditId(null);
      }
    }
    setLoading(false);
  };

  // --- FIN LOGIQUE PRODUITS ---

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Bouton retour + Logo centré en haut */}
      <div className="relative flex flex-col items-center mt-6 mb-2">
        <Link to="/" className="absolute left-0 top-0 ml-4 mt-2 px-4 py-2 bg-gray-100 hover:bg-green-100 text-green-700 rounded shadow border border-green-200 transition-colors font-medium">
          ← Retour vers le site
        </Link>
        <img src={logo} alt="Logo Bobo Market" className="h-20 w-20 rounded-full shadow-card border border-border object-cover" />
        <h1 className="text-2xl font-bold mt-2">Admin</h1>
      </div>
      <div className="flex flex-1">
        {/* Menu latéral gauche */}
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between py-8 px-4 min-h-[80vh]">
          <nav className="space-y-4">
            {menuItems.map((item) => (
              <button
                key={item.key}
                className={`w-full text-left px-4 py-2 rounded transition-colors font-medium ${selectedMenu === item.key ? "bg-orange-100 text-orange-600" : "hover:bg-gray-100"}`}
                onClick={() => setSelectedMenu(item.key)}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="text-xs text-gray-400 mt-8">Bobo-Market Admin</div>
        </aside>
        {/* Contenu dynamique à droite */}
        <main className="flex-1 p-8">
          {selectedMenu === "products" && (
            <section>
              <h2 className="text-xl font-semibold mb-4 text-green-700">Gestion des produits</h2>
              {/* Formulaire d'ajout de produit */}
              <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow max-w-xl border border-green-200">
                <div>
                  <label className="block font-medium text-green-700">Nom</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Nom du produit"
                    className="input input-bordered w-full border-green-400 focus:border-green-600 focus:ring-green-600 text-blue-600 placeholder:text-blue-300"
                  />
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block font-medium text-green-700">Prix (CDF)</label>
                    <input
                      type="number"
                      name="price_cdf"
                      value={form.price_cdf}
                      onChange={handleChange}
                      required
                      min={0}
                      step={1}
                      placeholder="Prix (CDF)"
                      className="input input-bordered w-full border-green-400 focus:border-green-600 focus:ring-green-600 text-blue-600 placeholder:text-blue-300"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block font-medium text-green-700">Stock</label>
                    <input
                      type="number"
                      name="stock"
                      value={form.stock}
                      onChange={handleChange}
                      required
                      min={0}
                      placeholder="Stock"
                      className="input input-bordered w-full border-green-400 focus:border-green-600 focus:ring-green-600 text-blue-600 placeholder:text-blue-300"
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block font-medium text-green-700">Catégorie</label>
                    <select
                      name="tag"
                      value={form.tag}
                      onChange={handleChange}
                      className="input input-bordered w-full border-green-400 focus:border-green-600 focus:ring-green-600 text-blue-600 placeholder:text-blue-300"
                      required
                      title="Catégorie"
                    >
                      <option value="fruits">Fruits</option>
                      <option value="legumes">Légumes</option>
                    </select>
                  </div>
                  <div className="flex-1">
                    <label className="block font-medium text-green-700">Unité</label>
                    <input
                      type="text"
                      name="unit"
                      value={form.unit}
                      onChange={handleChange}
                      required
                      placeholder="Unité (ex: kg, pièce)"
                      className="input input-bordered w-full border-green-400 focus:border-green-600 focus:ring-green-600 text-blue-600 placeholder:text-blue-300"
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block font-medium text-green-700">Image</label>
                    <input type="file" accept="image/*" onChange={handleImageChange} title="Image du produit" className="border-green-400 focus:border-green-600 focus:ring-green-600 text-blue-600 file:text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <label className="block font-medium text-green-700">Mise en avant</label>
                    <select
                      name="featured"
                      value={form.featured || ""}
                      onChange={handleChange}
                      className="input input-bordered w-full border-green-400 focus:border-green-600 focus:ring-green-600 text-blue-600"
                      title="Mise en avant"
                    >
                      <option value="">Choisir</option>
                      <option value="vedette">En vedette</option>
                      <option value="dispo">Disponible</option>
                    </select>
                  </div>
                </div>
                <Button type="submit" disabled={loading} className="bg-green-600 hover:bg-green-700 text-white">
                  {loading ? (editId ? "Modification..." : "Ajout en cours...") : (editId ? "Modifier le produit" : "Ajouter le produit")}
                </Button>
                {editId && (
                  <Button type="button" variant="outline" className="ml-2 border-green-600 text-green-700" onClick={() => { setEditId(null); setForm({ name: "", image_url: "", price_cdf: 0, stock: 0, tag: "fruits", unit: "kg" }); setImageFile(null); }}>
                    Annuler
                  </Button>
                )}
              </form>
              {/* Liste des produits */}
              <h3 className="text-lg font-semibold mt-10 mb-4 text-green-700">Liste des produits</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white rounded shadow border border-green-200">
                  <thead>
                    <tr className="bg-green-100">
                      <th className="py-2 px-4 text-green-800">Nom</th>
                      <th className="py-2 px-4 text-green-800">Catégorie</th>
                      <th className="py-2 px-4 text-green-800">Prix (CDF)</th>
                      <th className="py-2 px-4 text-green-800">Stock</th>
                      <th className="py-2 px-4 text-green-800">Unité</th>
                      <th className="py-2 px-4 text-green-800">Image</th>
                      <th className="py-2 px-4 text-green-800">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-t hover:bg-green-50">
                        <td className="py-2 px-4">{product.name}</td>
                        <td className="py-2 px-4">{product.tag}</td>
                        <td className="py-2 px-4">{product.price_cdf}</td>
                        <td className="py-2 px-4">{product.stock}</td>
                        <td className="py-2 px-4">{product.unit}</td>
                        <td className="py-2 px-4">
                          {product.image_url ? (
                            <img src={product.image_url} alt={product.name} className="h-12 w-12 object-cover rounded" />
                          ) : (
                            <span className="text-gray-400">Aucune</span>
                          )}
                        </td>
                        <td className="py-2 px-4 flex gap-2">
                          <Button type="button" size="sm" className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1" onClick={() => handleEdit(product)}>
                            Modifier
                          </Button>
                          <Button type="button" size="sm" className="bg-red-500 hover:bg-red-600 text-white px-2 py-1" onClick={() => handleDelete(product.id)}>
                            Supprimer
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
          {selectedMenu === "notifications" && (
            <section>
              <h2 className="text-xl font-semibold mb-4">Notifications pour valider les comptes clients</h2>
              <p>À implémenter : liste des comptes à valider.</p>
            </section>
          )}
          {selectedMenu === "orders" && (
            <section>
              <h2 className="text-xl font-semibold mb-4">Gestion des commandes clients</h2>
              <p>À implémenter : gestion des commandes.</p>
            </section>
          )}
          {selectedMenu === "comments" && (
            <section>
              <h2 className="text-xl font-semibold mb-4">Gestion des commentaires clients</h2>
              <p>À implémenter : gestion des commentaires.</p>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default Admin;
