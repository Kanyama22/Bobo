import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, Target, Users, MapPin, Award, CheckCircle2, ArrowRight } from "lucide-react";

export const AboutPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-mca-blue via-mca-royal to-slate-900 text-white py-16 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-amber-400/30">
            Histoire & Organisation
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            À propos du Mouvement des Citoyens Engagés (MCA)
          </h1>
          <p className="text-lg text-slate-200 leading-relaxed">
            Découvrez l'histoire, la structure institutionnelle et l'engagement indéfectible de la fédération MCA / Haut-Katanga au service du peuple.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 container mx-auto flex-1 max-w-6xl space-y-16">
        {/* Intro Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-mca-blue border-l-4 border-amber-500 pl-4">
              Qui sommes-nous ?
            </h2>
            <p className="text-slate-700 leading-relaxed">
              Le <strong className="text-mca-blue">MCA (Mouvement des Citoyens Engagés)</strong> est une formation politique moderne, patriotique et sociale, engagée pour l'essor de la République Démocratique du Congo et particulièrement de la province du **Haut-Katanga**.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Ancré dans les valeurs d’équité, de bonne gouvernance et de proximité populaire, le MCA rassemble les femmes, les hommes, les jeunes et les cadres de toutes origines unis par la volonté d'impulser un changement concret et durable.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
                <Users className="h-8 w-8 text-amber-500" />
                <div>
                  <div className="text-xl font-bold text-mca-blue">+50 000</div>
                  <div className="text-xs text-slate-500">Membres Actifs</div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
                <MapPin className="h-8 w-8 text-mca-blue" />
                <div>
                  <div className="text-xl font-bold text-mca-blue">7 Territoires</div>
                  <div className="text-xs text-slate-500">Haut-Katanga Covered</div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-mca-blue to-amber-500 rounded-2xl p-8 text-white shadow-xl space-y-6">
              <Shield className="h-12 w-12 text-amber-300" />
              <h3 className="text-2xl font-bold">Notre Devise Fondatrice</h3>
              <p className="text-xl italic text-amber-100 font-serif">
                « Mobilisation • Union • Développement »
              </p>
              <p className="text-sm text-slate-200 leading-relaxed">
                Le Haut-Katanga constitue le cœur économique et minier du Congo. Le MCA veille à ce que ces richesses profitent directement à la population à travers des infrastructures modernes, la création d'emplois locaux et un soutien actif à la jeunesse.
              </p>
            </div>
          </div>
        </div>

        {/* Territory Structure */}
        <div className="bg-white p-8 md:p-12 rounded-2xl border border-slate-200 shadow-sm space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-mca-blue">
              Implantation Provinciale dans le Haut-Katanga
            </h2>
            <p className="text-slate-600 mt-2">
              Le MCA est présent sur tout l’échiquier provincial avec des représentations structurées.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Ville de Lubumbashi", detail: "Siège provincial, communes de Kampemba, Kamalondo, Ruashi, Kenya, Katuba, Annexe et Lubumbashi." },
              { title: "Ville de Likasi", detail: "Fédération urbaine de Likasi, communes de Panda, Kikula, Shiguru et Likasi." },
              { title: "Territoire de Kipushi", detail: "Coordination locale axée sur le développement frontalier et l'agriculture." },
              { title: "Territoire de Sakania", detail: "Représentation à Kasumbalesa et Sakania centre, hub économique." },
              { title: "Territoire de Kasenga", detail: "Mise en valeur du potentiel agricole, de la pêche et désenclavement." },
              { title: "Territoires de Kambove & Mitwaba", detail: "Proximité avec les communautés rurales, artisanales et minières." },
            ].map((item, index) => (
              <div key={index} className="p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition-colors">
                <div className="flex items-center gap-2 text-mca-blue font-bold text-lg mb-2">
                  <CheckCircle2 className="h-5 w-5 text-amber-500" /> {item.title}
                </div>
                <p className="text-slate-600 text-sm">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 md:p-12 text-slate-950 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div>
            <h3 className="text-2xl font-extrabold mb-2">Rejoignez l'histoire en marche</h3>
            <p className="text-slate-900 font-medium">Devenez membre officiel du MCA / Haut-Katanga et participez aux prises de décision.</p>
          </div>
          <Button asChild className="bg-mca-blue hover:bg-slate-900 text-white font-bold px-8 py-6 rounded-full shrink-0">
            <Link to="/membership" className="flex items-center gap-2">
              Formulaire d'Adhésion <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
