import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FacebookFeed } from "@/components/FacebookFeed";
import { Facebook, CheckCircle2 } from "lucide-react";

export const FacebookPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-blue-900 via-mca-blue to-slate-900 text-white py-16 px-4">
        <div className="container mx-auto text-center max-w-4xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-400/30">
            <Facebook className="h-4 w-4 text-blue-400" /> Intégration Sociale Directe
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Flux Officiel Facebook du MCA Haut-Katanga
          </h1>
          <p className="text-slate-200 text-base md:text-lg max-w-2xl mx-auto">
            Restez connecté en temps réel avec la page officielle Facebook du parti. Retrouvez tous les communiqués, vidéos en direct, photos et réactions des citoyens.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 container mx-auto max-w-4xl flex-1">
        <FacebookFeed />
      </section>

      <Footer />
    </div>
  );
};

export default FacebookPage;
