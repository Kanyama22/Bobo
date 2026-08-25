import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Shield, Users, FileText, Facebook, CheckCircle2, MessageSquare, PlusCircle, Settings, Trash2, Edit3, Send, RefreshCw
} from "lucide-react";

export const AdminPage = () => {
  const [activeTab, setActiveTab] = useState<"members" | "publish" | "facebook" | "comments">("members");
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("Communiqué Officiel");
  const [newContent, setNewContent] = useState("");

  const [membersList, setMembersList] = useState([
    { id: "MCA-HK-8921", name: "Mwamba Kabongo Jean", city: "Lubumbashi", type: "Membre Effectif", status: "Validé", date: "14/05/2025" },
    { id: "MCA-HK-4421", name: "Kasonka Marie-Claire", city: "Likasi", type: "Ligue des Femmes", status: "Validé", date: "13/05/2025" },
    { id: "MCA-HK-9902", name: "Ilunga Tshibangu Eric", city: "Kipushi", type: "Ligue des Jeunes", status: "En attente", date: "12/05/2025" },
    { id: "MCA-HK-1029", name: "Senga Kasongo Patrick", city: "Sakania", type: "Sympathisant", status: "Validé", date: "10/05/2025" },
  ]);

  const [announcements, setAnnouncements] = useState([
    { id: 1, title: "Grand Rassemblement à la Place de la Poste", date: "14/05/2025", category: "Communiqué" },
    { id: 2, title: "Remise de Kits Agricoles à Kasenga", date: "10/05/2025", category: "Action Sociale" },
  ]);

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newContent) return;
    setAnnouncements([
      { id: Date.now(), title: newTitle, date: new Date().toLocaleDateString("fr-FR"), category: newCategory },
      ...announcements
    ]);
    setNewTitle("");
    setNewContent("");
    alert("Annonce officielle publiée avec succès !");
  };

  const handleValidateMember = (id: string) => {
    setMembersList(prev => prev.map(m => m.id === id ? { ...m, status: "Validé" } : m));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      {/* Admin Header */}
      <section className="bg-slate-900 text-white py-12 px-4 border-b-4 border-amber-500">
        <div className="container mx-auto max-w-6xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold uppercase">
              <Shield className="h-3.5 w-3.5" /> Espace Administrateur
            </span>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight">
              Gestion & Administration du Parti MCA
            </h1>
            <p className="text-slate-400 text-xs md:text-sm">
              Fédération du Haut-Katanga • Tableau de bord de gouvernance interne.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => setActiveTab("members")}
              className={`rounded-full text-xs font-bold ${activeTab === "members" ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-white hover:bg-slate-700"}`}
            >
              <Users className="h-4 w-4 mr-1" /> Adhésions (+4)
            </Button>
            <Button
              onClick={() => setActiveTab("publish")}
              className={`rounded-full text-xs font-bold ${activeTab === "publish" ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-white hover:bg-slate-700"}`}
            >
              <FileText className="h-4 w-4 mr-1" /> Publier une Annonce
            </Button>
            <Button
              onClick={() => setActiveTab("facebook")}
              className={`rounded-full text-xs font-bold ${activeTab === "facebook" ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-white hover:bg-slate-700"}`}
            >
              <Facebook className="h-4 w-4 mr-1" /> Sync Facebook
            </Button>
          </div>
        </div>
      </section>

      {/* Dashboard Body */}
      <section className="py-10 px-4 container mx-auto max-w-6xl flex-1">

        {/* TAB 1: MEMBERSHIP MANAGEMENT */}
        {activeTab === "members" && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 space-y-6 shadow-sm">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-xl font-bold text-mca-blue">Gestion des Demandes d'Adhésion</h2>
                <p className="text-xs text-slate-500">Validez les nouveaux membres et exportez les registres provinciaux.</p>
              </div>
              <Button size="sm" className="bg-mca-blue text-white text-xs font-bold rounded-full">
                Exporter le registre (CSV)
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-slate-700">
                <thead className="bg-slate-100 text-slate-900 font-bold uppercase text-[10px]">
                  <tr>
                    <th className="p-3">Matricule</th>
                    <th className="p-3">Nom & Prénom</th>
                    <th className="p-3">Ville / Territoire</th>
                    <th className="p-3">Qualité</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Statut</th>
                    <th className="p-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {membersList.map(member => (
                    <tr key={member.id} className="hover:bg-slate-50">
                      <td className="p-3 font-mono font-bold text-mca-blue">{member.id}</td>
                      <td className="p-3 font-bold text-slate-900">{member.name}</td>
                      <td className="p-3">{member.city}</td>
                      <td className="p-3"><span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 font-medium">{member.type}</span></td>
                      <td className="p-3 text-slate-400">{member.date}</td>
                      <td className="p-3">
                        {member.status === "Validé" ? (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">Validé</span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px]">En attente</span>
                        )}
                      </td>
                      <td className="p-3 text-right space-x-2">
                        {member.status !== "Validé" && (
                          <Button onClick={() => handleValidateMember(member.id)} size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] h-7 px-3 rounded-full">
                            Valider
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: PUBLISH ANNOUNCEMENTS */}
        {activeTab === "publish" && (
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 md:p-8 space-y-6 shadow-sm">
              <div className="border-b border-slate-100 pb-4">
                <h2 className="text-xl font-bold text-mca-blue">Rédiger un Communiqué / Annonce Officielle</h2>
                <p className="text-xs text-slate-500">Cette publication sera visible instantanément sur le site et l'application mobile.</p>
              </div>

              <form onSubmit={handleCreateAnnouncement} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Titre de l'annonce *</label>
                  <Input
                    required
                    placeholder="Ex: Declaration officielle du Bureau Fédéral concernant..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Catégorie *</label>
                  <Select value={newCategory} onValueChange={setNewCategory}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Communiqué Officiel">Communiqué Officiel</SelectItem>
                      <SelectItem value="Action de Terrain">Action de Terrain</SelectItem>
                      <SelectItem value="Événement Populaire">Événement Populaire</SelectItem>
                      <SelectItem value="Message de la Présidence">Message de la Présidence</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Contenu détaillé *</label>
                  <Textarea
                    required
                    placeholder="Rédigez le texte officiel du communiqué..."
                    rows={6}
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                  />
                </div>

                <Button type="submit" className="w-full bg-mca-blue hover:bg-mca-royal text-white font-bold rounded-full py-5 text-sm">
                  <Send className="h-4 w-4 mr-2" /> Publier l'annonce officielle
                </Button>
              </form>
            </div>

            <div className="md:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
              <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">Dernières Annonces Publiées</h3>
              <div className="space-y-3">
                {announcements.map(item => (
                  <div key={item.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold">{item.category}</span>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <span className="text-[10px] text-slate-400">Publié le {item.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FACEBOOK SYNC SETTINGS */}
        {activeTab === "facebook" && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 space-y-6 shadow-sm max-w-3xl mx-auto">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-xl font-bold text-blue-600 flex items-center gap-2">
                <Facebook className="h-6 w-6" /> Configuration de la Synchronisation Facebook
              </h2>
              <p className="text-xs text-slate-500">Liez l'URL de votre page officielle Facebook pour synchroniser les posts automatiquement.</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">URL de la Page Facebook Officielle</label>
                <Input defaultValue="https://www.facebook.com/facebook" className="bg-slate-50 font-mono text-xs" />
              </div>

              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 space-y-2">
                <span className="font-bold flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-blue-600" /> Facebook Page Plugin SDK Actif</span>
                <p>Toute publication publique postée sur la page officielle apparaît automatiquement dans la rubrique Flux Facebook du site web.</p>
              </div>

              <Button onClick={() => alert("Paramètres Facebook enregistrés !")} className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full px-6 text-xs">
                Enregistrer les paramètres
              </Button>
            </div>
          </div>
        )}

      </section>

      <Footer />
    </div>
  );
};

export default AdminPage;
