import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import scholarSilhouette from "@/assets/scholar-silhouette.jpg";
import scholarClouds from "@/assets/scholar-clouds.jpg";
// Add your custom image for page 3 here.
// Place the provided image file at: src/assets/page3-custom.jpg
import page3Custom from "@/assets/page3-custom.jpg";
import page4Custom from "@/assets/page4-custom.jpg";
import page5Custom from "@/assets/page5-custom.jpg";
import page6Custom from "@/assets/page6-custom.jpg";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const ScholarCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedScholar, setSelectedScholar] = useState<number | null>(null);

  // Gambar untuk setiap tokoh dengan efek filter berbeda
  const scholarImages = {
    alBukhari: scholarSilhouette,      // Default silhouette
    atTirmidzi: scholarClouds,          // Clouds background
    ahmadYasawi: page3Custom,         // custom image for page 3 (Ahmad Yasawi)
    ibnuSina: page4Custom,           // custom image for page 4 (Ibnu Sina)
    alBiruni: page5Custom,              // custom image for page 5 (Al-Biruni)
    alFarabi: page6Custom               // custom image for page 6 (Al-Farabi)
  };

  const scholars = [
    {
      name: "IMAM AL-BUKHARI",
      image: scholarImages.alBukhari,
      filterClass: "brightness-90 contrast-110",
      years: "(810-870 M / 194-256 H)",
      location: "Bukhara, Uzbekistan",
      quote: "Aku tidak memasukkan hadis dalam kitabku kecuali setelah mandi dan shalat dua rakaat terlebih dahulu.",
      fullName: "Abu Abdullah Muhammad bin Ismail Al-Bukhari Al-Ju'fi",
      bio: "Lahir di Bukhara pada 13 Syawal 194 H (21 Juli 810 M). Ayahnya Ismail wafat saat ia masih kecil, dibesarkan oleh ibunya. Mulai menghapal hadis sejak usia 10 tahun dan sudah menguasai 70,000 hadis di luar kepala saat usia 16 thn.",
      link: "Lihat Lainnya",
      fullBio: "Lahir di Bukhara pada 13 Syawal 194 H (21 Juli 810 M). Ayahnya Ismail wafat saat ia masih kecil, dibesarkan oleh ibunya yang sholihah. Mulai menghapal hadis sejak usia 10 tahun dan sudah menguasai 70,000 hadis di luar kepala saat usia 16 tahun.",
      contributions: [
        {
          title: "Kontribusi Besar",
          items: [
            "Shahih Al-Bukhari (Al-Jami' As-Sahih): Kitab hadis paling shahih setelah Al-Quran",
            "Menghasilkan 16 buku, tetapi 600.000 hadis difilter menjadi 7.275 hadis shahih tertinggi",
            "Berkeliling ke Mekah, Madinah, Mesir, Syam, Basrah, Kufah, Baghdad untuk rihlah (pencarian hadis)",
            "Bertemu dengan 1.000 guru hadis di berbagai negara",
            "Metode kritik hadis yang sangat ketat: meneliti sanad (perawi) dan matan (isi)"
          ]
        },
        {
          title: "Ketekunan Luar Biasa",
          items: [
            "Imam Bukhari pernah terbangun di malam hari sampai 15-20 kali untuk menulis hadis yang baru teringat. Ia tidan berpura berhenti terdapat tetapi verpannya shalat dua rakaat sebelum menulis",
            "Kematian: Wafat di Khartank, dekat Samarkand, pada malam Idul Fitri 256 H (1 September 870 M)",
            "Pesan dasanganaan dari Bukhara karena fitnah. Makamnya kini menjadi tempat ziarah penting."
          ]
        }
      ]
    },
    {
      name: "IMAM AT-TIRMIDZI",
      image: scholarImages.atTirmidzi,
      filterClass: "brightness-85 contrast-120 sepia-10",
      years: "(824-892 M / 209-279 H)",
      location: "Termez, Uzbekistan",
      quote: "Murid setia Imam Bukhari dan Imam Muslim",
      fullName: "Abu Isa Muhammad bin Isa bin Sawrah at-Tirmidzi as-Sulami ad-Darir al-Bughi",
      bio: "Lahir di Tirmidz (sekarang perbatasan Uzbekistan-Afghanistan). Berguru kepada Imam Bukhari yang juga berasal dari Asia Tengah, serta Imam Muslim, Imam Abu Dawud, dan ulama besar lainnya.",
      link: "Lihat Lainnya",
      fullBio: "Lahir di Tirmidz (sekarang perbatasan Uzbekistan-Afghanistan). Berguru kepada Imam Bukhari yang juga berasal dari Asia Tengah, serta Imam Muslim, Imam Abu Dawud, dan ulama besar lainnya. Total bertemu dengan lebih dari 200 guru.",
      contributions: [
        {
          title: "Kontribusi Besar",
          items: [
            "\"Jami' At-Tirmidzi\" (Sunan At-Tirmidzi): Salah satu dari Kutub al-Sittah (6 kitab hadis utama Sunni)",
            "Berisi 3,956 hadis dalam 46 bab (kitab)",
            "Keunikan: Memberikan kualifikasi setiap hadis (shahih, hasan, dhaif, gharib)",
            "Menjelaskan perbedaan pendapat ulama tentang hukum dari hadis tersebut",
            "Menyebutkan siapa saja yang meriwayatkan hadis tersebut",
            "Kitab \"Asy-Syama'il al-Muhammadiyah\": Buku tentang sifat fisik dan akhlak Nabi Muhammad SAW"
          ]
        },
        {
          title: "Metode Unik",
          items: [
            "Imam Tirmidzi tidak hanya mencatat hadis, tapi juga menjelaskan tingkat kualitas hadis, pendapat berbagai mazhab fiqih, dan aplikasi praktisnya. Ini membuat kitabnya sangat bermanfaat untuk pembelajaran fiqih.",
            "Kebutaan: Pada akhir hidupnya, ia kehilangan penglihatan karena terlalu banyak menangis saat membaca dan menghafal hadis. Namun ia tetap mengajar hingga akhir hayat.",
            "Kematian: Wafat di Tirmidz pada 13 Rajab 279 H (9 Oktober 892 M). Makamnya di Tirmidzi menjadi tempat ziarah."
          ]
        }
      ]
    },
    {
      name: "AHMAD YASAWI",
      image: scholarImages.ahmadYasawi,
      filterClass: "brightness-95 contrast-105 saturate-110",
      years: "(1093-1166 M / 486-562 H)",
      location: "Sayram, Kazakhstan",
      quote: "Pir Turkestan - Guru Besar Turkestan",
      fullName: "Khoja Ahmad bin Ibrahim Yasawi",
      bio: "Lahir di kota Sayram (sekarang Kazakhstan Selatan). Yatim piatu sejak kecil, diasuh oleh kakaknya. Berguru kepada Yusuf Hamadani, guru sufi besar.",
      link: "Lihat Lainnya",
      fullBio: "Lahir di kota Sayram (sekarang Kazakhstan Selatan). Yatim piatu sejak kecil, diasuh oleh kakaknya yang bernama Ibrahim. Berguru kepada Yusuf Hamadani, guru sufi besar. Setelah guru wafat, ia memilih hidup khalwat (menyendiri) di bawah tanah selama 63 tahun hingga wafat.",
      contributions: [
        {
          title: "Kontribusi Besar",
          items: [
            "Pendiri Tarekat Yasawiyah: Tarekat sufi yang menyebar luas di Asia Tengah dan Turki",
            "Metode dakwah unik: Menggunakan puisi dan nyanyian dalam bahasa Turki Chagatai agar mudah dipahami rakyat nomaden",
            "\"Diwani Hikmat\": Kumpulan 149 puisi spiritual yang sangat berpengaruh",
            "Mengajarkan Islam dengan cara damai, menghormati budaya lokal",
            "Memadukan syariat, tarikat, hakikat, dan ma'rifat dalam pengajaran"
          ]
        },
        {
          title: "Warisan",
          items: [
            "Makamnya di Turkestan, Kazakhstan dibangun pada 1389-1405 oleh Timur Lenk. Mausoleum ini menjadi situs warisan dunia UNESCO dan tempat ziarah penting bagi muslim Asia Tengah.",
            "Pengaruh: Murid-muridnya menyebarkan Islam hingga ke Anatolia (Turki). Metode dakwahnya yang toleran dan menghargai budaya lokal menjadi model penyebaran Islam yang efektif di kalangan nomaden."
          ]
        }
      ]
    },
    {
      name: "IBNU SINA (AVICENNA)",
      image: scholarImages.ibnuSina,
      filterClass: "brightness-88 contrast-115",
      years: "(980-1037 M / 370-428 H)",
      location: "Bukhara, Uzbekistan",
      quote: "Bapak Kedokteran Modern - The Prince of Physicians",
      fullName: "Abu Ali al-Husain ibn Abdullah ibn al-Hasan ibn Ali ibn Sina",
      bio: "Lahir di Afshana dekat Bukhara. Anak ajaib (prodigy), hafal Al-Quran usia 10 tahun, menguasai matematika dan astronomi usia 14 tahun, mulai praktik kedokteran usia 16 tahun.",
      link: "Lihat Lainnya",
      fullBio: "Lahir di Afshana dekat Bukhara. Anak ajaib (prodigy), hafal Al-Quran usia 10 tahun, menguasai matematika dan astronomi usia 14 tahun, mulai praktik kedokteran usia 16 tahun. Pada usia 18 tahun sudah menjadi dokter istana Sultan Samaniyah.",
      contributions: [
        {
          title: "Kontribusi Monumental",
          items: [
            "\"Al-Qanun fi al-Thibb\" (The Canon of Medicine): Ensiklopedia medis 5 jilid dengan 1 juta kata",
            "Menjadi buku teks standar di universitas Eropa selama 600 tahun (abad ke-12 hingga ke-17)",
            "Menjelaskan penyebaran penyakit melalui air dan udara (teori kontaminasi)",
            "Tuberkulosis menular - 500 tahun sebelum Robert Koch",
            "Karantina untuk mencegah penyebaran penyakit",
            "Uji klinis obat - metode ilmiah modern",
            "Farmakologi: Katalog 760 obat dan cara pembuatannya",
            "Anatomi: Deskripsi detail organ tubuh manusia",
            "Psikologi: Hubungan antara emosi dan kesehatan fisik"
          ]
        },
        {
          title: "Kontribusi Filsafat",
          items: [
            "\"The Book of Healing\" (Kitab asy-Syifa'): Ensiklopedia filosofis tentang logika, fisika, matematika, metafisika",
            "\"The Book of Salvation\" (Kitab an-Najat): Ringkasan filsafat untuk pembelajar",
            "\"Floating Man Argument\": Eksperimen pikiran tentang kesadaran diri dan jiwa",
            "Mempengaruhi Thomas Aquinas, Duns Scotus, dan filsuf Skolastik Eropa"
          ]
        },
        {
          title: "Kehidupan Pribadi",
          items: [
            "Sering menulis sambil bepergian atau bahkan di penjara.",
            "Kehidupan Pribadi: Sangat cerdas tapi juga workaholic. Sering menulis dan bekerja. Ini mungkin mempercepat kematiannya di usia 57 tahun.",
            "Warisan: Lunar crater \"Avicenna\" dinamai untuknya. Namanya dipakai untuk rumah sakit, universitas, dan award kedokteran di berbagai negara. UNESCO menyatakan tahun 1952 sebagai \"Avicenna Year\"."
          ]
        }
      ]
    },
    {
      name: "AL-BIRUNI",
      image: scholarImages.alBiruni,
      filterClass: "brightness-92 contrast-125 hue-rotate-15",
      years: "(973-1048 M / 362-440 H)",
      location: "Khawarizm, Uzbekistan",
      quote: "Ilmuwan Polimatis - Master of All Sciences",
      fullName: "Abu Rayhan Muhammad bin Ahmad Al-Biruni",
      bio: "Lahir di pinggiran Kath, Khwarizm (sekarang Uzbekistan/Turkmenistan). 'Biruni' berarti 'dari luar' karena lahir di luar kota. Belajar matematika, astronomi, dan fisika sejak muda.",
      link: "Lihat Lainnya",
      fullBio: "Lahir di pinggiran Kath, Khwarizm (sekarang Uzbekistan/Turkmenistan). \"Biruni\" berarti \"dari luar\" karena lahir di luar kota. Belajar matematika, astronomi, dan fisika sejak muda. Menghabiskan 13 tahun di India mempelajari bahasa Sanskerta dan budaya India.",
      contributions: [
        {
          title: "Kontribusi Luar Biasa",
          items: [
            "Menghitung keliling bumi: Hasilnya 40,253.8 km (akurasi 99.8%! Sebenarnya 40,075 km)",
            "\"Kitab al-Hind\": Studi antropologi dan etnografi India pertama di dunia",
            "\"Al-Qanun al-Mas'udi\": Ensiklopedia astronomi paling akurat pada zamannya",
            "\"Kitab al-Jamahir\": Buku tentang mineralogi dan geologi",
            "Teori gravitasi: Menjelaskan gravitasi 600 tahun sebelum Newton",
            "Rotasi bumi: Menjelaskan bahwa bumi berputar pada porosnya",
            "Trigonometri: Pengembangan fungsi trigonometri dan tabel sinus",
            "Menulis 146 karya (95 tentang astronomi, 23 tentang astrologi, 15 tentang matematika)"
          ]
        },
        {
          title: "Metode Ilmiah",
          items: [
            "Al-Biruni menggunakan metode ilmiah modern: observasi, eksperimen, dan verifikasi. Menolak klaim tanpa bukti. Kritik terhadap astrologi karena tidak ilmiah.",
            "Objektif dalam penelitian, tidak bias terhadap agama atau budaya lain.",
            "Sangat rendah hati, mengakui keterbatasan pengetahuannya. Objektivitas dalam penelitian, tidak bias terhadap agama atau budaya lain."
          ]
        }
      ]
    },
    {
      name: "AL-FARABI",
      image: scholarImages.alFarabi,
      filterClass: "brightness-87 contrast-120 sepia-5",
      years: "(872-950 M / 259-339 H)",
      location: "Farab, Kazakhstan",
      quote: "Al-Muallim al-Thani (Guru Kedua setelah Aristoteles)",
      fullName: "Abu Nasr Muhammad ibn Muhammad al-Farabi at-Turki",
      bio: "Lahir di Farab (sekarang di perbatasan Kazakhstan-Uzbekistan). Berasal dari keluarga militer Turki. Belajar di Bukhara dan Samarkand, lalu pindah ke Baghdad untuk mendalami filsafat.",
      link: "Lihat Lainnya",
      fullBio: "Lahir di Farab (sekarang di perbatasan Kazakhstan-Uzbekistan). Berasal dari keluarga militer Turki. Belajar di Bukhara dan Samarkand, lalu pindah ke Baghdad untuk mendalami filsafat Yunani dan Islam. Dikabarkan menguasai lebih dari 70 bahasa.",
      contributions: [
        {
          title: "Kontribusi Besar",
          items: [
            "Filsafat: Memadukan filsafat Yunani (Plato, Aristoteles) dengan pemikiran Islam",
            "\"Al-Madinah al-Fadilah\" (Negara Utama/Ideal): Konsep negara ideal berdasarkan etika dan keadilan",
            "\"Ihsa al-Ulum\" (Enumerasi Ilmu): Klasifikasi sistematis semua ilmu pengetahuan",
            "Teori Musik: \"Kitab al-Musiqa al-Kabir\" - teori musik paling komprehensif di zamannya",
            "Logika: Komentar atas karya Aristoteles yang mempengaruhi filosof Muslim dan Kristen",
            "Metafisika: Konsep emanasi (faydh) dari Tuhan ke ciptaan"
          ]
        },
        {
          title: "Pengaruh Global",
          items: [
            "Karyanya diterjemahkan ke Latin dan mempengaruhi pemikir Eropa seperti Thomas Aquinas, Duns Scotus, dan Albertus Magnus. Dianggap sebagai pendahulu Ibnu Sina dalam filsafat Islam.",
            "Kepribadian: Hidup sederhana, asketis, lebih suka menyendiri untuk berpikir. Menolak jabatan dan kemewahan. Menghasilkan malam-malamnya membaca dengan cahaya lilin.",
            "Kematian: Wafat di Damaskus, Suriah, pada tahun 950 M. Dimakamkan di luar tembok kota."
          ]
        }
      ]
    },
  ];

  const nextScholar = () => {
    setCurrentIndex((prev) => (prev + 1) % scholars.length);
  };

  const prevScholar = () => {
    setCurrentIndex((prev) => (prev - 1 + scholars.length) % scholars.length);
  };

  const current = scholars[currentIndex];

  return (
    <section id="tokoh" className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-8 md:mb-16 animate-slide-up">
          Tokoh & Ulama Berpengaruh
        </h2>

        <div className="max-w-5xl mx-auto px-2 md:px-0">
          <div className="bg-card rounded-2xl shadow-2xl overflow-hidden border border-border animate-scale-in min-h-[560px] md:h-[650px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 h-full">
              {/* Image */}
              <div className="relative h-[180px] md:h-full overflow-hidden">
                <img
                  src={current.image}
                  alt={current.name}
                  className={`w-full h-full object-cover ${current.filterClass}`}
                />
              </div>

              {/* Content - fixed height with internal scroll */}
              <div className="flex flex-col h-full min-h-[360px] md:min-h-[400px]">
                {/* Scrollable content area */}
                <div className="flex-1 overflow-y-auto p-5 md:p-8">
                  <h3 className="text-xl md:text-3xl font-bold mb-1">{current.name}</h3>
                  <p className="text-xs md:text-base text-muted-foreground mb-0.5">{current.years}</p>
                  <p className="text-xs md:text-sm text-muted-foreground mb-3">{current.location}</p>

                  <blockquote className="border-l-4 border-primary pl-4 mb-3 md:mb-6 italic text-xs md:text-lg">
                    "{current.quote}"
                  </blockquote>

                  <p className="font-semibold mb-1 text-xs md:text-base">Nama lengkap: {current.fullName}</p>

                  <div className="mb-2 md:mb-4">
                    <p className="font-semibold mb-1 md:mb-2 text-xs md:text-base">Biografi Singkat</p>
                    <p className="text-xs md:text-sm text-muted-foreground">{current.bio}</p>
                  </div>

                  <button
                    onClick={() => setSelectedScholar(currentIndex)}
                    className="text-primary hover:text-primary/80 font-medium underline transition-colors"
                  >
                    {current.link}
                  </button>
                </div>

                {/* Fixed Navigation at bottom */}
                <div className="flex items-center justify-between gap-2 p-4 md:p-6 border-t border-border bg-card flex-wrap">
                  <Button
                    variant="ghost"
                    onClick={prevScholar}
                    className="flex items-center gap-1 text-xs md:text-sm px-2 md:px-4"
                  >
                    <ChevronLeft className="h-3 w-3 md:h-4 md:w-4" />
                    <span className="hidden sm:inline">Prev</span>
                  </Button>

                  <span className="text-xs md:text-sm text-muted-foreground order-last sm:order-none">
                    {currentIndex + 1} / {scholars.length}
                  </span>

                  <Button
                    variant="ghost"
                    onClick={nextScholar}
                    className="flex items-center gap-1 text-xs md:text-sm px-2 md:px-4"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight className="h-3 w-3 md:h-4 md:w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dialog Popup */}
        <Dialog open={selectedScholar !== null} onOpenChange={() => setSelectedScholar(null)}>
          <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto p-4 md:p-6">
            {selectedScholar !== null && (
              <>
                <DialogHeader className="pb-3 border-b border-border">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-24 h-24 md:w-32 md:h-32 bg-muted rounded-lg overflow-hidden border-2 border-primary">
                      <img
                        src={scholars[selectedScholar].image}
                        alt={scholars[selectedScholar].name}
                        className={`w-full h-full object-cover ${scholars[selectedScholar].filterClass}`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <DialogTitle className="text-lg md:text-2xl font-bold font-cinzel mb-1">
                        {scholars[selectedScholar].name}
                      </DialogTitle>
                      <p className="text-xs md:text-sm text-muted-foreground">{scholars[selectedScholar].years}</p>
                      <p className="text-xs md:text-sm text-muted-foreground">{scholars[selectedScholar].location}</p>
                    </div>
                  </div>
                </DialogHeader>
                
                <div className="space-y-2 md:space-y-4 mt-2 md:mt-4 text-sm md:text-base">
                  <div>
                    <p className="font-semibold text-xs md:text-sm mb-1">Nama lengkap:</p>
                    <p className="font-normal text-xs md:text-sm text-muted-foreground">{scholars[selectedScholar].fullName}</p>
                  </div>

                  <div>
                    <p className="font-bold mb-1 md:mb-2 font-cinzel text-sm md:text-base">Biografi Singkat</p>
                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{scholars[selectedScholar].fullBio}</p>
                  </div>

                  {scholars[selectedScholar].contributions && Array.isArray(scholars[selectedScholar].contributions) && (
                    <div className="space-y-2 md:space-y-4">
                      {scholars[selectedScholar].contributions.map((section: any, idx: number) => (
                        <div key={idx}>
                          <p className="font-bold mb-1 md:mb-2 font-cinzel text-xs md:text-base">{section.title}</p>
                          <ul className="space-y-1 md:space-y-2">
                            {section.items.map((item: string, itemIdx: number) => (
                              <li key={itemIdx} className="flex items-start gap-1 md:gap-2 text-xs md:text-sm">
                                <span className="text-primary mt-0.5 md:mt-1 flex-shrink-0">•</span>
                                <span className="text-muted-foreground">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default ScholarCarousel;
