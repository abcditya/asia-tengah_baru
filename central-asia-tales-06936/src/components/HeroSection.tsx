import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-mosque-bw.jpg";

const HeroSection = () => {
  return (
    <section
      id="beranda"
      className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-4 text-center z-10 animate-fade-in">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-slide-up">
          PENYEBARAN <span className="font-bold">ISLAM</span> DI ASIA TENGAH
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: "0.2s" }}>
          Dari Jalur Sutra hingga Pusat Peradaban
        </p>
        <Button
          size="lg"
          className="animate-scale-in bg-white hover:bg-white/90 text-foreground font-semibold px-8"
          style={{ animationDelay: "0.4s" }}
          onClick={() => document.getElementById("sejarah")?.scrollIntoView({ behavior: "smooth" })}
        >
          Jelajahi
          <ArrowDown className="ml-2 h-5 w-5" />
        </Button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-white" />
      </div>
    </section>
  );
};

export default HeroSection;
