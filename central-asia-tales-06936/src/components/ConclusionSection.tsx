import conclusionBg from "@/assets/conclusion-scholars.jpg";

const ConclusionSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/80 z-0">
        <img
          src={conclusionBg}
          alt="Background"
          className="w-full h-full object-cover opacity-40"
        />
      </div>
      <div className="container mx-auto px-4 max-w-3xl text-center relative z-10 text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-slide-up">
          Kesimpulan
        </h2>
        <p className="text-base md:text-lg leading-relaxed mb-4 animate-fade-in italic">
          "Asia Tengah adalah jantung peradaban Islam, tempat bertemu antara timur dan barat, ilmu dan
          spiritualitas."
        </p>
        <p className="text-sm md:text-base leading-relaxed animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Penyebaran Islam di Asia Tengah adalah kisah yang luas biasa. Dimulai dari abad ke-7 melalui
          perdagangan dan penaklukan, Islam tidak hanya memenang agama tetapi juga membentuk budaya, seni,
          ilmu pengetahuan, dan haddan masyarakat. Meski paling mengalami dalam kehancuran ekstremis, baik dari
          invasi Mongol maupun represi Soviet dimasa O'zbekh Islam tetap bertahan dan kini kembali bangkit.
        </p>
        <p className="text-sm md:text-base leading-relaxed mt-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          Dari sejarah kita belajar bahwa dengan Iman sejati dan identitas dan kebudayaan masyarakat yang kuat
          berpadu dengan satu kearifan lokal, itulah kunci kembali menuju kesuksesan yang luar
          biasa.
        </p>
      </div>
    </section>
  );
};

export default ConclusionSection;
