import { Navbar } from "@/components/Navbar";

export default function ProcessPage() {
  return (
    <>
      <Navbar />
      <section className="min-h-screen bg-background py-16 flex flex-col items-center">
        <h1 className="font-display text-5xl mb-10 text-center text-accent">Comment ça marche ?</h1>
        <ol className="w-full max-w-3xl mx-auto space-y-10 text-2xl text-center text-foreground font-light">
          <li className="bg-card rounded-2xl shadow-soft py-8 px-4 sm:px-10">
            <span className="font-bold text-leaf">1. Parcourez la boutique :</span><br />
            Découvrez tous les fruits et légumes disponibles dans la section Boutique.
          </li>
          <li className="bg-card rounded-2xl shadow-soft py-8 px-4 sm:px-10">
            <span className="font-bold text-leaf">2. Ajoutez au panier :</span><br />
            Sélectionnez les produits qui vous intéressent et ajoutez-les à votre panier.
          </li>
          <li className="bg-card rounded-2xl shadow-soft py-8 px-4 sm:px-10">
            <span className="font-bold text-leaf">3. Passez commande :</span><br />
            Cliquez sur le panier puis sur « Finaliser ma commande ». Remplissez vos coordonnées et choisissez votre créneau de livraison.
          </li>
          <li className="bg-card rounded-2xl shadow-soft py-8 px-4 sm:px-10">
            <span className="font-bold text-leaf">4. Paiement :</span><br />
            Payez à la livraison (cash ou mobile money) ou selon les instructions affichées.
          </li>
          <li className="bg-card rounded-2xl shadow-soft py-8 px-4 sm:px-10">
            <span className="font-bold text-leaf">5. Livraison :</span><br />
            Recevez vos produits frais à l’adresse indiquée, à Kinshasa, au créneau choisi.
          </li>
        </ol>
      </section>
    </>
  );
}
