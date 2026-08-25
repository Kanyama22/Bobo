import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Send, Facebook, CheckCircle2 } from "lucide-react";

export const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.message) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-mca-blue via-mca-royal to-slate-900 text-white py-16 px-4">
        <div className="container mx-auto text-center max-w-4xl space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold uppercase tracking-wider">
            Écoute & Proximité
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Contactez le MCA / Haut-Katanga
          </h1>
          <p className="text-slate-200 text-base md:text-lg max-w-2xl mx-auto">
            Une question, une suggestion ou une envie de s'engager ? Le Bureau Fédéral est à votre entière disposition.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-12 px-4 container mx-auto max-w-6xl flex-1 grid md:grid-cols-12 gap-10">

        {/* Contact Info Card */}
        <div className="md:col-span-5 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-8">
          <div>
            <h2 className="text-2xl font-extrabold text-mca-blue mb-2">Siège Provincial</h2>
            <p className="text-slate-600 text-sm">Fédération Provinciale du Haut-Katanga</p>
          </div>

          <div className="space-y-6 text-sm text-slate-700">
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Adresse Physique</h3>
                <p className="text-slate-600">Avenue Kilela Balanda, Commune de Lubumbashi, Province du Haut-Katanga, RDC</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-blue-100 text-mca-blue flex items-center justify-center shrink-0">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Téléphones Officielles</h3>
                <p className="text-slate-600">+243 810 000 000 / +243 990 000 000</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Adresse Électronique</h3>
                <p className="text-slate-600">contact@mca-hautkatanga.org</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Heures d'Ouverture du Bureau</h3>
                <p className="text-slate-600">Lundi au Samedi : 08h00 - 17h00</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-3">Réseaux Sociaux Officiels</h3>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-colors"
            >
              <Facebook className="h-4 w-4" /> Suivre la Page Facebook
            </a>
          </div>
        </div>

        {/* Form Card */}
        <div className="md:col-span-7 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-1">Envoyez-nous un Message</h2>
            <p className="text-slate-500 text-xs">Remplissez ce formulaire et notre équipe vous répondra dans les plus brefs délais.</p>
          </div>

          {submitted ? (
            <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
              <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto" />
              <h3 className="text-xl font-bold text-emerald-900">Message Envoyé avec Succès !</h3>
              <p className="text-sm text-emerald-800">Merci pour votre intérêt envers le MCA / Haut-Katanga. Votre message a bien été transmis au secrétariat.</p>
              <Button onClick={() => setSubmitted(false)} variant="outline" className="mt-2 text-xs">
                Envoyer un autre message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Nom Complet *</label>
                  <Input
                    required
                    placeholder="Votre nom..."
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Numéro de Téléphone</label>
                  <Input
                    placeholder="+243..."
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Adresse Email</label>
                  <Input
                    type="email"
                    placeholder="exemple@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Sujet du Message</label>
                  <Input
                    placeholder="Ex: Demande d'information, Adhésion..."
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Votre Message *</label>
                <Textarea
                  required
                  rows={5}
                  placeholder="Écrivez votre message ici..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <Button type="submit" className="w-full bg-mca-blue hover:bg-mca-royal text-white font-bold rounded-full py-6 text-sm">
                <Send className="h-4 w-4 mr-2" /> Envoyer mon message
              </Button>
            </form>
          )}
        </div>

      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
