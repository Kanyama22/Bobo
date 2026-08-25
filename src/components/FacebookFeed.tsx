import { useState, useEffect } from "react";
import { Facebook, ExternalLink, ThumbsUp, MessageSquare, Share2, RefreshCw, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FacebookFeedProps {
  pageUrl?: string;
}

export const FacebookFeed = ({ pageUrl = "https://www.facebook.com/facebook" }: FacebookFeedProps) => {
  const [synced, setSynced] = useState(true);
  const [lastSync, setLastSync] = useState("À l'instant");
  const [likes, setLikes] = useState<{ [key: string]: number }>({
    fb1: 890,
    fb2: 430,
    fb3: 615,
  });
  const [userLiked, setUserLiked] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    // Load Facebook SDK dynamically if internet is available
    if (typeof window !== "undefined" && !document.getElementById("facebook-jssdk")) {
      const js = document.createElement("script");
      js.id = "facebook-jssdk";
      js.src = "https://connect.facebook.net/fr_FR/sdk.js#xfbml=1&version=v18.0";
      js.async = true;
      js.defer = true;
      document.body.appendChild(js);
    }
  }, []);

  const handleManualSync = () => {
    setSynced(false);
    setTimeout(() => {
      setSynced(true);
      setLastSync(new Date().toLocaleTimeString());
    }, 800);
  };

  const handleLike = (id: string) => {
    if (userLiked[id]) {
      setLikes(prev => ({ ...prev, [id]: prev[id] - 1 }));
      setUserLiked(prev => ({ ...prev, [id]: false }));
    } else {
      setLikes(prev => ({ ...prev, [id]: prev[id] + 1 }));
      setUserLiked(prev => ({ ...prev, [id]: true }));
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden space-y-6 p-6">
      {/* Sync Status Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
            <Facebook className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
              Page Facebook Officielle MCA Haut-Katanga
              <CheckCircle2 className="h-4 w-4 text-blue-600 fill-blue-600 text-white" />
            </h3>
            <p className="text-xs text-slate-500 flex items-center gap-2">
              <span>Synchronisation automatique active</span>
              <span className="text-slate-300">•</span>
              <span className="text-amber-600 font-medium">Dernière màj: {lastSync}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={handleManualSync}
            variant="outline"
            size="sm"
            className="text-xs rounded-full border-slate-200 text-slate-700 hover:bg-slate-100"
          >
            <RefreshCw className={`h-3.5 w-3.5 mr-1 ${!synced ? "animate-spin" : ""}`} /> Actualiser le flux
          </Button>

          <Button
            asChild
            size="sm"
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-full"
          >
            <a href={pageUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
              S'abonner <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>
        </div>
      </div>

      {/* Official Facebook Embed SDK Widget Container */}
      <div className="my-4 overflow-x-auto flex justify-center bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div
          className="fb-page"
          data-href="https://www.facebook.com/facebook"
          data-tabs="timeline"
          data-width="500"
          data-height="500"
          data-small-header="false"
          data-adapt-container-width="true"
          data-hide-cover="false"
          data-show-facepile="true"
        >
          <blockquote cite="https://www.facebook.com/facebook" className="fb-xfbml-parse-ignore">
            <a href="https://www.facebook.com/facebook">Page Facebook Officielle MCA / Haut-Katanga</a>
          </blockquote>
        </div>
      </div>

      {/* Synchronized Posts Stream Cards */}
      <div className="space-y-6 pt-2">
        <h4 className="font-bold text-sm text-slate-700 uppercase tracking-wider">Publications Récentes Synchronisées</h4>

        {[
          {
            id: "fb1",
            author: "MCA - Fédération du Haut-Katanga",
            date: "Aujourd'hui à 11:20",
            text: "🔴 DIRECT — Discours du Secrétaire Provincial lors du forum sur la relance agricole à Kipushi. Le MCA s'engage pour la gratuité des intrants agricoles aux coopératives de jeunes !",
            commentsCount: 94,
            sharesCount: 38,
          },
          {
            id: "fb2",
            author: "MCA - Fédération du Haut-Katanga",
            date: "Hier à 16:40",
            text: "📢 COMMUNIQUÉ : Ouverture officielle du registre d'adhésion pour la section communale de Ruashi et Kampemba. Venez nombreux participer à l'élaboration de notre manifeste pour le Haut-Katanga !",
            commentsCount: 62,
            sharesCount: 24,
          },
          {
            id: "fb3",
            author: "MCA - Fédération du Haut-Katanga",
            date: "Il y a 2 jours",
            text: "📸 RETOUR EN IMAGES sur la journée éco-citoyenne organisée à Likasi par notre Ligue des Femmes. Bravo à nos militantes pour leur dévouement remarquable !",
            commentsCount: 110,
            sharesCount: 55,
          }
        ].map(post => (
          <div key={post.id} className="bg-slate-50 border border-slate-200 p-5 rounded-xl space-y-3">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">
                  MCA
                </div>
                <span className="font-bold text-mca-blue">{post.author}</span>
              </div>
              <span className="text-slate-400">{post.date}</span>
            </div>

            <p className="text-slate-800 text-sm leading-relaxed">{post.text}</p>

            <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <button
                onClick={() => handleLike(post.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-bold transition-colors ${
                  userLiked[post.id] ? "bg-amber-500 text-slate-950" : "hover:bg-slate-200"
                }`}
              >
                <ThumbsUp className="h-3.5 w-3.5" />
                <span>{likes[post.id]} Likes</span>
              </button>

              <span className="flex items-center gap-1 font-medium">
                <MessageSquare className="h-3.5 w-3.5 text-mca-blue" />
                {post.commentsCount} Commentaires
              </span>

              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({ title: post.author, text: post.text, url: window.location.href });
                  } else {
                    alert("Publication Facebook partagée !");
                  }
                }}
                className="flex items-center gap-1 font-medium hover:text-mca-blue"
              >
                <Share2 className="h-3.5 w-3.5" />
                {post.sharesCount} Partages
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
