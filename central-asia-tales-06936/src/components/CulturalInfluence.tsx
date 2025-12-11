import { useState } from "react";
import halalImage from "@/assets/halal-cuisine.jpg";
import languageImage from "@/assets/language-literature.jpg";
import lawImage from "@/assets/law-social.jpg";
import traditionImage from "@/assets/tradition-celebration.jpg";
import fashionImage from "@/assets/fashion-ethics.jpg";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const CulturalInfluence = () => {
  const [showAll, setShowAll] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const categories = [
    {
      title: "Busana & Etika",
      image: fashionImage,
      description: "Pakaian tradisional Asia Tengah memadukan ajaran Islam dengan estetika lokal.",
      fullContent: {
        sections: [
          {
            subtitle: "Busana Wanita",
            items: [
              "Hijab/Jilbab: Berbagai model dari yang sederhana hingga bermotif lokal",
              "Atlas/Adras: Kain sutra ikat khas Uzbekistan dengan warna cerah, dibuat menjadi gaun panjang",
              "Paranje: Jubah panjang hitam yang menutupi seluruh tubuh (zaman dulu)",
              "Doppi wanita: Topi kecil bersuclam benang emas",
              "Pakaian menutupi aurat sesuai syariat islam tetap indah dan berwarna"
            ]
          },
          {
            subtitle: "Busana Pria",
            items: [
              "Doppa/Tubeteika: Topi khas berbentuk persegi dengan sulaman (ada yang hitam-putih, ada yang berwarna)",
              "Chapan: Jubah panjang dengan motif ikat atau sulaman",
              "Kamzol: Jaket atau vest tradisional"
            ]
          },
          {
            subtitle: "Etika Pergaulan Islam",
            items: [
              "Pemisahan ruang laki-laki dan perempuan dalam acara besar (nikahan, sunatan)",
              "Salam: \"Assalamu'alaikum\" sebagai salam umum",
              "Menghormati orang tua: \"Ota-ona\" (ibu-bapak) sangat dihormati dan guru",
              "Sopan santun: Tidak menyela pembicaraan orang tua, duduk, yang baik",
              "Ta'zim pada ulama: Ulama sangat dihormati dalam masyarakat"
            ]
          }
        ]
      }
    },
    {
      title: "Tradisi & Perayaan",
      image: traditionImage,
      description: "Perayaan Islam di Asia Tengah berpadu dengan tradisi lokal menciptakan ritual yang unik.",
      fullContent: {
        sections: [
          {
            subtitle: "Ritual Ibadah",
            items: [
              "Sahur bersama: Makan sahur dengan hidangan khas (plov, manti, lagman)",
              "Tarawih: Shalat tarawih 20 rakaat di masjid-masjid besar",
              "Tadarus: Khatam Al-Quran bersama di masjid",
              "Iftar komunal: Berbuka bersama di masjid atau lapangan umum",
              "Sedekah: Pembagian makanan gratis untuk fakir miskin"
            ]
          },
          {
            subtitle: "Idul Fitri (Ramazan Hayit)",
            items: [
              "Shalat Id: Di lapangan terbuka atau masjid besar",
              "Ziarah kubur: Mengunjungi makam keluarga dan berdoa",
              "Hidangan khas: Sumalak (bubur gandum yang dimasak 24 jam), halim, samsa",
              "Kunjungan kerabat: Silaturahim ke rumah saudara dan tetangga",
              "Pemberian Eid (uang/hadiah untuk anak-anak)"
            ]
          },
          {
            subtitle: "Idul Adha (Qurbon Hayit)",
            items: [
              "Qurban: Penyembelian domba, kambing, sapi, atau unta",
              "Pembagian daging: 1/3 untuk keluarga, 1/3 untuk tetangga, 1/3 untuk fakir miskin",
              "Shalat Id: Qurban setelah shalat Idhul AS"
            ]
          },
          {
            subtitle: "Tradisi Siklus Hidup",
            items: [
              "Aqiqah: Penyembelian kambing saat kelahiran bayi",
              "Khitan: Sunat dengan perayaan besar (tõy) yang mengundang ratusan tamu",
              "Nikah: Pernikahan dengan akad nikah Islam + resepsi adat",
              "Khatam Al-Quran: Perayaan saat anak pertama kali menyelesaikan bacaan Al-Quran"
            ]
          }
        ]
      }
    },
    {
      title: "Hukum & Sistem Sosial",
      image: lawImage,
      description: "Islam membawa sistem hukum yang komprehensif dan sistem sosial yang adil.",
      fullContent: {
        sections: [
          {
            subtitle: "Penerapan Syariah",
            items: [
              "Pengadilan Syariah: Qadi (hakim) menyelesaikan sengketa berdasarkan hukum Islam",
              "Mazhab Hanafi: Mazhab dominan di Asia Tengah, dikenal fleksibel dan rasional",
              "Hisbah: Lembaga pengawas pasar dan moral publik"
            ]
          },
          {
            subtitle: "Sistem Ekonomi Islam",
            items: [
              "Larangan riba: Sistem perbankan berbasis bagi hasil",
              "Zakat dan sedekah: Redistribusi kekayaan untuk kesejahteraan",
              "Wakaf: Aset produktif untuk pendidikan, kesehatan, infrastruktur",
              "Etika dagang: Kejujuran, larangan penipuan, takaran yang adil"
            ]
          },
          {
            subtitle: "Nilai Sosial",
            items: [
              "Ukhuwah Islamiyah: Persaudaraan antar muslim",
              "Gotong royong: Hashar (kerja bakti komunal) berbasis ajaran Islam",
              "Penghormatan pada ulama dan orang tua",
              "Kesetaraan di hadapan hukum Islam (tanpa pandang status sosial)"
            ]
          }
        ]
      }
    },
    {
      title: "Bahasa & Sastra",
      image: languageImage,
      description: "Islam membawa tulisan Arab dan sastra yang kaya ke Asia Tengah.",
      fullContent: {
        sections: [
          {
            subtitle: "Pengaruh Bahasa Arab",
            items: [
              "Ribuan kosakata Arab masuk ke bahasa Uzbek, Kazakh, Tajik, Turkmen, Kyrgyz",
              "Tulisan Arab digunakan hingga era Soviet (1930an): lalu diganti alfabet Cyrillic",
              "Setelah kemerdekaan: Uzbekistan kembali ke alfabet Latin (1993)",
              "Bahasa Tajik sangat kuat: Mirip Persia/Farsi, Arab sangat populer"
            ]
          },
          {
            subtitle: "Sastra Islam",
            items: [
              "Puisi sufi: Diwani Hikmat Khoja Ahmad Yasawi dalam bahasa Turki Chagatai",
              "Kitab-kitab: Qissa-al-Anbiya (cerita para nabi) dalam tradisi oral",
              "Masnawi: Al-Quran: Kaligrafi indah pada Masjid dan Thuluth",
              "Hikayat: Cerita moral dan nasihat dari banyak sufi lokal",
              "Tafsir dan hadis: Karya ulama lokal dalam bahasa lokal"
            ]
          },
          {
            subtitle: "Kaligrafi Islam",
            items: [
              "Kaligrafi Arab menghiasi dinding masjid, madrasah, mausoleum",
              "Gaya khas: Asia Tengah: surah Kufic geometrik dan Naskhi mangali",
              "Kaligrafi pada keramik, tekstil, dan pelataran"
            ]
          }
        ]
      }
    },
    {
      title: "Pendidikan & Ilmu Pengetahuan",
      image: halalImage,
      description: "Asia Tengah menjadi mercusuar ilmu pengetahuan dunia pada abad ke-9 hingga ke-13.",
      fullContent: {
        sections: [
          {
            subtitle: "Sistem Pendidikan",
            items: [
              "Maktab: Sekolah dasar untuk belajar Al-Quran, bahasa Arab, dan dasar matematika",
              "Madrasah: Sekolah tinggi mengajarkan fiqih, hadis, tafsir, bahasa Arab, dan ilmu-ilmu umum",
              "Sistem biasiswa: Waqf (wakaf) membiayai pendidikan siswa miskin",
              "Asrama: Siswa tinggal di madrasah dekat Masjid (kuliyah dormitory)",
              "Ijazah (diploma): Sertifikat kelulusan dari guru"
            ]
          },
          {
            subtitle: "Madrasah Bersejarah",
            items: [
              "Madrasah Ulugh Beg (Samarkand, 1420): Mengajarkan astronomi, matematika, teologi. Ulugh Beg sendiri mengajar di sana.",
              "Madrasah Mir-i Arab (Bukhara, 1536): Masih aktif hingga kini",
              "Madrasah Kukeldash (Tashkent): Pusat pendidikan terbesar pada abad ke-16"
            ]
          },
          {
            subtitle: "Kontribusi Ilmiah",
            items: [
              "Matematika: Algoritma (al-jabr), algoritma (dari nama Al-Khwarizmi yang belajar di Bukhara)",
              "Astronomi: Observatorium Ulugh Beg (1428-1429) dengan katalog 1,018 bintang",
              "Kedokteran: Rumah sakit (bimaristan) pertama di Asia Tengah, apotek",
              "Geografi: Peta dunia yang akurat untuk masa itu"
            ]
          }
        ]
      }
    },
    {
      title: "Kuliner & Halal",
      image: halalImage,
      description: "Kuliner Asia Tengah sangat kaya, semua halal, dan dipengaruhi kuat oleh ajaran Islam tentang makanan yang baik dan bersi.",
      fullContent: {
        sections: [
          {
            subtitle: "Makanan Utama",
            items: [
              "Plov (Pilaf): Nasi dengan daging kambing/sapi, wortel, bawang, kismis. Makanan nasional Uzbekistan dan Tajikistan. Dimasak dalam kazgan (wajan besar) untuk acara besar.",
              "Lagman: Mie tarik dengan kuah daging, sayuran, dan cabai. Pengaruh dari China tapi sudah dimodifikasi halal.",
              "Manti: Pangsit kukus besar berisi daging cincang dan bawang bombay. Dimakan dengan yogurt atau krim asam.",
              "Samsa: Kue pastri berisi daging kambing yang dipanggang di Tandoor (oven tanah liat). Sempurna untuk makan siang.",
              "Shashlik: Sate daging (kambing, sapi, ayam) yang ditusunir dan dipanggang di bara arang.",
              "Lagman: Sup mie dengan daging dan sayuran."
            ]
          },
          {
            subtitle: "Roti & Kue",
            items: [
              "Non (Lepyoshka): Roti bundar pipih yang dipanggang dalam Tandor. Dianggap suci, tidak boleh dibuang sembarangan.",
              "Chak-chak: Kue madu dari adonan goreng berlapis madu.",
              "Halva: Makanan manis dari biji wijen atau kacang."
            ]
          },
          {
            subtitle: "Minuman",
            items: [
              "Kefir: Susu fermentasi yang menyehatkan",
              "Ayran: Yogurt cair asin, cocok untuk cuaca panas",
              "Teh hijau/hitam: Tradisi minum teh sangat kuat, simbol keramahan"
            ]
          },
          {
            subtitle: "Etika Makan Islam",
            items: [
              "Bismillah sebelum makan, Alhamdulillah setelah makan",
              "Makan dengan tangan kanan",
              "Tidak mubazir, menghabiskan makanan",
              "Berbagi makanan dengan tetangga (lastarkan - meja panjang)",
              "Menghormati roti (non): tidak boleh diinjak atau dibuang sembarangan"
            ]
          }
        ]
      }
    }
  ];

  const displayedCategories = showAll ? categories : categories.slice(0, 2);

  return (
    <section id="budaya" className="py-6 md:py-20 bg-background">
      <div className="container mx-auto px-2 md:px-4">
        <h2 className="text-xl md:text-5xl font-bold text-center mb-1 md:mb-4 animate-slide-up font-cinzel">
          Pengaruh Islam terhadap Budaya Asia Tengah
        </h2>
        <p className="text-center text-xs md:text-base text-muted-foreground mb-4 md:mb-16 max-w-3xl mx-auto animate-slide-up">
          Islam tidak hanya sebagai agama, tetapi juga membentuk seni, budaya, hukum, dan kehidupan sehari-hari.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-8 max-w-4xl md:max-w-6xl mx-auto mb-4 md:mb-8 px-2 md:px-0">
          {displayedCategories.map((category, index) => (
            <div
              key={index}
              className="bg-card rounded-xl shadow-lg overflow-hidden border border-border hover:shadow-xl transition-all animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-24 md:h-48 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <h3 className="text-base md:text-2xl font-bold text-white p-2 md:p-6 font-cinzel">{category.title}</h3>
                </div>
              </div>

              <div className="p-2 md:p-6">
                <p className="text-xs md:text-sm text-muted-foreground mb-2">{category.description}</p>
                <button
                  onClick={() => setSelectedCategory(index)}
                  className="text-xs md:text-sm text-primary hover:text-primary/80 font-medium underline transition-colors"
                >
                  Lihat Lainnya
                </button>
              </div>
            </div>
          ))}
        </div>

        {!showAll && (
          <div className="text-center animate-fade-in">
            <Button
              onClick={() => setShowAll(true)}
              variant="outline"
              size="sm"
              className="text-xs md:text-sm px-3 md:px-6 py-1 md:py-2 h-8 md:h-10 hover:scale-105 transition-transform"
            >
              Lihat Selengkapnya
            </Button>
          </div>
        )}

        <Dialog open={selectedCategory !== null} onOpenChange={() => setSelectedCategory(null)}>
          <DialogContent className="max-w-xs md:max-w-3xl max-h-[95vh] overflow-y-auto p-2 md:p-6 mx-1">
            {selectedCategory !== null && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-sm md:text-2xl font-bold font-cinzel">
                    {categories[selectedCategory].title}
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-2 md:space-y-6 mt-2">
                  {categories[selectedCategory].fullContent.sections.map((section, idx) => (
                    <div key={idx}>
                      <h4 className="font-bold text-xs md:text-lg mb-1 md:mb-3 font-cinzel">{section.subtitle}</h4>
                      <ul className="space-y-0.5 md:space-y-2">
                        {section.items.map((item, itemIdx) => (
                          <li key={itemIdx} className="flex items-start gap-1 md:gap-2 text-xs md:text-sm">
                            <span className="text-primary mt-0.5 md:mt-1 flex-shrink-0">•</span>
                            <span className="text-muted-foreground leading-tight md:leading-normal">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default CulturalInfluence;