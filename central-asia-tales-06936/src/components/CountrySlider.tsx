import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Building2, Users, MapPin, Languages } from "lucide-react";

const CountrySlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const countries = [
    {
      name: "UZBEKISTAN",
      population: "88% MUSLIM (SUNNI HANAFI)",
      capital: "Ibu kota: Tashkent (Toskent)",
      populationCount: "Populasi: 34.9 juta (2023)",
      language: "Bahasa: Uzbek (Turki/Turkic)",
      gradient: "from-slate-800 to-slate-600",
      centers: [
        "Bukhara: Dijuluki \"Kubah Islam\" - pusat pembelajaran Islam awal",
        "Samarkand: Kota suci dengan Registran yang megah",
        "Tashkent: Ibu kota modern Uzbekistan dan pusat Islam",
        "Situs UNESCO: Bukhara, Samarkand, Khiva, Shakhrisabz"
      ],
      attractions: [
        "Lahirnya Ulama Besar: Imam Bukhari (810 M) dan Imam at-Tirmidzi, tersebar di seluruh dunia"
      ],
      mosques: [
        "Masjid Terbesar: Masjid Hazrat Imam (Juma), kapasitas 10,000 jamaah",
        "Tinggi 51 meter, kubah 28 meter, 4 menara setinggi 77 meter",
        "Dibangun 2009-2012"
      ]
    },
    {
      name: "KAZAKHSTAN",
      population: "70% MUSLIM (SUNNI HANAFI)",
      capital: "Ibu kota: Astana (Nur-Sultan) - 1,1 juta",
      populationCount: "Populasi: 19,6 juta (2023)",
      language: "Bahasa: Kazakh (Turki), Rusia",
      gradient: "from-gray-800 to-gray-600",
      centers: [
        "Perpaduan Nomaden & Islam",
        "Islam datang melalui pedagang dan sufi pada abad ke-8-10",
        "Tradisi nomaden Kazakh berpadu unik dengan ajaran Islam",
        "Ahmad Yasawi (1093-1166) menyebarkan Islam lewat tarekat sufi",
        "Makam Ahmad Yasawi di Turkestan menjadi situs UNESCO dan tempat ziarah"
      ],
      attractions: [
        "Masjid Terbesar: Masjid Hazrat Sultan (Astana) - kapasitas 10.000 jamaah, masjid terbesar di Asia Tengah",
        "Tinggi 51 meter, kubah 28 meter, 4 menara setinggi 77 meter",
        "Dibangun 2009-2012"
      ],
      mosques: [
        "Tokoh Besar: Al-Farabi (872-950) - \"Guru Kedua\", filsuf dan ilmuwan",
        "Lahir di Farab, Kazakhstan Selatan",
        "Karya filosofisnya mempengaruhi Ibnu Sina dan filsuf Eropa"
      ],
      tolerance: [
        "Toleransi Tinggi",
        "Negara multi-etnis (140+ etnisitas)",
        "Islam, Kristen, Buddha hidup berdampingan damai",
        "Model Islam moderat dan toleran"
      ]
    },
    {
      name: "TAJIKISTAN",
      population: "98% MUSLIM (96% SUNNI, 2% SYIAH ISMAILI)",
      capital: "Ibu kota: Dushanbe (863.000 penduduk)",
      populationCount: "Populasi: 9,8 juta (2023)",
      language: "Bahasa: Tajik (Persia), Rusia",
      gradient: "from-zinc-800 to-zinc-600",
      centers: [
        "Warisan Persia-Islam",
        "Satu-satunya negara Asia Tengah yang berbahasa Persia, bukan Turki",
        "Warisan budaya Persia-Islam sangat kuat",
        "Sastra Persia klasik (Ferdowsi, Rumi) sangat dihormati",
        "Arsitektur dan kaligrafi gaya Persia"
      ],
      attractions: [
        "Ulama dan Ilmuwan Besar",
        "Imam At-Tirmidzi (824-892) - perawi hadis, penyusun Sunan At-Tirmidzi",
        "Jalaluddin Rumi (1207-1273) - penyair sufi terbesar, lahir di Balkh",
        "Abdulloh Ansori (1006-1088) - sufi dan teolog",
        "Nasir Khusraw (1004-1088) - penyair, filsuf, dan traveler"
      ],
      mosques: [
        "Tradisi Sufisme",
        "Tarekat Naqshbandiyah sangat berpengaruh",
        "Ziarah ke makam wali dan syaikh",
        "Praktik dzikir dan maulid",
        "Musik dan puisi spiritual"
      ]
    },
    {
      name: "TURKMENISTAN",
      population: "93% MUSLIM (SUNNI HANAFI)",
      capital: "Ibu kota: Ashgabat (1 juta penduduk)",
      populationCount: "Populasi: 6,3 juta (2023)",
      language: "Bahasa: Turkmen (Turki), Rusia",
      gradient: "from-stone-800 to-stone-600",
      centers: [
        "Islam dan Budaya Turkmen",
        "Islam menyatu sempurna dengan tradisi Turkmen kuno",
        "Pengaruh sufisme sangat kuat dalam kehidupan sehari-hari",
        "Adat istiadat Turkmen (pernikahan, pemakaman) berpadu dengan Islam",
        "Karpet Turkmen dengan motif geometris Islam terkenal di dunia"
      ],
      attractions: [
        "Pusat Ilmu Kuno",
        "Merv (sekarang Mary) - salah satu kota terbesar dunia pada abad ke-12",
        "Perpustakaan besar dengan 150.000 manuskrip (hancur saat invasi Mongol 1221)",
        "Pusat pembelajaran hadis, fiqih, dan astronomi",
        "Kota Merv adalah situs UNESCO"
      ],
      mosques: [
        "Situs Bersejarah",
        "Mausoleum Sultan Sanjar (1118-1157) - kubah setinggi 38 meter",
        "Masjid Turkmenbashy Ruhy - salah satu masjid terbesar di Asia Tengah",
        "Reruntuhan kota kuno Nisa, Gonur Depe"
      ]
    },
    {
      name: "KIRGIZSTAN",
      population: "90% MUSLIM (SUNNI HANAFI)",
      capital: "Ibu kota: Bishkek (1 juta penduduk)",
      populationCount: "Populasi: 6,7 juta (2023)",
      language: "Bahasa: Kyrgyz (Turki), Rusia",
      gradient: "from-neutral-800 to-neutral-600",
      centers: [
        "Islam di Pegunungan",
        "Islam datang pada abad ke-10 melalui pedagang dan sufi",
        "Budaya nomaden pegunungan masih sangat kental",
        "Islam berpadu dengan kepercayaan lokal (Tengrisme - pemujaan langit)",
        "Praktik Islam lebih fleksibel dan moderat"
      ],
      attractions: [
        "Negara Paling Liberal",
        "Satu-satunya negara Asia Tengah yang demokratis (Freedom House: \"Partly Free\")",
        "Kebebasan beragama dijamin konstitusi",
        "Islam hidup berdampingan dengan sekularisme",
        "Perempuan bebas berhijab atau tidak"
      ],
      mosques: [
        "Tradisi Lisan",
        "Epos \"Manas\" (500.000 baris, epos terpanjang di dunia) mengandung nilai-nilai Islam",
        "Legenda kepahlawanan dengan etika Islam",
        "\"Manaschi\" (pendongeng Manas) dihormati seperti ulama"
      ]
    }
  ];

  const current = countries[currentIndex];

  return (
    <section id="negara" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-slide-up">
          Negara-Negara Muslim di Asia Tengah
        </h2>

        <div className="relative max-w-7xl mx-auto">
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {countries.map((country, idx) => (
              <Card
                key={idx}
                className="flex-shrink-0 w-[650px] snap-center animate-scale-in group hover:scale-[1.02] transition-all duration-300 overflow-hidden"
              >
                <div className={`bg-gradient-to-br ${country.gradient} p-6 border-b-4 border-foreground/10`}>
                  <h3 className="text-2xl font-bold mb-3 text-white">{country.name}</h3>
                  <p className="text-lg text-white/90 font-semibold mb-4">{country.population}</p>
                  
                  <div className="grid grid-cols-2 gap-3 text-sm text-white/80">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{country.capital}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Users className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{country.populationCount}</span>
                    </div>
                    <div className="flex items-start gap-2 col-span-2">
                      <Languages className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{country.language}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-card h-[450px] overflow-y-auto p-6">
                  <div className="space-y-6">
                    <div className="animate-fade-in">
                      <h4 className="font-bold text-base mb-3 flex items-center gap-2">
                        <Building2 className="w-4 h-4" />
                        {country.name === "KAZAKHSTAN" ? "Perpaduan Nomaden & Islam" :
                         country.name === "TAJIKISTAN" ? "Warisan Persia-Islam" :
                         country.name === "TURKMENISTAN" ? "Islam dan Budaya Turkmen" :
                         country.name === "KIRGIZSTAN" ? "Islam di Pegunungan" : 
                         "Pusat Peradaban Islam"}
                      </h4>
                      <ul className="space-y-2">
                        {country.centers.map((center, cidx) => (
                          <li key={cidx} className="flex items-start gap-2 text-sm pl-6 relative">
                            <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-foreground/60" />
                            <span className="text-muted-foreground">{center}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {country.attractions && (
                      <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
                        <h4 className="font-bold text-base mb-3">
                          {country.name === "KAZAKHSTAN" ? "Masjid Terbesar" :
                           country.name === "TAJIKISTAN" ? "Ulama dan Ilmuwan Besar" :
                           country.name === "TURKMENISTAN" ? "Pusat Ilmu Kuno" :
                           country.name === "KIRGIZSTAN" ? "Negara Paling Liberal" :
                           "Penyebaran Nomaden & Islam"}
                        </h4>
                        <ul className="space-y-2">
                          {country.attractions.map((attraction, aidx) => (
                            <li key={aidx} className="flex items-start gap-2 text-sm pl-6 relative">
                              <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-foreground/60" />
                              <span className="text-muted-foreground">{attraction}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {country.mosques && (
                      <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <h4 className="font-bold text-base mb-3">
                          {country.name === "KAZAKHSTAN" ? "Tokoh Besar" : 
                           country.name === "TAJIKISTAN" ? "Tradisi Sufisme" : 
                           country.name === "TURKMENISTAN" ? "Situs Bersejarah" : 
                           country.name === "KIRGIZSTAN" ? "Tradisi Lisan" : 
                           "Masjid Terbesar"}
                        </h4>
                        <ul className="space-y-2">
                          {country.mosques.map((mosque, midx) => (
                            <li key={midx} className="flex items-start gap-2 text-sm pl-6 relative">
                              <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-foreground/60" />
                              <span className="text-muted-foreground">{mosque}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {country.tolerance && (
                      <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
                        <h4 className="font-bold text-base mb-3">Toleransi</h4>
                        <ul className="space-y-2">
                          {country.tolerance.map((item, tidx) => (
                            <li key={tidx} className="flex items-start gap-2 text-sm pl-6 relative">
                              <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-foreground/60" />
                              <span className="text-muted-foreground">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-6 text-sm text-muted-foreground animate-fade-in">
            ← Geser untuk melihat negara lainnya →
          </div>
        </div>
      </div>
    </section>
  );
};

export default CountrySlider;
