import { Instagram, Mail, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section className="min-h-screen bg-background flex items-center justify-center">
      <div className="bg-card rounded-3xl shadow-card p-10 max-w-md w-full text-center">
        <h1 className="font-display text-3xl mb-6">Contactez-nous</h1>
        <div className="space-y-4">
          <div className="flex items-center gap-3 justify-center">
            <Phone className="h-5 w-5 text-leaf" />
            <span>WhatsApp : <a href="https://wa.me/243899999999" className="text-accent hover:underline" target="_blank" rel="noopener">+243 899 999 999</a></span>
          </div>
          <div className="flex items-center gap-3 justify-center">
            <Instagram className="h-5 w-5 text-accent" />
            <span>Instagram : <a href="https://instagram.com/bobo.market" className="text-accent hover:underline" target="_blank" rel="noopener">@bobo.market</a></span>
          </div>
          <div className="flex items-center gap-3 justify-center">
            <span className="inline-block h-5 w-5 text-accent align-middle">🎵</span>
            <span>TikTok : <a href="https://tiktok.com/@bobo.market" className="text-accent hover:underline" target="_blank" rel="noopener">@bobo.market</a></span>
          </div>
          <div className="flex items-center gap-3 justify-center">
            <Mail className="h-5 w-5 text-accent" />
            <span>Email : <a href="mailto:bobo.market@gmail.com" className="text-accent hover:underline">bobo.market@gmail.com</a></span>
          </div>
        </div>
      </div>
    </section>
  );
}
