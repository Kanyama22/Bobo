// Script de correction des URLs d'images produits Supabase
// À exécuter une seule fois dans un fichier utilitaire ou dans la console Node.js côté serveur

import { supabase } from "./src/integrations/supabase/client";

async function fixProductImageUrls() {
  // Récupérer tous les produits
  const { data: products, error } = await supabase.from("products").select("id, image_url");
  if (error) {
    console.error("Erreur de récupération :", error);
    return;
  }
  for (const product of products) {
    if (
      product.image_url &&
      product.image_url.includes("/storage/v1/object/products/") &&
      !product.image_url.includes("/storage/v1/object/public/products/")
    ) {
      // Correction de l'URL
      const fixedUrl = product.image_url.replace(
        "/storage/v1/object/products/",
        "/storage/v1/object/public/products/"
      );
      const { error: updateError } = await supabase
        .from("products")
        .update({ image_url: fixedUrl })
        .eq("id", product.id);
      if (updateError) {
        console.error(`Erreur update produit ${product.id} :`, updateError);
      } else {
        console.log(`Produit ${product.id} corrigé.`);
      }
    }
  }
  console.log("Correction terminée.");
}

fixProductImageUrls();
