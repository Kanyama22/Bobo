import { Bike, PackageCheck, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";

const slots = [
  { day: "Aujourd'hui", time: "14h — 17h", status: "Disponible" },
  { day: "Aujourd'hui", time: "17h — 20h", status: "Bientôt complet" },
  { day: "Demain", time: "09h — 12h", status: "Disponible" },
  { day: "Demain", time: "14h — 17h", status: "Disponible" },
  { day: "Demain", time: "17h — 20h", status: "Disponible" },
  { day: "Samedi", time: "09h — 12h", status: "Star du week-end" },
];

const zones = [
  "Gombe",
  "Lingwala",
  "Kintambo",
  "Bandalungwa",
  "Kasa-Vubu",
  "Limete",
  "Lemba",
  "Ngaliema",
  "Masina",
  "Ndjili",
  "Kalamu",
  "Matete",
];

export const Delivery = () => {
  return (
    <section id="livraison" className="relative bg-paper py-24 lg:py-32">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left — pitch */}
          <div className="lg:col-span-5">
            <p className="text-sm uppercase tracking-[0.25em] text-leaf">Livraison</p>
            <h2 className="mt-3 text-balance text-4xl sm:text-5xl lg:text-6xl">
              Partout à Kinshasa,
              <br />
              <em className="text-accent not-italic">créneau de 3h.</em>
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground">
              Nos coursiers connaissent toutes les communes — de la Gombe
              à Kimbanseke. Vous choisissez votre créneau au moment de la
              commande, payez en cash ou par mobile money, et recevez vos
              fruits dans une cagette consignée.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {[
                { icon: Bike, label: "Livraison moto rapide" },
                { icon: Timer, label: "Créneaux de 2 heures" },
                { icon: PackageCheck, label: "Cagettes consignées" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-soft"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-accent/15 text-accent">
                    <item.icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                Zones desservies
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {zones.map((z) => (
                  <span
                    key={z}
                    className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground"
                  >
                    {z}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right — slots panel */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
              <div className="flex items-center justify-between border-b border-border px-6 py-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Cette semaine
                  </p>
                  <p className="mt-1 font-display text-2xl">Choisissez votre créneau</p>
                </div>
                <span className="hidden items-center gap-2 rounded-full bg-leaf/15 px-3 py-1 text-xs text-leaf sm:inline-flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
                  6 créneaux ouverts
                </span>
              </div>

              <ul className="divide-y divide-border">
                {slots.map((s, i) => (
                  <li
                    key={`${s.day}-${s.time}`}
                    className="flex items-center justify-between gap-4 px-6 py-4 transition-smooth hover:bg-secondary"
                  >
                    <div className="flex items-center gap-4">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-secondary font-display text-lg">
                        {s.day.slice(0, 1)}
                      </span>
                      <div>
                        <p className="font-medium">{s.day}</p>
                        <p className="text-sm text-muted-foreground">{s.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`hidden text-xs sm:inline ${
                          s.status === "Bientôt complet"
                            ? "text-accent"
                            : "text-muted-foreground"
                        }`}
                      >
                        {s.status}
                      </span>
                      <Button
                        variant={i === 0 ? "hero" : "cream"}
                        size="sm"
                        className="rounded-full"
                      >
                        Réserver
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between gap-3 border-t border-border bg-secondary/40 px-6 py-4 text-sm text-muted-foreground">
                <span>Pas de créneau qui vous va ?</span>
                <a href="#contact" className="font-medium text-accent hover:underline">
                  Nous écrire →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};