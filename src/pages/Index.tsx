import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Featured } from "@/components/Featured";
import { Catalogue } from "@/components/Catalogue";
import { Process } from "@/components/Process";
import { Delivery } from "@/components/Delivery";
import { Producers } from "@/components/Producers";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Featured />
        <Catalogue />
        <Process />
        <Delivery />
        <Producers />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
