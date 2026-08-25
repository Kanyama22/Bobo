import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Target, Compass, Heart, Zap, ShieldCheck, Landmark, Building2, Sprout, GraduationCap, Scale } from "lucide-react";

export const VisionPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-mca-blue to-mca-royal text-white py-16 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold uppercase tracking-wider mb-4">
            Projet de Société
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Vision, Mission et Valeurs du MCA
          </h1>
          <p className="text-lg text-slate-200 leading-relaxed">
            Pour un Haut-Katanga transformé, industrialisé et souverain, où chaque citoyen bénéficie équitablement de la prospérité commune.
          </p>
        </div>
      </section>

      {/* Main Vision Grid */}
      <section className="py-16 px-4 container mx-auto flex-1 max-w-6xl space-y-16">

        {/* Vision, Mission, Values */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="h-12 w-12 rounded-xl bg-blue-100 text-mca-blue flex items-center justify-center mb-6">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-mca-blue mb-3">Notre Vision</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Bâtir un Haut-Katanga fort, moderne et industrialisé, capable d'offrir un emploi digne à chaque jeune, des soins de santé accessibles, une éducation de qualité et une justice égale pour tous.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="h-12 w-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center mb-6">
              <Compass className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-mca-blue mb-3">Notre Mission</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Mobiliser les citoyens autour de projets de développement local, représenter fidèlement les aspirations de la population katangaise et participer activement à la gouvernance publique avec rigueur.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="h-12 w-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center mb-6">
              <Heart className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-mca-blue mb-3">Nos Valeurs</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Patriotisme, intégrité, solidarité sociale, transparence administrative et redevabilité envers le peuple.
            </p>
          </div>
        </div>

        {/* 4 Pillars Section */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-extrabold text-mca-blue">
              Les 4 Piliers d'Action pour le Haut-Katanga
            </h2>
            <p className="text-slate-600 mt-2">
              Le programme stratégique du MCA pour dynamiser la province.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl border border-slate-200 flex gap-4">
              <div className="h-10 w-10 rounded-lg bg-mca-blue text-white flex items-center justify-center shrink-0 mt-1">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">1. Transformation Économique & Emploi des Jeunes</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Valorisation locale des minerais (cuivre, cobalt), création d'usines de transformation à Lubumbashi et Likasi, et soutien massif à l'entrepreneuriat des jeunes et femmes katangaises.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 flex gap-4">
              <div className="h-10 w-10 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 mt-1 font-bold">
                <Sprout className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">2. Agriculture & Souveraineté Alimentaire</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Autonomie céréalière (maïs, manioc) dans les territoires de Kasenga, Kipushi et Sakania pour faire chuter les prix des denrées de première nécessité sur le marché local.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 flex gap-4">
              <div className="h-10 w-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-1">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">3. Infrastructures & Énergie</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Désenclavement des territoires par des routes modernes, électrification urbaine et rurale, et accès universel à l'eau potable dans toutes les communes.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 flex gap-4">
              <div className="h-10 w-10 rounded-lg bg-red-600 text-white flex items-center justify-center shrink-0 mt-1">
                <Scale className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">4. Justice Sociale & Proximité Citoyenne</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Transparence dans la gestion publique, soutien aux vulnérables, couverture santé de base et renforcement de l'éducation primaire et secondaire gratuite.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Commitment box */}
        <div className="bg-mca-blue rounded-2xl p-8 md:p-12 text-white text-center space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold">Partagez-vous cette vision ?</h2>
          <p className="text-slate-200 max-w-2xl mx-auto">
            La transformation du Haut-Katanga ne se fera pas sans vous. Rejoignez dès aujourd'hui les milliers de sympathisants et militants du MCA.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-8 py-6 rounded-full">
              <Link to="/membership">Adhérer au MCA</Link>
            </Button>
            <Button asChild variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 rounded-full">
              <Link to="/contact">Contacter le bureau</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VisionPage;
