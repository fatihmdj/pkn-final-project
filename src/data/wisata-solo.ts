export interface WisataSpot {
  id: number;
  nama: string;
  deskripsi: string;
  kategori: "sejarah" | "alam" | "budaya" | "kuliner" | "religi" | "belanja";
  lat: number;
  lng: number;
  gambar: string;
  alamat: string;
  jam_buka?: string;
}

export const wisataSolo: WisataSpot[] = [
  {
    id: 1,
    nama: "Keraton Surakarta Hadiningrat",
    deskripsi:
      "Istana resmi Kesunanan Surakarta yang dibangun tahun 1745. Menyimpan koleksi keris, gamelan, dan pusaka kerajaan.",
    kategori: "sejarah",
    lat: -7.5755,
    lng: 110.8254,
    gambar: "🏛️",
    alamat: "Jl. Sidikoro No.1, Baluwarti, Pasar Kliwon",
    jam_buka: "09:00 - 14:00 (Selasa - Minggu)",
  },
  {
    id: 2,
    nama: "Pura Mangkunegaran",
    deskripsi:
      "Istana Kadipaten Mangkunegaran dengan arsitektur Jawa klasik. Terdapat museum berisi koleksi perhiasan emas dan topeng.",
    kategori: "sejarah",
    lat: -7.5678,
    lng: 110.8185,
    gambar: "🏰",
    alamat: "Jl. Ronggowarsito No.81, Keprabon, Banjarsari",
    jam_buka: "09:00 - 15:00 (Senin - Sabtu)",
  },
  {
    id: 3,
    nama: "Pasar Gede Hardjonagoro",
    deskripsi:
      "Pasar tradisional ikonik Solo sejak 1930. Terkenal dengan jajanan khas Solo seperti Serabi Notosuman dan Intip.",
    kategori: "kuliner",
    lat: -7.5695,
    lng: 110.8288,
    gambar: "🏪",
    alamat: "Jl. Jend. Urip Sumoharjo, Sudiroprajan, Jebres",
    jam_buka: "06:00 - 17:00 (Setiap Hari)",
  },
  {
    id: 4,
    nama: "Kampung Batik Laweyan",
    deskripsi:
      "Sentra industri batik tertua di Solo. Banyak showroom batik dan workshop membatik untuk wisatawan.",
    kategori: "budaya",
    lat: -7.5756,
    lng: 110.805,
    gambar: "🎨",
    alamat: "Laweyan, Kec. Laweyan",
    jam_buka: "08:00 - 17:00 (Setiap Hari)",
  },
  {
    id: 5,
    nama: "Kampung Batik Kauman",
    deskripsi:
      "Kampung batik bersejarah di dekat Keraton. Menjual batik tulis dan cap khas Solo dengan harga terjangkau.",
    kategori: "budaya",
    lat: -7.573,
    lng: 110.822,
    gambar: "🎨",
    alamat: "Kauman, Kec. Pasar Kliwon",
    jam_buka: "08:00 - 17:00 (Setiap Hari)",
  },
  {
    id: 6,
    nama: "Taman Balekambang",
    deskripsi:
      "Taman kota seluas 9,8 hektar dengan danau buatan, taman bermain, dan area hijau. Cocok untuk rekreasi keluarga.",
    kategori: "alam",
    lat: -7.5536,
    lng: 110.8017,
    gambar: "🌳",
    alamat: "Jl. Balekambang, Manahan, Banjarsari",
    jam_buka: "06:00 - 18:00 (Setiap Hari)",
  },
  {
    id: 7,
    nama: "Museum Radya Pustaka",
    deskripsi:
      "Museum tertua di Indonesia (1890). Koleksi meliputi keris, arca, wayang, dan naskah kuno Jawa.",
    kategori: "sejarah",
    lat: -7.57,
    lng: 110.814,
    gambar: "🏛️",
    alamat: "Jl. Slamet Riyadi No.275, Sriwedari, Laweyan",
    jam_buka: "08:00 - 15:00 (Selasa - Minggu)",
  },
  {
    id: 8,
    nama: "Taman Sriwedari",
    deskripsi:
      "Taman hiburan rakyat bersejarah. Dahulu pusat pertunjukan wayang orang dan seni tradisional Jawa.",
    kategori: "budaya",
    lat: -7.571,
    lng: 110.813,
    gambar: "🎭",
    alamat: "Jl. Slamet Riyadi, Sriwedari, Laweyan",
    jam_buka: "08:00 - 22:00 (Setiap Hari)",
  },
  {
    id: 9,
    nama: "Masjid Agung Surakarta",
    deskripsi:
      "Masjid bersejarah yang dibangun bersamaan dengan Keraton Surakarta. Arsitektur perpaduan Jawa dan Islam.",
    kategori: "religi",
    lat: -7.5748,
    lng: 110.8224,
    gambar: "🕌",
    alamat: "Jl. Masjid Agung, Kedung Lumbu, Pasar Kliwon",
    jam_buka: "24 Jam",
  },
  {
    id: 10,
    nama: "The Heritage Palace (Pabrik Gula Colomadu)",
    deskripsi:
      "Bekas pabrik gula era kolonial yang direstorasi menjadi pusat konvensi dan wisata heritage.",
    kategori: "sejarah",
    lat: -7.5524,
    lng: 110.7467,
    gambar: "🏭",
    alamat: "Jl. Adi Sucipto, Colomadu, Karanganyar",
    jam_buka: "09:00 - 21:00 (Setiap Hari)",
  },
  {
    id: 11,
    nama: "Benteng Vastenburg",
    deskripsi:
      "Benteng peninggalan Belanda yang dibangun tahun 1745. Terletak strategis di pusat Kota Solo.",
    kategori: "sejarah",
    lat: -7.5711,
    lng: 110.8259,
    gambar: "🏰",
    alamat: "Jl. Jend. Sudirman, Kedung Lumbu, Pasar Kliwon",
    jam_buka: "08:00 - 17:00 (Setiap Hari)",
  },
  {
    id: 12,
    nama: "Galabo (Gladag Langen Bogan)",
    deskripsi:
      "Pusat kuliner malam khas Solo. Menyajikan nasi liwet, sate buntel, tengkleng, dan makanan tradisional lainnya.",
    kategori: "kuliner",
    lat: -7.5725,
    lng: 110.8275,
    gambar: "🍜",
    alamat: "Jl. Mayor Sunaryo, Kedung Lumbu, Pasar Kliwon",
    jam_buka: "17:00 - 24:00 (Rabu - Minggu)",
  },
  {
    id: 13,
    nama: "Taman Satwa Taru Jurug (Solo Zoo)",
    deskripsi:
      "Kebun binatang Solo di tepi Sungai Bengawan Solo. Memiliki koleksi satwa nusantara dan taman bermain.",
    kategori: "alam",
    lat: -7.5808,
    lng: 110.8504,
    gambar: "🦁",
    alamat: "Jl. Ir. Sutami No.40, Jebres",
    jam_buka: "08:00 - 16:00 (Setiap Hari)",
  },
  {
    id: 14,
    nama: "Pasar Klewer",
    deskripsi:
      "Pasar tekstil dan batik terbesar di Solo. Surga belanja kain batik dengan harga grosir.",
    kategori: "belanja",
    lat: -7.5761,
    lng: 110.8247,
    gambar: "🛍️",
    alamat: "Jl. Dr. Rajiman, Gajahan, Pasar Kliwon",
    jam_buka: "09:00 - 17:00 (Setiap Hari)",
  },
  {
    id: 15,
    nama: "Vihara Dhamma Sundara",
    deskripsi:
      "Vihara Tien Kok Sie, vihara tertua di Solo (1789). Arsitektur khas Tionghoa dengan ukiran kayu indah.",
    kategori: "religi",
    lat: -7.5702,
    lng: 110.8257,
    gambar: "⛩️",
    alamat: "Jl. R.E. Martadinata, Balong, Sudiroprajan",
    jam_buka: "07:00 - 17:00 (Setiap Hari)",
  },
  {
    id: 16,
    nama: "Solo Paragon Mall",
    deskripsi:
      "Pusat perbelanjaan modern di jantung Kota Solo. Terdapat bioskop, restoran, dan berbagai toko branded.",
    kategori: "belanja",
    lat: -7.5668,
    lng: 110.8126,
    gambar: "🏬",
    alamat: "Jl. Yosodipuro No.133, Mangkubumen, Banjarsari",
    jam_buka: "10:00 - 22:00 (Setiap Hari)",
  },
  {
    id: 17,
    nama: "Museum Keris Nusantara",
    deskripsi:
      "Museum modern yang memamerkan koleksi keris dari berbagai daerah di Indonesia. Bangunan arsitektur kontemporer.",
    kategori: "sejarah",
    lat: -7.5745,
    lng: 110.8277,
    gambar: "🗡️",
    alamat: "Jl. Bhayangkara No.2, Sriwedari, Laweyan",
    jam_buka: "09:00 - 16:00 (Selasa - Minggu)",
  },
  {
    id: 18,
    nama: "Sate Buntel Pak Manto",
    deskripsi:
      "Warung legendaris sate buntel kambing khas Solo. Daging kambing cincang dibungkus lemak dan dibakar.",
    kategori: "kuliner",
    lat: -7.573,
    lng: 110.827,
    gambar: "🍢",
    alamat: "Jl. Kapten Mulyadi, Pasar Kliwon",
    jam_buka: "10:00 - 22:00 (Setiap Hari)",
  },
  {
    id: 19,
    nama: "Grojogan Sewu Tawangmangu",
    deskripsi:
      "Air terjun setinggi 81 meter di lereng Gunung Lawu. Udara sejuk dan pemandangan alam yang asri.",
    kategori: "alam",
    lat: -7.6631,
    lng: 111.1283,
    gambar: "💧",
    alamat: "Tawangmangu, Karanganyar",
    jam_buka: "08:00 - 16:00 (Setiap Hari)",
  },
  {
    id: 20,
    nama: "Candi Cetho",
    deskripsi:
      "Candi Hindu abad ke-15 di lereng Gunung Lawu. Suasana mistis dengan pemandangan pegunungan yang memukau.",
    kategori: "sejarah",
    lat: -7.5956,
    lng: 111.1578,
    gambar: "⛩️",
    alamat: "Gumeng, Jenawi, Karanganyar",
    jam_buka: "08:00 - 16:00 (Setiap Hari)",
  },
];

export const kategoriConfig: Record<
  WisataSpot["kategori"],
  { label: string; warna: string; icon: string }
> = {
  sejarah: { label: "Sejarah & Heritage", warna: "#b45309", icon: "🏛️" },
  alam: { label: "Alam & Taman", warna: "#15803d", icon: "🌳" },
  budaya: { label: "Budaya & Seni", warna: "#7c3aed", icon: "🎨" },
  kuliner: { label: "Kuliner", warna: "#dc2626", icon: "🍜" },
  religi: { label: "Tempat Ibadah", warna: "#0369a1", icon: "🕌" },
  belanja: { label: "Belanja", warna: "#c026d3", icon: "🛍️" },
};

