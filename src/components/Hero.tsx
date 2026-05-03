import { useRef } from "react";
import { ArrowRight, Bike as Moto, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";


const heroSlides = [
  { src: "/products/mango.jpg", alt: "Mangues mûres" },
  { src: "/products/orange.jpg", alt: "Oranges juteuses" },
  { src: "/products/strawberry.jpg", alt: "Fraises fraîches" },
  { src: "/products/pineapple.jpg", alt: "Ananas extra sweet" },
  { src: "/products/grape.jpg", alt: "Raisins muscat" },
  { src: "/products/banana.jpg", alt: "Bananes locales" },
  { src: "/products/avocado.jpg", alt: "Avocats du Kivu" },
];

export const Hero = () => {
  const autoplay = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: false }),
  );
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start" }, [autoplay.current]);

  return (
    <section className="relative overflow-hidden bg-paper">
      {/* Background fruits image personnalisée */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-40 hero-fruits-bg"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40"
        aria-hidden="true"
      />
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-leaf/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />

      <div className="container relative grid gap-8 py-10 md:grid-cols-12 md:gap-6 md:py-14 lg:py-20">
        {/* Copy */}
        <div className="md:col-span-6 lg:col-span-7 flex flex-col justify-center animate-fade-up">
          <h1 className="text-balance text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            Livraison de fruits et légumes  frais, importante et locaux et de saison,  cueillis chez nos producteurs,  déposés à votre porte
          </h1>

          <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
            Commandez avant 22h, recevez vos fruits dès le lendemain — cueillis
            à maturité chez nos producteurs, livrés en moto dans des
            cagettes consignées. Du verger à la table, sans compromis.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button variant="hero" size="xl" asChild>
              <a href="#catalogue">
                Composer mon panier
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="cream" size="xl" asChild>
              <a href="#livraison">Zones livrées</a>
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-leaf" />
              Créneau 2h, suivi en direct
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="md:col-span-6 lg:col-span-5 relative">
          <div className="relative aspect-square overflow-hidden rounded-[2.5rem] shadow-soft animate-fade-in">
            <div className="embla h-full w-full" ref={emblaRef}>
              <div className="flex h-full">
                {heroSlides.map((slide) => (
                  <div
                    key={slide.src}
                    className="relative h-full min-w-0 flex-[0_0_100%]"
                  >
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      loading="eager"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
            {/* Subtle overlay for legibility */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-background/30 via-transparent to-transparent" />
            {/* Floating badge */}
            <div className="absolute left-4 top-4 flex items-center gap-3 rounded-full bg-card/95 px-4 py-2 text-sm shadow-card backdrop-blur md:left-6 md:top-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-leaf" />
              </span>
              <span className="font-medium text-orange-500">12 fruits de saison aujourd'hui</span>
            </div>
          </div>

          {/* Floating price tag */}
          <div className="absolute -bottom-4 -left-4 hidden rotate-[-6deg] rounded-2xl bg-primary px-5 py-4 text-primary-foreground shadow-glow sm:block md:-left-8 animate-float">
            <p className="text-xs uppercase tracking-widest opacity-70">Panier découverte</p>
            <p className="font-display text-3xl">22,90 €</p>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="border-y border-border/60 bg-card/60 py-2 overflow-hidden">
        <div className="flex animate-marquee items-center gap-12 whitespace-nowrap text-sm uppercase tracking-[0.25em] text-muted-foreground">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-12">
              <span className="inline-block animate-marquee-item">🍓 Fraises de Plougastel</span>
              <span className="inline-block animate-marquee-item">🥭 Mangues mûries à point</span>
              <span className="inline-block animate-marquee-item">🍊 Oranges de Sicile</span>
              <span className="inline-block animate-marquee-item">🍍 Ananas extra sweet</span>
              <span className="inline-block animate-marquee-item">🍇 Raisin muscat</span>
              <span className="inline-block animate-marquee-item">🥝 Kiwi de l'Adour</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};