import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Users, Newspaper, Calendar, Facebook, UserCheck, Shield, ChevronRight, MapPin, Heart, ThumbsUp, MessageSquare, Share2, Award, Sparkles, CheckCircle2, ArrowRight
} from "lucide-react";

export const Index = () => {
  const [likes, setLikes] = useState<{ [key: string]: number }>({
    "hero-post": 482,
    "post-1": 315,
    "post-2": 240,
    "post-3": 189,
  });

  const [hasLiked, setHasLiked] = useState<{ [key: string]: boolean }>({});

  const handleLike = (id: string) => {
    if (hasLiked[id]) {
      setLikes((prev) => ({ ...prev, [id]: prev[id] - 1 }));
      setHasLiked((prev) => ({ ...prev, [id]: false }));
    } else {
      setLikes((prev) => ({ ...prev, [id]: prev[id] + 1 }));
      setHasLiked((prev) => ({ ...prev, [id]: true }));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative bg-gradient-to-r from-mca-blue via-mca-royal to-slate-900 text-white overflow-hidden py-16 md:py-24 px-4">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e29513_1px,transparent_1px)] [background-size:16px_16px]"></div>

          <div className="container mx-auto relative z-10 max-w-6xl">
            <div className="grid lg:grid-cols-12 gap-12 items-center">

              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-semibold uppercase tracking-wider">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  Site Officiel du Parti • Fédération du Haut-Katanga
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                  Mobilisation, Union & <span className="text-amber-400 underline decoration-amber-500/60 decoration-wavy underline-offset-8">Développement</span>
                </h1>

                <p className="text-lg md:text-xl text-slate-200 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  Bienvenue sur le portail institutionnel du <strong>MCA / Haut-Katanga</strong>. Un parti engagé auprès des citoyens de Lubumbashi, Likasi, Kipushi, Kasenga et de tous nos territoires pour la justice sociale et le progrès.
                </p>

                <div className="pt-4 flex flex-wrap gap-4 justify-center lg:justify-start">
                  <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold rounded-full px-8 shadow-lg shadow-amber-500/25">
                    <Link to="/membership" className="flex items-center gap-2 text-base">
                      <UserCheck className="h-5 w-5" /> Adhérer au Parti
                    </Link>
                  </Button>

                  <Button asChild size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 rounded-full px-8 text-base">
                    <Link to="/facebook" className="flex items-center gap-2">
                      <Facebook className="h-5 w-5 text-blue-400" /> Flux Facebook Direct
                    </Link>
                  </Button>
                </div>

                {/* Key stats */}
                <div className="pt-8 grid grid-cols-3 gap-4 border-t border-slate-700/60 max-w-md mx-auto lg:mx-0">
                  <div>
                    <div className="text-2xl md:text-3xl font-extrabold text-amber-400">7/7</div>
                    <div className="text-xs text-slate-300 uppercase font-medium mt-1">Territoires couverst</div>
                  </div>
                  <div>
                    <div className="text-2xl md:text-3xl font-extrabold text-amber-400">+50K</div>
                    <div className="text-xs text-slate-300 uppercase font-medium mt-1">Membres Actifs</div>
                  </div>
                  <div>
                    <div className="text-2xl md:text-3xl font-extrabold text-amber-400">100%</div>
                    <div className="text-xs text-slate-300 uppercase font-medium mt-1">Engagement Proche</div>
                  </div>
                </div>
              </div>

              {/* President / Message Highlight Card */}
              <div className="lg:col-span-5">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 md:p-8 rounded-2xl text-white shadow-2xl relative">
                  <div className="absolute -top-3 right-6 bg-amber-500 text-slate-950 text-xs font-bold uppercase px-3 py-1 rounded-full shadow">
                    Message de l'Administration
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-amber-400 to-mca-blue p-1 shrink-0">
                        <div className="h-full w-full rounded-full bg-slate-900 flex items-center justify-center font-bold text-amber-400 text-xl border border-amber-300">
                          MCA
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-white">Bureau Fédéral Haut-Katanga</h3>
                        <p className="text-xs text-amber-300 font-medium">Lubumbashi • République Démocratique du Congo</p>
                      </div>
                    </div>

                    <p className="text-sm text-slate-200 italic leading-relaxed pt-2 border-t border-white/10">
                      « Notre devoir envers le peuple katangais est de bâtir une province forte, moderne et solidaire. Nous croyons en l'action de terrain, la transparence et le respect de la parole donnée. »
                    </p>

                    <div className="pt-4 flex items-center justify-between border-t border-white/10 text-xs text-slate-300">
                      <button
                        onClick={() => handleLike("hero-post")}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors ${
                          hasLiked["hero-post"] ? "bg-amber-500 text-slate-950 font-bold" : "bg-white/10 hover:bg-white/20"
                        }`}
                      >
                        <ThumbsUp className="h-3.5 w-3.5" />
                        <span>{likes["hero-post"]} Likes</span>
                      </button>

                      <Link to="/publications" className="hover:text-amber-300 flex items-center gap-1 font-medium">
                        Voir les communiqués <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* RECENT ANNOUNCEMENTS / NEWS PREVIEW */}
        <section className="py-16 px-4 container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-amber-600 font-bold text-xs uppercase tracking-wider">Communication Officielle</span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-mca-blue tracking-tight mt-1">
                Dernières Actualités du MCA
              </h2>
            </div>
            <Button asChild variant="outline" className="border-mca-blue text-mca-blue hover:bg-mca-blue hover:text-white rounded-full">
              <Link to="/news" className="flex items-center gap-2">
                Voir toutes les actualités <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                id: "post-1",
                category: "Communiqué Officiel",
                date: "Aujourd'hui, 10:30",
                title: "Grande Mobilisation à Lubumbashi pour le Développement du Haut-Katanga",
                desc: "Le MCA réunit ses cadres et militants à la place de la Poste pour annoncer son programme d'action civique.",
                comments: 42,
              },
              {
                id: "post-2",
                category: "Événement de Terrain",
                date: "Hier, 15:45",
                title: "Inauguration de la Permanence du Parti dans la commune de Kampemba",
                desc: "Rapprochement avec les sympathisants locaux et mise en place des cellules d'écoute citoyenne.",
                comments: 28,
              },
              {
                id: "post-3",
                category: "Action Sociale",
                date: "Il y a 2 jours",
                title: "Soutien aux Jeunes Entreprenants et Agriculteurs de Likasi & Kipushi",
                desc: "Distribution d'équipements et ateliers d'accompagnement pour renforcer la souveraineté alimentaire.",
                comments: 35,
              },
            ].map((item) => (
              <article key={item.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-1 rounded-full bg-blue-50 text-mca-blue font-bold border border-blue-100">
                      {item.category}
                    </span>
                    <span className="text-slate-400">{item.date}</span>
                  </div>

                  <h3 className="font-bold text-lg text-slate-900 leading-snug hover:text-mca-blue transition-colors">
                    <Link to="/news">{item.title}</Link>
                  </h3>

                  <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                  <button
                    onClick={() => handleLike(item.id)}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-colors ${
                      hasLiked[item.id] ? "bg-amber-500 text-slate-950 font-bold" : "hover:bg-slate-200"
                    }`}
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                    <span>{likes[item.id]}</span>
                  </button>

                  <Link to="/news" className="flex items-center gap-1 hover:text-mca-blue font-medium">
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>{item.comments} Commentaires</span>
                  </Link>

                  <button
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({ title: item.title, url: window.location.href });
                      } else {
                        alert("Lien copié dans le presse-papier !");
                      }
                    }}
                    className="hover:text-mca-blue p-1 rounded hover:bg-slate-200"
                    title="Partager"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FACEBOOK INTEGRATION BANNER */}
        <section className="bg-gradient-to-r from-blue-900 via-mca-blue to-blue-950 text-white py-14 px-4">
          <div className="container mx-auto max-w-6xl grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/30">
                <Facebook className="h-4 w-4 text-blue-400" /> Facebook Live Sync
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold">
                Suivez en Direct nos Publications Facebook Officielle
              </h2>
              <p className="text-slate-200 text-sm md:text-base leading-relaxed max-w-2xl">
                Toutes nos annonces publiques, directs vidéo et activités dans le Haut-Katanga sont instantanément synchronisés et visibles directement sur le site.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-start md:justify-end">
              <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold rounded-full px-8">
                <Link to="/facebook">Voir le Flux Facebook</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* MEMBERSHIP CALL TO ACTION */}
        <section className="py-16 px-4 container mx-auto max-w-5xl">
          <div className="bg-white rounded-3xl border-2 border-amber-400/40 p-8 md:p-12 shadow-xl relative overflow-hidden">
            <div className="grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8 space-y-4">
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-xs uppercase tracking-wide">
                  Engagement Citoyen
                </span>
                <h2 className="text-2xl md:text-4xl font-extrabold text-mca-blue tracking-tight">
                  Rejoignez le MCA / Haut-Katanga Aujourd'hui
                </h2>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                  Remplissez notre formulaire d’adhésion complet en 11 points et obtenez votre confirmation ou carte de sympathisant numérique.
                </p>
                <div className="grid sm:grid-cols-2 gap-2 text-xs text-slate-700 pt-2 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-500" /> Informations Personnelles & Profil
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-500" /> Zone d'Engagement (Lubumbashi, Likasi...)
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-500" /> Type d'Adhésion & Motivation
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-500" /> Validation & Charte du Parti
                  </div>
                </div>
              </div>

              <div className="md:col-span-4 flex flex-col gap-3 justify-center items-stretch">
                <Button asChild size="lg" className="bg-mca-blue hover:bg-mca-royal text-white font-extrabold rounded-full py-6 text-base shadow-md">
                  <Link to="/membership" className="flex items-center justify-center gap-2">
                    <UserCheck className="h-5 w-5" /> Adhérer Maintenant
                  </Link>
                </Button>
                <Link to="/about" className="text-xs text-center text-slate-500 hover:text-mca-blue font-medium pt-1">
                  En savoir plus sur la charte du MCA →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
