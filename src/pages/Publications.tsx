import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { FileText, Download, ThumbsUp, Share2, Shield, Calendar, CheckCircle2, Award } from "lucide-react";

interface Publication {
  id: string;
  refNumber: string;
  title: string;
  type: string;
  date: string;
  summary: string;
  docUrl: string;
  likes: number;
}

const initialPublications: Publication[] = [
  {
    id: "pub-1",
    refNumber: "COMM-MCA-HK-001/2025",
    title: "Communiqué Officiel de la Présidence Fédérale sur le Redressement Économique du Haut-Katanga",
    type: "Communiqué Officiel",
    date: "12 Mai 2025",
    summary: "Déclaration solennelle fixant la position du MCA concernant les réformes de la redevance minière et la gratuité des soins de santé maternelle à Lubumbashi.",
    docUrl: "#",
    likes: 620,
  },
  {
    id: "pub-2",
    refNumber: "STAT-MCA-2024",
    title: "Statuts Révisés et Règlement Intérieur du Mouvement des Citoyens Engagés",
    type: "Document Fondateur",
    date: "15 Janvier 2025",
    summary: "Document institutionnel régissant le fonctionnement des fédérations, des ligues de jeunes et des comités de base.",
    docUrl: "#",
    likes: 450,
  },
  {
    id: "pub-3",
    refNumber: "RAP-SOC-HK-2025",
    title: "Rapport Stratégique sur la Jeunesse et l'Emploi à Likasi et Kipushi",
    type: "Rapport d'Orientation",
    date: "02 Avril 2025",
    summary: "Analyse terrain contenant 12 recommandations concrètes pour stimuler la création d'entreprises locales par les jeunes diplômés.",
    docUrl: "#",
    likes: 310,
  }
];

export const PublicationsPage = () => {
  const [publications, setPublications] = useState<Publication[]>(initialPublications);
  const [userLikes, setUserLikes] = useState<{ [key: string]: boolean }>({});

  const toggleLike = (id: string) => {
    setPublications(prev => prev.map(pub => {
      if (pub.id === id) {
        const liked = userLikes[id];
        return { ...pub, likes: liked ? pub.likes - 1 : pub.likes + 1 };
      }
      return pub;
    }));
    setUserLikes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-mca-blue to-mca-royal text-white py-16 px-4">
        <div className="container mx-auto text-center max-w-4xl space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold uppercase tracking-wider">
            Publications de l'Administration
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Actes Officiels & Communiqués du Bureau
          </h1>
          <p className="text-slate-200 text-base md:text-lg max-w-2xl mx-auto">
            Retrouvez tous les documents officiels, statuts, déclarations politiques et rapports publiés par le Bureau Fédéral MCA Haut-Katanga.
          </p>
        </div>
      </section>

      {/* Main Publications Stream */}
      <section className="py-12 px-4 container mx-auto max-w-5xl flex-1 space-y-8">
        {publications.map(pub => (
          <div key={pub.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-6 hover:shadow-md transition-shadow">
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-mca-blue text-white font-bold flex items-center gap-1">
                  <Shield className="h-3.5 w-3.5 text-amber-400" /> {pub.type}
                </span>
                <span className="font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{pub.refNumber}</span>
              </div>
              <span className="flex items-center gap-1 text-slate-500"><Calendar className="h-3.5 w-3.5 text-amber-500" /> Publié le {pub.date}</span>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-mca-blue">
                {pub.title}
              </h2>
              <p className="text-slate-700 text-sm leading-relaxed">
                {pub.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleLike(pub.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    userLikes[pub.id]
                      ? "bg-amber-500 text-slate-950 shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <ThumbsUp className="h-4 w-4" />
                  <span>{pub.likes} Mention J'aime</span>
                </button>

                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({ title: pub.title, text: pub.summary, url: window.location.href });
                    } else {
                      alert("Lien du communiqué copié !");
                    }
                  }}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium"
                >
                  <Share2 className="h-3.5 w-3.5 text-slate-500" /> Partager
                </button>
              </div>

              <Button
                onClick={() => alert(`Téléchargement du document ${pub.refNumber} en cours...`)}
                className="bg-mca-blue hover:bg-mca-royal text-white font-bold rounded-full text-xs px-6 flex items-center gap-2"
              >
                <Download className="h-4 w-4 text-amber-400" /> Télécharger au format PDF
              </Button>
            </div>
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
};

export default PublicationsPage;
