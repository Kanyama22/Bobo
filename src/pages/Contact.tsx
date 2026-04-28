
import { Navbar } from "@/components/Navbar";
import { Instagram, Mail, Phone } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ nom: "", email: "", sujet: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailto = `mailto:bobo.market@gmail.com?subject=${encodeURIComponent(form.sujet)}&body=Nom: ${encodeURIComponent(form.nom)}%0AEmail: ${encodeURIComponent(form.email)}%0A%0A${encodeURIComponent(form.message)}`;
    window.location.href = mailto;
    setSent(true);
  };

  return (
    <>
      <Navbar />
      {/* Bandeau titre */}
      <section className="relative w-full min-h-[260px] flex items-center justify-center bg-gradient-to-r from-leaf/90 to-accent/80 bg-cover bg-center contact-hero-bg">
        <div className="absolute inset-0 bg-black/30" />
        <h1 className="relative z-10 font-display text-5xl md:text-6xl text-white tracking-widest drop-shadow-lg uppercase text-center">Contactez-nous</h1>
      </section>

      {/* Bloc principal */}
      <section className="w-full bg-background py-16 flex flex-col items-center">
        <div className="w-full max-w-5xl mx-auto rounded-3xl bg-white/95 shadow-2xl p-0 md:p-10 flex flex-col md:flex-row gap-0 md:gap-12">
          {/* Infos de contact */}
          <div className="flex-1 flex flex-col gap-6 justify-center p-8 md:p-0 md:pl-6">
            <h2 className="font-display text-2xl mb-2 text-leaf">Restons en contact</h2>
            <p className="mb-2 text-base text-muted-foreground">Pour toute question, commande spéciale ou partenariat, contactez-nous par le moyen de votre choix ou via le formulaire.</p>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-accent" />
              <span>Contact : <a href="tel:+24382359530" className="text-leaf hover:underline" target="_blank" rel="noopener">+243 82359530</a></span>
            </div>
            <div className="flex items-center gap-3">
              <Instagram className="h-5 w-5 text-accent" />
              <span>Instagram : <a href="https://instagram.com/bobo.market" className="text-leaf hover:underline" target="_blank" rel="noopener">@bobo.market</a></span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-block h-5 w-5 text-accent align-middle">🎵</span>
              <span>TikTok : <a href="https://tiktok.com/@BOBO-MARKET" className="text-leaf hover:underline" target="_blank" rel="noopener">BOBO-MARKET</a></span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-accent" />
              <span>Email : <a href="mailto:bobomarket229@gmail.com" className="text-leaf hover:underline">bobomarket229@gmail.com</a></span>
            </div>
            <div className="mt-6">
              <span className="block text-muted-foreground text-sm mb-2">Horaires :</span>
              <div className="text-sm text-foreground">
                Tous les jours : 07h30 – 16h30<br />
                Fermé le dimanche
              </div>
            </div>
            <div className="mt-6">
              <span className="block text-muted-foreground text-sm mb-2">Suivez-nous :</span>
              <div className="flex gap-4 mt-1">
                <a href="#" className="hover:text-accent" title="Facebook"><i className="fa fa-facebook" /></a>
                <a href="#" className="hover:text-accent" title="Twitter"><i className="fa fa-twitter" /></a>
                <a href="https://instagram.com/bobo.market" className="hover:text-accent" title="Instagram"><i className="fa fa-instagram" /></a>
                <a href="#" className="hover:text-accent" title="TikTok"><i className="fa fa-tiktok" /></a>
              </div>
            </div>
          </div>
          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="flex-1 bg-white rounded-3xl shadow-card p-8 flex flex-col gap-6 justify-center border border-border">
            <h2 className="font-display text-xl mb-2 text-accent text-center">Votre message</h2>
            <div className="flex flex-col gap-2">
              <label className="text-left font-semibold">Nom</label>
              <input
                type="text"
                name="nom"
                placeholder="Votre nom"
                value={form.nom}
                onChange={handleChange}
                required
                className="rounded-xl border border-border bg-background px-4 py-3 text-lg focus:ring-2 focus:ring-leaf"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-left font-semibold">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Votre email"
                value={form.email}
                onChange={handleChange}
                required
                className="rounded-xl border border-border bg-background px-4 py-3 text-lg focus:ring-2 focus:ring-leaf"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-left font-semibold">Sujet</label>
              <input
                type="text"
                name="sujet"
                placeholder="Sujet"
                value={form.sujet}
                onChange={handleChange}
                required
                className="rounded-xl border border-border bg-background px-4 py-3 text-lg focus:ring-2 focus:ring-leaf"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-left font-semibold">Message</label>
              <textarea
                name="message"
                placeholder="Votre message..."
                value={form.message}
                onChange={handleChange}
                required
                rows={6}
                className="rounded-xl border border-border bg-background px-4 py-3 text-lg focus:ring-2 focus:ring-leaf"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-leaf text-white py-3 px-8 text-lg font-semibold hover:bg-leaf/90 transition-smooth mt-4 shadow-md"
            >
              Envoyer
            </button>
            {sent && (
              <p className="text-green-600 mt-2 text-center">Votre message a été transmis à l'entreprise via Gmail.</p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
