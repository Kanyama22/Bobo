import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Newsletter = () => {
  return (
    <section id="contact" className="bg-background py-24 lg:py-32">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2.5rem] gradient-citrus p-10 text-center shadow-glow sm:p-16">
          <div className="pointer-events-none absolute -left-10 -top-10 h-60 w-60 rounded-full bg-accent-foreground/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-12 -right-10 h-72 w-72 rounded-full bg-leaf/20 blur-3xl" />

          <div className="relative mx-auto max-w-2xl text-accent-foreground">
            <p className="text-xs uppercase tracking-[0.3em] opacity-80">La feuille du marché</p>
            <h2 className="mt-4 text-balance text-4xl sm:text-5xl lg:text-6xl">
              Nous recevons les arrivages chaque mardi et vendredi
            </h2>
            <p className="mt-5 text-base opacity-90 sm:text-lg">
              Les fruits de saison, les portraits de producteurs et nos recettes maison.
              Aucun spam, juste du frais.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <Input
                type="email"
                placeholder="votre@email.fr"
                className="h-12 rounded-full border-0 bg-background text-foreground placeholder:text-muted-foreground"
                aria-label="Adresse e-mail"
              />
              <Button type="submit" size="lg" className="bg-background text-foreground hover:bg-background/90">
                S'inscrire
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};