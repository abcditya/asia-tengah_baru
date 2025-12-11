import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Beranda", href: "#beranda" },
    { name: "Sejarah", href: "#sejarah" },
    { name: "Negara", href: "#negara" },
    { name: "Tokoh", href: "#tokoh" },
    { name: "Budaya", href: "#budaya" },
  ];

  return (
    <>
      {/* Header with title - always visible */}
      <div className="bg-gradient-to-b from-muted to-background border-b border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl tracking-wide">
            <span className="text-foreground font-normal">RIHLAH</span>
            <span className="text-foreground font-bold">ISLAM</span>
          </h1>
          <p className="text-xs tracking-wider text-muted-foreground mt-2 uppercase">
            Menelusuri jejak penyebaran islam di Asia Tengah
          </p>
        </div>
      </div>

      {/* Sticky Navigation */}
      <nav className="bg-muted/50 backdrop-blur-md border-b border-border sticky top-0 z-50">
        <div className="w-full px-4">
          <div className="flex items-center justify-between h-16">
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-1 mx-auto">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-all [&.active]:font-bold"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
                    e.currentTarget.classList.add('active');
                    const target = document.querySelector(link.href);
                    if (target) {
                      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden ml-auto"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X /> : <Menu />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="md:hidden pb-4 animate-fade-in">
              <div className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-all [&.active]:font-bold"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
                      e.currentTarget.classList.add('active');
                      setIsOpen(false);
                      const target = document.querySelector(link.href);
                      if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navigation;
