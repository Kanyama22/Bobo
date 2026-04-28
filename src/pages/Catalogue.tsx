import { Navbar } from "@/components/Navbar";
import { Catalogue } from "../components/Catalogue";
import { useNavigate } from "react-router-dom";

export default function CataloguePage() {
  const navigate = useNavigate();
  return (
    <>
      <Navbar />
      <div className="container pt-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 rounded-full border border-border bg-card px-6 py-2 text-sm text-muted-foreground hover:border-foreground hover:text-foreground transition-smooth"
        >
          ← Retour
        </button>
      </div>
      <Catalogue />
    </>
  );
}
