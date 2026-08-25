import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users, Clock, CheckCircle2, ArrowRight } from "lucide-react";

interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  description: string;
  rsvps: number;
}

const eventsList: EventItem[] = [
  {
    id: "evt-1",
    title: "Grand Meeting Fédéral du MCA Haut-Katanga",
    date: "28 Mai 2025",
    time: "10:00 - 16:00",
    location: "Stade Municipal de la Ruashi, Lubumbashi",
    category: "Rassemblement Populaire",
    description: "Grand rassemblement patriotique et présentation des grandes orientations pour le développement local et la création d'emplois.",
    rsvps: 1240,
  },
  {
    id: "evt-2",
    title: "Atelier de Formation de la Ligue des Femmes du MCA",
    date: "02 Juin 2025",
    time: "14:00 - 17:30",
    location: "Salle la Batisse, Likasi",
    category: "Autonomisation des Femmes",
    description: "Session d'échange sur l'entrepreneuriat féminin, le micro-crédit et la participation politique des femmes dans les instances locales.",
    rsvps: 340,
  },
  {
    id: "evt-3",
    title: "Journée de Propreté et Assainissement Communautaire",
    date: "10 Juin 2025",
    time: "08:00 - 12:00",
    location: "Commune de Kampemba, Lubumbashi",
    category: "Action Eco-citoyenne",
    description: "Militants et citoyens engagés main dans la main pour nettoyer les avenues et promouvoir l'hygiène publique.",
    rsvps: 580,
  }
];

export const EventsPage = () => {
  const [events, setEvents] = useState<EventItem[]>(eventsList);
  const [joined, setJoined] = useState<{ [key: string]: boolean }>({});

  const toggleJoin = (id: string) => {
    setEvents(prev => prev.map(evt => {
      if (evt.id === id) {
        const isJoined = joined[id];
        return { ...evt, rsvps: isJoined ? evt.rsvps - 1 : evt.rsvps + 1 };
      }
      return evt;
    }));
    setJoined(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-mca-blue via-mca-royal to-slate-900 text-white py-16 px-4">
        <div className="container mx-auto text-center max-w-4xl space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold uppercase tracking-wider">
            Agenda Politico-Social
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Événements & Activités de Terrain
          </h1>
          <p className="text-slate-200 text-base md:text-lg max-w-2xl mx-auto">
            Participez aux meetings, conférences, ateliers et actions citoyennes organisés par le MCA dans tout le Haut-Katanga.
          </p>
        </div>
      </section>

      {/* Events Stream */}
      <section className="py-12 px-4 container mx-auto max-w-5xl flex-1 space-y-8">
        {events.map(evt => (
          <div key={evt.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 grid md:grid-cols-12 gap-6 items-center">

            <div className="md:col-span-3 text-center md:text-left bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col justify-center items-center md:items-start">
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wide">{evt.category}</span>
              <span className="text-2xl font-extrabold text-mca-blue mt-1">{evt.date}</span>
              <span className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                <Clock className="h-3.5 w-3.5 text-mca-blue" /> {evt.time}
              </span>
            </div>

            <div className="md:col-span-6 space-y-2">
              <h2 className="text-xl font-bold text-slate-900">{evt.title}</h2>
              <p className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                <MapPin className="h-3.5 w-3.5 text-amber-500 shrink-0" /> {evt.location}
              </p>
              <p className="text-slate-600 text-sm leading-relaxed">{evt.description}</p>
            </div>

            <div className="md:col-span-3 flex flex-col items-center md:items-end gap-3 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6">
              <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                <Users className="h-4 w-4 text-mca-blue" /> {evt.rsvps} participants
              </span>

              <Button
                onClick={() => toggleJoin(evt.id)}
                className={`w-full rounded-full font-bold text-xs py-5 ${
                  joined[evt.id]
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                    : "bg-amber-500 hover:bg-amber-600 text-slate-950"
                }`}
              >
                {joined[evt.id] ? (
                  <span className="flex items-center gap-1"><CheckCircle2 className="h-4 w-4" /> Présence Confirmée</span>
                ) : (
                  <span>Confirmer ma présence</span>
                )}
              </Button>
            </div>

          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
};

export default EventsPage;
