import processBasket from "@/assets/process-basket.jpg";
import processHarvest from "@/assets/process-harvest.jpg";
import processDelivery from "@/assets/process-delivery.jpg";

const steps = [
  {
    image: processBasket,
    title: "Composez votre panier",
    text: "Choisissez vos fruits préférés ou laissez-vous guider par notre panier découverte de saison.",
  },
  {
    image: processHarvest,
    title: "Cueillis le matin même",
    text: "Nos producteurs récoltent à maturité, juste après votre commande. Aucun stock, aucune perte.",
  },
  {
    image: processDelivery,
    title: "Livrés en 24h",
    text: "Livraison moto en ville, transporteur frais ailleurs. Toujours dans des emballages réutilisables.",
  },
];

export const Process = () => {
  return (
    <section id="process" className="relative gradient-warm py-24 lg:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-accent">Comment ça marche</p>
          <h2 className="mt-3 text-balance text-4xl sm:text-5xl lg:text-6xl">
            Du verger à votre cuisine, en trois gestes.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-3 sm:gap-6">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="relative flex flex-col gap-3 rounded-3xl border border-border bg-card p-3 shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-card sm:gap-5 sm:p-6"
            >
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  width={768}
                  height={768}
                  className="aspect-square w-full object-cover sm:aspect-[4/3]"
                />
              </div>
              <h3 className="text-base sm:text-2xl">{s.title}</h3>
              <p className="hidden text-muted-foreground sm:block">{s.text}</p>
              <div className="mt-auto flex items-center justify-center pt-2">
                <span className="grid h-10 w-10 place-items-center rounded-full gradient-citrus font-display text-lg text-accent-foreground shadow-card sm:h-12 sm:w-12 sm:text-xl">
                  {i + 1}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};