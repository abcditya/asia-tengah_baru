import { Instagram, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-card to-muted border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Brand Section */}
          <div className="space-y-4 animate-fade-in">
            <h3 className="text-2xl font-bold tracking-wide">
              <span className="text-foreground">RIHLAH</span>
              <span className="text-foreground">ISLAM</span>
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Menelusuri jejak penyebaran Islam di Asia Tengah melalui sejarah, budaya, dan tokoh-tokoh besar.
            </p>
          </div>

          {/* Authors Section */}
          <div className="space-y-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h4 className="text-lg font-bold text-foreground">Penulis</h4>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">
                <strong className="text-foreground">Rani Krismantari</strong>
              </p>
              <p className="text-muted-foreground">
                <strong className="text-foreground">Rahmadana Ditya Ardiyanto</strong>
              </p>
              <div className="pt-2 space-y-1">
                <p className="text-muted-foreground font-semibold">Kelas XII SIJA B</p>
                <p className="text-muted-foreground">SMK Negeri 2 Depok Sleman</p>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="space-y-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h4 className="text-lg font-bold text-foreground">Kontak</h4>
            <div className="space-y-3">
              <a 
                href="#" 
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
              >
                <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>rihlahislam@gmail.com</span>
              </a>
              <a 
                href="#" 
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
              >
                <Instagram className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>@rihlahislam</span>
              </a>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>SMK Negeri 2 Depok Sleman, Yogyakarta</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-6 text-center bg-muted/50 -mx-4 px-4 -mb-12 pb-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <p className="text-xs text-foreground/60">
            Tugas Pendidikan Agama Islam dan Budi Pekerti
          </p>
          <p className="text-xs text-foreground/60 mt-1">
            © 2024 Rihlah Islam. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
