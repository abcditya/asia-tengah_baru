import timelineBg from "@/assets/timeline-bg.jpg";
import scholarImage from "@/assets/scholar-clouds.jpg";
const TimelineSection = () => {
  const timelineEvents = [{
    year: "651 M",
    title: "Ekspedisi Pertama",
    description: "Pertama kali Islam masuk ke Asia Tengah melalui ekspedisi militer jenderal Arab Persia."
  }, {
    year: "705-715 M",
    title: "Perkembangan Pesat",
    description: "Penaklukan Transoxiana oleh pasukan Arab membawa Islam ke Samarkand dan Bukhara."
  }, {
    year: "751",
    title: "Pertempuran Talas",
    description: "Pasukan Arab mengalahkan Dinasti Tang (China), membuka jalan Islam ke Asia Tengah."
  }, {
    year: "819-999",
    title: "Dinasti Samaniyah",
    description: "Periode keemasan Islam di Asia Tengah, pusat ilmu pengetahuan dan budaya berkembang pesat."
  }, {
    year: "1219-1221",
    title: "Invasi Mongol",
    description: "Genghis Khan menghancurkan Bukhara, Samarkand, dan kota-kota besar lainnya."
  }, {
    year: "1370-1507",
    title: "Era Kolonial Rusia",
    description: "Kekaisaran Rusia menghadapi Asia Barat, menguasai Asia Tengah dan mempengaruhi Islam."
  }, {
    year: "1867-1920",
    title: "Era Soviet",
    description: "Rezim Komunis membatasi praktik Islam, menutup masjid dan madrasah."
  }, {
    year: "1922-1991",
    title: "Kemerdekaan & Kebangkitan",
    description: "Negara-negara Asia Tengah meraih kemerdekaan, Islam kembali berkembang di masyarakat."
  }, {
    year: "1991-Sekarang",
    title: "Era Kontemporer",
    description: "Islam menjadi bagian penting identitas dan budaya di kawasan Asia Tengah modern."
  }];
  return <section id="sejarah" className="py-20 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 animate-slide-up">
          Sejarah Penyebaran Islam di Asia Tengah
        </h2>
        
        {/* Intro Content */}
        <div className="max-w-6xl mx-auto mb-16 grid md:grid-cols-2 gap-8 items-center animate-fade-in">
          <div className="relative h-[400px] rounded-xl overflow-hidden shadow-2xl animate-scale-in order-2 md:order-1">
            <img src={scholarImage} alt="Ulama di Asia Tengah" className="w-full h-full object-cover" />
          </div>
          <div className="space-y-4 order-1 md:order-2">
            <h3 className="text-2xl font-bold mb-4">Dari Jalur Sutra hingga Pusat Peradaban</h3>
            <p className="text-muted-foreground">
              Islam mulai masuk ke Asia Tengah pada tahun 651 M melalui ekspedisi Abdullah ibn Umayyah. Penaklukan kota-kota besar seperti Bukhara, Samarkand, dan Ferghana menjadikan wilayah ini pusat penyebaran Islam.
            </p>
            <p className="text-muted-foreground">
              Selain lewat penaklukan, Islam juga menyebar melalui pedagang Arab dan Persia di Jalur Sutra serta dakwah damai para sufi. Puncak kejayaan terjadi pada masa Dinasti Samaniyah (819–999 M) ketika Bukhara dikenal sebagai "Kubah Islam" dan lahir ulama besar seperti Imam Bukhari.
            </p>
            <p className="text-muted-foreground">Meski sempat hancur akibat invasi Mongol dan mengalami penindasan di era Soviet, Islam tetap bertahan dan akhirnya bangkit kembali setelah kemerdekaan negara-negara Asia Tengah pada tahun 1991. Kini, Islam menjadi bagian penting dari identitas dan kebudayaan masyarakat di kawasan tersebut.</p>
          </div>
        </div>

        {/* Horizontal Timeline */}
        <div className="relative p-12 rounded-2xl border-2 border-primary/20" style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.65)), url(${timelineBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}>
          {/* Horizontal connecting line with animation */}
          <div className="absolute top-1/2 left-12 right-12 h-1 bg-primary/20 -translate-y-1/2" />
          <div className="absolute top-1/2 left-12 h-1 bg-primary -translate-y-1/2 animate-timeline-line" style={{ right: '3rem' }} />

          {/* Timeline events - horizontal scroll */}
          <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide px-2 relative timeline-scroll-container">
            {timelineEvents.map((event, index) => <div key={index} className="flex-shrink-0 w-[280px] md:w-[320px] snap-center timeline-item opacity-0" style={{
            animationDelay: `${index * 0.15}s`
          }}>
                <div className="flex flex-col items-center">
                  {/* Timeline dot with stagger animation */}
                  <div className="w-8 h-8 rounded-full bg-primary ring-4 ring-primary/20 mb-4 z-10 shadow-lg timeline-dot" style={{
                    animationDelay: `${index * 0.15}s`
                  }} />
                  
                  {/* Content card */}
                  <div className="bg-card p-6 rounded-lg shadow-lg border border-border hover:shadow-xl transition-all duration-300 hover:scale-105 w-full">
                    <div className="text-primary font-bold text-lg mb-2 text-center font-cinzel">{event.year}</div>
                    <h3 className="text-lg font-bold mb-2 text-center font-cinzel">{event.title}</h3>
                    <p className="text-muted-foreground text-sm text-center">{event.description}</p>
                  </div>
                </div>
              </div>)}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes timeline-line {
          from {
            width: 0;
          }
          to {
            width: calc(100% - 6rem);
          }
        }
        
        @keyframes timeline-fade-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes dot-pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
        
        .animate-timeline-line {
          animation: timeline-line 2s ease-out forwards;
        }
        
        .timeline-item {
          animation: timeline-fade-up 0.6s ease-out forwards;
        }
        
        .timeline-dot {
          animation: timeline-fade-up 0.6s ease-out forwards, dot-pulse 2s ease-in-out infinite;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>;
};
export default TimelineSection;