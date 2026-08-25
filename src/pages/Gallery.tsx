import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Image as ImageIcon, Video, Play, ThumbsUp, Eye, Sparkles } from "lucide-react";

interface MediaItem {
  id: string;
  title: string;
  type: "photo" | "video";
  location: string;
  date: string;
  url: string;
  likes: number;
}

const mediaItemsList: MediaItem[] = [
  {
    id: "g-1",
    title: "Meeting Populaire au Cœur de Lubumbashi",
    type: "photo",
    location: "Lubumbashi",
    date: "12 Mai 2025",
    url: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=800&q=80",
    likes: 312,
  },
  {
    id: "g-2",
    title: "Inauguration du Siège Fédéral de Likasi",
    type: "photo",
    location: "Likasi",
    date: "08 Mai 2025",
    url: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80",
    likes: 245,
  },
  {
    id: "g-3",
    title: "Conférence de Presse de la Ligue des Jeunes",
    type: "video",
    location: "Lubumbashi",
    date: "01 Mai 2025",
    url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80",
    likes: 489,
  },
  {
    id: "g-4",
    title: "Distribution d'équipements aux agriculteurs de Kipushi",
    type: "photo",
    location: "Kipushi",
    date: "25 Avril 2025",
    url: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
    likes: 198,
  },
];

export const GalleryPage = () => {
  const [items, setItems] = useState<MediaItem[]>(mediaItemsList);
  const [filter, setFilter] = useState<"all" | "photo" | "video">("all");
  const [likes, setLikes] = useState<{ [key: string]: boolean }>({});

  const toggleLike = (id: string) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const isLiked = likes[id];
        return { ...item, likes: isLiked ? item.likes - 1 : item.likes + 1 };
      }
      return item;
    }));
    setLikes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredItems = items.filter(item => filter === "all" || item.type === filter);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-mca-blue to-mca-royal text-white py-16 px-4">
        <div className="container mx-auto text-center max-w-4xl space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold uppercase tracking-wider">
            Médiathèque Officielle
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Galerie Photos & Vidéos MCA
          </h1>
          <p className="text-slate-200 text-base md:text-lg max-w-2xl mx-auto">
            Revivez en images et reportages vidéos les temps forts du Mouvement des Citoyens Engagés sur le terrain katangais.
          </p>

          {/* Filter Tabs */}
          <div className="flex justify-center gap-3 pt-4">
            <button
              onClick={() => setFilter("all")}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                filter === "all" ? "bg-amber-500 text-slate-950" : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              Tous les médias
            </button>
            <button
              onClick={() => setFilter("photo")}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1 ${
                filter === "photo" ? "bg-amber-500 text-slate-950" : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" /> Photos
            </button>
            <button
              onClick={() => setFilter("video")}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1 ${
                filter === "video" ? "bg-amber-500 text-slate-950" : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Video className="h-3.5 w-3.5" /> Vidéos
            </button>
          </div>
        </div>
      </section>

      {/* Grid Showcase */}
      <section className="py-12 px-4 container mx-auto max-w-6xl flex-1">
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between">
              <div className="relative aspect-video bg-slate-900 overflow-hidden">
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />

                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <div className="h-14 w-14 rounded-full bg-amber-500/90 text-slate-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="h-6 w-6 fill-slate-950 ml-1" />
                    </div>
                  </div>
                )}

                <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/20">
                  {item.location}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span className="uppercase font-bold text-amber-600">{item.type}</span>
                  <span>{item.date}</span>
                </div>

                <h3 className="font-bold text-lg text-slate-900 leading-tight">
                  {item.title}
                </h3>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <button
                    onClick={() => toggleLike(item.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-bold transition-colors ${
                      likes[item.id] ? "bg-amber-500 text-slate-950" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                    <span>{item.likes} J'aime</span>
                  </button>

                  <button
                    onClick={() => alert(`Visualisation plein écran de : ${item.title}`)}
                    className="flex items-center gap-1 text-mca-blue font-bold hover:underline"
                  >
                    <Eye className="h-4 w-4" /> Agrandir
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GalleryPage;
