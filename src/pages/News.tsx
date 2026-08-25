import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  ThumbsUp, MessageSquare, Share2, Search, Calendar, Tag, CheckCircle2, Send
} from "lucide-react";

interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
}

interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  author: string;
  content: string;
  likes: number;
  comments: Comment[];
}

const initialArticles: Article[] = [
  {
    id: "news-1",
    title: "Grande Mobilisation Populaire du MCA à la Place de la Poste de Lubumbashi",
    category: "Politique & Rassemblement",
    date: "14 Mai 2025",
    author: "Fédération MCA Haut-Katanga",
    content: "Une foule immense s'est rassemblée ce samedi au cœur de Lubumbashi pour réaffirmer son soutien indéfectible au projet social du MCA. Le Bureau provincial a réitéré son appel à l'unité katangaise et à la défense des intérêts prioritaires de la population.",
    likes: 540,
    comments: [
      { id: "c1", author: "Jean-Paul Mukendi", text: "Bravo au MCA pour cette vision claire pour Lubumbashi !", date: "Il y a 2 heures" },
      { id: "c2", author: "Marie-Louise Kasonka", text: "Nous avons besoin de ce renouveau dans le Haut-Katanga.", date: "Il y a 1 heure" },
    ]
  },
  {
    id: "news-2",
    title: "Remise de Kits d'Appui aux Coopératives Agricoles de Kasenga et Sakania",
    category: "Développement Local",
    date: "10 Mai 2025",
    author: "Secrétariat à l'Agriculture MCA",
    content: "Dans le cadre du programme de souveraineté alimentaire provincial, la délégation du MCA a procédé à la distribution de semences et d'outils modernes pour soutenir les producteurs de maïs et de manioc.",
    likes: 388,
    comments: [
      { id: "c3", author: "Trésor Ilunga", text: "Une excellente initiative pour autonomiser nos territoires !", date: "Il y a 5 heures" }
    ]
  },
  {
    id: "news-3",
    title: "Forum des Jeunes et Cadres de Likasi : Formation à la Citoyenneté et au Leadership",
    category: "Jeunesse & Formation",
    date: "05 Mai 2025",
    author: "Ligue des Jeunes MCA",
    content: "Plus de 300 jeunes se sont réunis à Likasi pour des ateliers de formation sur la gestion publique, l'entrepreneuriat éco-responsable et les valeurs patriotiques pronées par le MCA.",
    likes: 412,
    comments: []
  }
];

export const NewsPage = () => {
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [userLikes, setUserLikes] = useState<{ [key: string]: boolean }>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [commentInputs, setCommentInputs] = useState<{ [key: string]: string }>({});
  const [authorInputs, setAuthorInputs] = useState<{ [key: string]: string }>({});

  const toggleLike = (id: string) => {
    setArticles(prev => prev.map(art => {
      if (art.id === id) {
        const liked = userLikes[id];
        return {
          ...art,
          likes: liked ? art.likes - 1 : art.likes + 1
        };
      }
      return art;
    }));
    setUserLikes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddComment = (articleId: string) => {
    const text = commentInputs[articleId]?.trim();
    const author = authorInputs[articleId]?.trim() || "Citoyen Engagé";
    if (!text) return;

    const newComment: Comment = {
      id: Date.now().toString(),
      author,
      text,
      date: "À l'instant"
    };

    setArticles(prev => prev.map(art => {
      if (art.id === articleId) {
        return {
          ...art,
          comments: [newComment, ...art.comments]
        };
      }
      return art;
    }));

    setCommentInputs(prev => ({ ...prev, [articleId]: "" }));
    setAuthorInputs(prev => ({ ...prev, [articleId]: "" }));
  };

  const filteredArticles = articles.filter(art =>
    art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    art.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    art.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-mca-blue via-mca-royal to-slate-900 text-white py-16 px-4">
        <div className="container mx-auto text-center max-w-4xl space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold uppercase tracking-wider">
            Information & Actualités
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Actualités du Parti MCA / Haut-Katanga
          </h1>
          <p className="text-slate-200 text-base md:text-lg max-w-2xl mx-auto">
            Restez informés des actions sur le terrain, rassemblements, initiatives locales et déclarations officielles.
          </p>

          {/* Search bar */}
          <div className="pt-4 max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Rechercher une actualité, une ville ou un sujet..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 bg-white text-slate-900 rounded-full border-none shadow-lg h-12 text-sm focus:ring-2 focus:ring-amber-400"
            />
          </div>
        </div>
      </section>

      {/* Main Articles Stream */}
      <section className="py-12 px-4 container mx-auto max-w-5xl flex-1 space-y-12">
        {filteredArticles.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8">
            <p className="text-slate-500 font-medium">Aucune actualité ne correspond à votre recherche "{searchQuery}".</p>
            <Button variant="outline" className="mt-4" onClick={() => setSearchQuery("")}>Réinitialiser la recherche</Button>
          </div>
        ) : (
          filteredArticles.map(article => (
            <article key={article.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden space-y-6">
              <div className="p-6 md:p-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 border-b border-slate-100 pb-3">
                  <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-bold border border-amber-200 flex items-center gap-1">
                    <Tag className="h-3 w-3" /> {article.category}
                  </span>
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5 text-mca-blue" /> {article.date}</span>
                    <span className="font-medium text-slate-700">{article.author}</span>
                  </div>
                </div>

                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-snug">
                  {article.title}
                </h2>

                <p className="text-slate-700 text-base leading-relaxed">
                  {article.content}
                </p>

                {/* Social Interaction Buttons */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-sm">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleLike(article.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
                        userLikes[article.id]
                          ? "bg-amber-500 text-slate-950 shadow-sm"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      <ThumbsUp className="h-4 w-4" />
                      <span>{article.likes} J'aime</span>
                    </button>

                    <span className="flex items-center gap-1.5 text-slate-500 text-xs">
                      <MessageSquare className="h-4 w-4 text-mca-blue" />
                      {article.comments.length} commentaires
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({ title: article.title, text: article.content, url: window.location.href });
                      } else {
                        alert("Lien de l'article copié dans le presse-papier !");
                      }
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium transition-colors"
                  >
                    <Share2 className="h-4 w-4 text-slate-500" /> Partager
                  </button>
                </div>
              </div>

              {/* Comments Section */}
              <div className="bg-slate-50 p-6 md:p-8 border-t border-slate-200 space-y-6">
                <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-mca-blue" /> Espace de Réaction & Commentaires
                </h3>

                {/* Comment Form */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
                  <div className="grid md:grid-cols-2 gap-3">
                    <Input
                      placeholder="Votre nom complet..."
                      value={authorInputs[article.id] || ""}
                      onChange={(e) => setAuthorInputs({ ...authorInputs, [article.id]: e.target.value })}
                      className="text-xs bg-slate-50"
                    />
                  </div>
                  <Textarea
                    placeholder="Exprimez votre soutien ou commentaire..."
                    value={commentInputs[article.id] || ""}
                    onChange={(e) => setCommentInputs({ ...commentInputs, [article.id]: e.target.value })}
                    rows={2}
                    className="text-xs bg-slate-50"
                  />
                  <div className="flex justify-end">
                    <Button
                      onClick={() => handleAddComment(article.id)}
                      className="bg-mca-blue hover:bg-mca-royal text-white font-bold text-xs rounded-full px-6 flex items-center gap-1"
                    >
                      <Send className="h-3.5 w-3.5" /> Publier
                    </Button>
                  </div>
                </div>

                {/* Comments List */}
                <div className="space-y-3">
                  {article.comments.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">Soyez le premier à commenter cette publication !</p>
                  ) : (
                    article.comments.map(c => (
                      <div key={c.id} className="bg-white p-4 rounded-xl border border-slate-200 text-xs space-y-1">
                        <div className="flex justify-between items-center text-slate-500 font-medium">
                          <span className="font-bold text-mca-blue">{c.author}</span>
                          <span className="text-[10px] text-slate-400">{c.date}</span>
                        </div>
                        <p className="text-slate-800">{c.text}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </article>
          ))
        )}
      </section>

      <Footer />
    </div>
  );
};

export default NewsPage;
