# Project Memory

## Core
Bobo-Market — site de livraison de fruits frais à Kinshasa (RDC). Mode SOMBRE par défaut (fond cocoa nuit, texte crème).
Palette : cocoa nuit, crème chaude, accent orange agrumes, vert lime (--leaf).
Typographie : DM Serif Display (titres) + Fira Sans (body). Jamais sans-serif générique pour les titres.
Site en français. Devise : franc congolais (CDF), formaté avec formatCdf() depuis lib/format.ts.
Livraison limitée à Kinshasa : utiliser KINSHASA_COMMUNES depuis lib/format.ts (24 communes).
Backend : Lovable Cloud activé. Tables : profiles, user_roles, products, orders, order_items.
Auth : compte obligatoire (email/password). Auto-confirm email activé. Trigger handle_new_user crée profile + rôle 'client' à l'inscription.
Rôles via has_role(uuid, app_role) — JAMAIS stocker le rôle sur profiles.
Paiement : cash + mobile money manuel (M-Pesa, Orange Money, Airtel Money). Pas de gateway automatisé.
