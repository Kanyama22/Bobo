## Modifications de la page d'accueil

### 1. Hero — Suppression du badge supérieur
Dans `src/components/Hero.tsx`, retirer la pastille "Cueilli ce matin · Livré ce soir" (le `<div>` avec l'icône `Leaf` au-dessus du titre `h1`).

### 2. Hero — Carrousel de fruits en arrière-plan
Toujours dans `src/components/Hero.tsx`, transformer la zone visuelle :
- Remplacer l'image fixe (`hero-fruits.jpg`) par un **carrousel automatique défilant** des 7 fruits disponibles (`/products/avocado.jpg`, `banana.jpg`, `grape.jpg`, `mango.jpg`, `orange.jpg`, `pineapple.jpg`, `strawberry.jpg`).
- Le carrousel défile en continu (autoplay, transitions douces toutes les ~3s, fondu enchaîné).
- Conserver le badge flottant "12 fruits de saison aujourd'hui" et l'étiquette de prix.
- Option : ajouter une légère teinte sombre par-dessus pour garder la lisibilité du texte sur le côté gauche.

### 3. Footer — Suppression de la phrase finale
Dans `src/components/Footer.tsx`, supprimer la ligne :
> *"Fait avec 🍊 quelque part entre Lyon et la Provence."*
Conserver uniquement la mention de copyright.

### 4. Nouvelle section "Fruits en vedette" (grille statique, sans carrousel)
Créer un nouveau composant `src/components/Featured.tsx` :
- Section affichée sur la page d'accueil, **entre le Hero et le Catalogue**.
- Récupère 3 ou 4 produits depuis Supabase (par ex. ceux qui ont un `tag` ou les premiers triés par `sort_order`).
- Affichage en **grille statique** (3 colonnes desktop, 2 tablette, 1 mobile) — explicitement **pas de carrousel**.
- Chaque carte met le fruit en valeur (image plus grande, nom, origine, prix en CDF, bouton "Ajouter au panier").
- Titre de section : "Fruits en vedette" avec un sous-titre court.

L'inscrire dans `src/pages/Index.tsx` juste après `<Hero />` et avant `<Catalogue />`.

### Détails techniques
- Pour le carrousel du Hero : utiliser le composant `embla-carousel-react` déjà installé (via `src/components/ui/carousel.tsx`) avec le plugin autoplay, OU une solution CSS simple basée sur `opacity` + `setInterval` pour un fondu enchaîné plus discret. Préférence pour la version Embla + autoplay (`embla-carousel-autoplay`) pour la fluidité.
- La section Featured réutilise les mêmes types (`Product`) et la même logique d'ajout au panier (`useCart`) que `Catalogue.tsx`.
- Garder la cohérence visuelle : coins arrondis 2.5rem, ombres `shadow-soft`, palette bio/terreuse existante.
