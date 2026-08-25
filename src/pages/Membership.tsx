import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/Checkbox";
import { Label } from "@/components/ui/label";
import {
  UserCheck, Shield, CheckCircle2, Award, FileCheck, ArrowRight, Printer, Sparkles, MapPin, Phone, Mail, User, Briefcase, Heart, Calendar, Clock, MessageSquare, Upload
} from "lucide-react";

export const MembershipPage = () => {
  const [step, setStep] = useState<"form" | "card">("form");

  // Form state across 11 required prompt sections
  const [formData, setFormData] = useState({
    // 1. Informations Personnelles
    fullName: "",
    gender: "Homme",
    birthDate: "",
    birthPlace: "",

    // 2. Coordonnées
    address: "",
    cityTerritory: "Lubumbashi",
    phone: "",
    email: "",

    // 3. Profil du Membre
    profession: "",
    sector: "Privé",
    educationLevel: "Université / Supérieur",

    // 4. Type d'Adhésion
    membershipType: "Membre Effectif",

    // 5. Motivation d'Adhésion
    motivation: "",

    // 6. Zone d'Engagement
    communeTerritory: "Lubumbashi (Commune Annexe)",

    // 7. Disponibilité
    availability: "Temps Partiel / Événements",

    // 8. Préférences de Communication
    communicationPref: "WhatsApp & SMS",

    // 9. Documents joints / Photo
    hasPhoto: true,

    // 10. Acceptation du Règlement et des Conditions
    acceptTerms: false,

    // 11. Signature ou validation finale
    signatureName: "",
  });

  const [memberCard, setMemberCard] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.acceptTerms) {
      alert("Veuillez remplir votre nom complet, numéro de téléphone et accepter les conditions du parti.");
      return;
    }

    const cardId = `MCA-HK-${Math.floor(100000 + Math.random() * 900000)}`;
    setMemberCard({
      id: cardId,
      name: formData.fullName,
      type: formData.membershipType,
      location: formData.cityTerritory,
      commune: formData.communeTerritory,
      phone: formData.phone,
      date: new Date().toLocaleDateString("fr-FR"),
    });

    setStep("card");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-mca-blue via-mca-royal to-slate-900 text-white py-16 px-4">
        <div className="container mx-auto text-center max-w-4xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold uppercase tracking-wider">
            <UserCheck className="h-4 w-4" /> Formulaire d'Engagement Citoyen
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Adhésion au Parti MCA / Haut-Katanga
          </h1>
          <p className="text-slate-200 text-base md:text-lg max-w-2xl mx-auto">
            Rejoignez notre grand mouvement populaire. Remplissez le formulaire officiel en 11 points et obtenez votre carte de membre numérique instantanée.
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-12 px-4 container mx-auto max-w-4xl flex-1">
        {step === "form" ? (
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 md:p-10 space-y-10">

            {/* 1. INFORMATIONS PERSONNELLES */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                <span className="h-8 w-8 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-sm">1</span>
                <h2 className="text-xl font-bold text-mca-blue">Informations Personnelles</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-slate-700">Nom Complet (Nom, Postnom, Prénom) *</Label>
                  <Input
                    required
                    placeholder="Ex: Mwamba Kabongo Jean"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-slate-700">Genre *</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(val) => setFormData({ ...formData, gender: val })}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Homme">Homme</SelectItem>
                      <SelectItem value="Femme">Femme</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-slate-700">Date de Naissance</Label>
                  <Input
                    type="date"
                    value={formData.birthDate}
                    onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-slate-700">Lieu de Naissance</Label>
                  <Input
                    placeholder="Ex: Lubumbashi"
                    value={formData.birthPlace}
                    onChange={(e) => setFormData({ ...formData, birthPlace: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* 2. COORDONNÉES */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                <span className="h-8 w-8 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-sm">2</span>
                <h2 className="text-xl font-bold text-mca-blue">Coordonnées</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-slate-700">Numéro de Téléphone (WhatsApp) *</Label>
                  <Input
                    required
                    placeholder="+243 810 000 000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-slate-700">Adresse Email</Label>
                  <Input
                    type="email"
                    placeholder="exemple@domaine.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-slate-700">Ville / Territoire *</Label>
                  <Select
                    value={formData.cityTerritory}
                    onValueChange={(val) => setFormData({ ...formData, cityTerritory: val })}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Lubumbashi">Lubumbashi</SelectItem>
                      <SelectItem value="Likasi">Likasi</SelectItem>
                      <SelectItem value="Kipushi">Kipushi</SelectItem>
                      <SelectItem value="Kasenga">Kasenga</SelectItem>
                      <SelectItem value="Sakania">Sakania (Kasumbalesa)</SelectItem>
                      <SelectItem value="Kambove">Kambove</SelectItem>
                      <SelectItem value="Mitwaba">Mitwaba</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-slate-700">Adresse Résidentielle</Label>
                  <Input
                    placeholder="Quartier, Avenue, N°..."
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* 3. PROFIL DU MEMBRE */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                <span className="h-8 w-8 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-sm">3</span>
                <h2 className="text-xl font-bold text-mca-blue">Profil du Membre</h2>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-slate-700">Profession / Occupation</Label>
                  <Input
                    placeholder="Ex: Enseignant, Ingénieur, Commerçant..."
                    value={formData.profession}
                    onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-slate-700">Secteur d'Activité</Label>
                  <Select
                    value={formData.sector}
                    onValueChange={(val) => setFormData({ ...formData, sector: val })}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Public / État">Public / État</SelectItem>
                      <SelectItem value="Privé / Entreprise">Privé / Entreprise</SelectItem>
                      <SelectItem value="Minier / Métallurgie">Minier / Métallurgie</SelectItem>
                      <SelectItem value="Agricole / Informel">Agricole / Informel</SelectItem>
                      <SelectItem value="Étudiant / Recherche">Étudiant / Recherche</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-slate-700">Niveau d'Études</Label>
                  <Select
                    value={formData.educationLevel}
                    onValueChange={(val) => setFormData({ ...formData, educationLevel: val })}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Secondaire / Diplôme d'État">Secondaire / Diplôme d'État</SelectItem>
                      <SelectItem value="Université / Supérieur">Université / Supérieur</SelectItem>
                      <SelectItem value="Doctorat / Master">Doctorat / Master</SelectItem>
                      <SelectItem value="Autre / Formation Pro">Autre / Formation Pro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* 4. TYPE D'ADHÉSION */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                <span className="h-8 w-8 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-sm">4</span>
                <h2 className="text-xl font-bold text-mca-blue">Type d'Adhésion</h2>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { title: "Membre Effectif", desc: "Engagement politique complet et participation active" },
                  { title: "Sympathisant", desc: "Soutien aux actions du parti sans fonction exécutive" },
                  { title: "Ligue des Jeunes", desc: "Réservé aux jeunes de 18 à 35 ans" },
                  { title: "Ligue des Femmes", desc: "Leadership et autonomisation des femmes katangaises" },
                ].map((item) => (
                  <div
                    key={item.title}
                    onClick={() => setFormData({ ...formData, membershipType: item.title })}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      formData.membershipType === item.title
                        ? "bg-amber-500/10 border-amber-500 text-mca-blue font-bold shadow-sm"
                        : "bg-slate-50 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="text-sm font-bold">{item.title}</div>
                    <div className="text-[11px] text-slate-500 mt-1 font-normal">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. MOTIVATION D'ADHÉSION */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                <span className="h-8 w-8 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-sm">5</span>
                <h2 className="text-xl font-bold text-mca-blue">Motivation d'Adhésion</h2>
              </div>

              <Textarea
                placeholder="Pourquoi souhaitez-vous rejoindre le MCA / Haut-Katanga ? (Quels projets ou valeurs vous inspirent le plus ?)"
                rows={3}
                value={formData.motivation}
                onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
              />
            </div>

            {/* 6. ZONE D'ENGAGEMENT */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                <span className="h-8 w-8 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-sm">6</span>
                <h2 className="text-xl font-bold text-mca-blue">Zone d'Engagement Terrain</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-slate-700">Commune / Secteur de Rattachement</Label>
                  <Input
                    placeholder="Ex: Commune de Kampemba, Ruashi, Panda..."
                    value={formData.communeTerritory}
                    onChange={(e) => setFormData({ ...formData, communeTerritory: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* 7. DISPONIBILITÉ & 8. PRÉFÉRENCES */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                  <span className="h-8 w-8 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-sm">7</span>
                  <h2 className="text-lg font-bold text-mca-blue">Disponibilité</h2>
                </div>
                <Select
                  value={formData.availability}
                  onValueChange={(val) => setFormData({ ...formData, availability: val })}
                >
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Temps Plein / Permanent">Temps Plein / Permanent</SelectItem>
                    <SelectItem value="Temps Partiel / Événements">Temps Partiel / Événements</SelectItem>
                    <SelectItem value="Bénévolat de week-end">Bénévolat de week-end</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                  <span className="h-8 w-8 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-sm">8</span>
                  <h2 className="text-lg font-bold text-mca-blue">Préférences de Communication</h2>
                </div>
                <Select
                  value={formData.communicationPref}
                  onValueChange={(val) => setFormData({ ...formData, communicationPref: val })}
                >
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="WhatsApp & SMS">WhatsApp & SMS</SelectItem>
                    <SelectItem value="Email & Directives">Email & Directives</SelectItem>
                    <SelectItem value="Appels Téléphoniques">Appels Téléphoniques</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* 9. DOCUMENTS JOINTS */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                <span className="h-8 w-8 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-sm">9</span>
                <h2 className="text-xl font-bold text-mca-blue">Photo de Profil / Document d'Identité</h2>
              </div>

              <div className="p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-center space-y-2">
                <Upload className="h-8 w-8 text-amber-500 mx-auto" />
                <p className="text-xs text-slate-600 font-medium">Glissez votre photo d'identité ou pièce d'identité (Optionnel)</p>
                <span className="inline-block px-3 py-1 bg-white border border-slate-200 rounded-md text-[10px] text-slate-500">
                  Format JPG, PNG (Max 5 Mo) — Prévisualisation automatique sur la carte
                </span>
              </div>
            </div>

            {/* 10. ACCEPTATION DU RÈGLEMENT */}
            <div className="space-y-4 bg-amber-50 border border-amber-200 p-6 rounded-2xl">
              <div className="flex items-center gap-3 border-b border-amber-200 pb-3">
                <span className="h-8 w-8 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-sm">10</span>
                <h2 className="text-xl font-bold text-mca-blue">Acceptation du Règlement et des Conditions</h2>
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="terms"
                  checked={formData.acceptTerms}
                  onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
                  className="mt-1 h-5 w-5 text-amber-500 rounded border-slate-300 focus:ring-amber-400"
                />
                <label htmlFor="terms" className="text-xs text-slate-800 leading-relaxed cursor-pointer font-medium">
                  Je soussigné(e), confirme l'exactitude des renseignements fournis et déclare adhérer librement aux statuts, valeurs patriotiques, au règlement intérieur et aux idéaux du <strong>Mouvement des Citoyens Engagés (MCA / Haut-Katanga)</strong>.
                </label>
              </div>
            </div>

            {/* 11. SIGNATURE ET VALIDATION FINALE */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                <span className="h-8 w-8 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-sm">11</span>
                <h2 className="text-xl font-bold text-mca-blue">Validation Finale & Signature Numérique</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-slate-700">Signature (Tapez votre Nom et Prénom)</Label>
                  <Input
                    placeholder="Signature numérique..."
                    value={formData.signatureName}
                    onChange={(e) => setFormData({ ...formData, signatureName: e.target.value })}
                  />
                </div>

                <div className="flex items-end">
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold rounded-full py-6 text-base shadow-lg"
                  >
                    Valider mon Adhésion & Générer ma Carte <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </div>
              </div>
            </div>

          </form>
        ) : (
          /* DIGITAL MEMBERSHIP CARD RESULT */
          <div className="space-y-8">
            <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl text-emerald-900 text-center space-y-2">
              <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
              <h2 className="text-2xl font-extrabold">Félicitations ! Votre Adhésion est Enregistrée.</h2>
              <p className="text-sm text-emerald-800">
                Vous êtes désormais officiellement inscrit comme <strong>{memberCard.type}</strong> de la fédération MCA / Haut-Katanga.
              </p>
            </div>

            {/* CARD GRAPHIC */}
            <div className="max-w-md mx-auto bg-gradient-to-br from-mca-blue via-mca-royal to-slate-900 rounded-3xl text-white p-6 shadow-2xl border-2 border-amber-400 relative overflow-hidden space-y-6">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl"></div>

              {/* Top Card Header */}
              <div className="flex items-center justify-between border-b border-white/20 pb-4">
                <div className="flex items-center gap-2">
                  <div className="h-10 w-10 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-extrabold text-sm shadow">
                    MCA
                  </div>
                  <div>
                    <div className="font-extrabold text-sm tracking-wide text-white">MCA HAUT-KATANGA</div>
                    <div className="text-[9px] text-amber-300 font-medium">CARTE D'ADHÉRENT OFFICIELLE</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded-full">
                    RDC
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-4">
                  <div className="h-24 w-24 rounded-2xl bg-slate-800 border-2 border-amber-400 flex items-center justify-center text-amber-300 text-xs font-bold shadow-inner">
                    <User className="h-12 w-12 text-slate-400" />
                  </div>
                </div>
                <div className="col-span-8 space-y-1 text-xs">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Nom & Prénom</div>
                  <div className="font-extrabold text-base text-white truncate">{memberCard.name}</div>

                  <div className="grid grid-cols-2 gap-1 pt-1">
                    <div>
                      <div className="text-[9px] text-slate-400 uppercase">Qualité</div>
                      <div className="font-bold text-amber-300 truncate">{memberCard.type}</div>
                    </div>
                    <div>
                      <div className="text-[9px] text-slate-400 uppercase">Ville</div>
                      <div className="font-bold text-white truncate">{memberCard.location}</div>
                    </div>
                  </div>

                  <div className="pt-1">
                    <div className="text-[9px] text-slate-400 uppercase">Matricule</div>
                    <div className="font-mono font-bold text-xs text-amber-400 tracking-wider">{memberCard.id}</div>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-3 border-t border-white/20 flex items-center justify-between text-[10px] text-slate-300">
                <span>Délivrée le : {memberCard.date}</span>
                <span className="font-serif italic text-amber-200">Mobilisation • Union • Développement</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                onClick={() => window.print()}
                className="bg-mca-blue hover:bg-mca-royal text-white font-bold rounded-full px-6 flex items-center gap-2"
              >
                <Printer className="h-4 w-4" /> Imprimer ma Carte
              </Button>
              <Button
                onClick={() => setStep("form")}
                variant="outline"
                className="border-slate-300 text-slate-700 rounded-full px-6"
              >
                Nouvelle Adhésion
              </Button>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default MembershipPage;
