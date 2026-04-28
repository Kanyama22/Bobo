import { Quote } from "lucide-react";

export const Producers = () => {
  return (
    <section id="producteurs" className="relative overflow-hidden gradient-night py-24 lg:py-32">
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-accent/30 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-leaf/20 blur-3xl" />

      <div className="container relative grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-accent">Nos producteurs</p>
          <h2 className="mt-3 text-balance text-4xl sm:text-5xl lg:text-6xl">
            On connaît chaque verger <em className="text-accent not-italic">par son prénom.</em>
          </h2>
          <p className="mt-6 max-w-lg text-muted-foreground">
            Bobo-Market travaille en direct avec 38 producteurs en France et autour de la Méditerranée. Pas d'intermédiaire, juste des relations longues et des prix justes — pour eux comme pour vous.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
            {[
              { num: "38", label: "producteurs partenaires" },
              { num: "24h", label: "du champ à votre porte" },
              { num: "0", label: "intermédiaire, ni plastique" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-4xl text-accent sm:text-5xl">{stat.num}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl bg-card/60 p-8 backdrop-blur-sm md:p-10 border border-border shadow-card">
            <Quote className="h-8 w-8 text-accent" />
            <p className="mt-6 font-display text-2xl leading-snug sm:text-3xl">
              « Avec Bobo, mes fraises arrivent chez le client le jour même de la cueillette. C'est la première fois que je travaille comme ça. »
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-full gradient-leaf font-display text-xl text-leaf-foreground">
                M
              </div>
              <div>
                <p className="font-medium">Marie Le Goff</p>
                <p className="text-sm text-muted-foreground">
                  Maraîchère, Plougastel-Daoulas
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};