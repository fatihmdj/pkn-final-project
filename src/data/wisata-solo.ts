export interface SuaraLokal {
  nama: string;
  peran: string;
  opini: string;
}

export interface WisataSpot {
  id: number;
  nama: string;
  deskripsi: string;
  kategori: "sejarah" | "alam" | "budaya" | "kuliner" | "religi" | "belanja";
  lat: number;
  lng: number;
  gambar: string;
  foto?: string;
  alamat: string;
  jam_buka?: string;
  suaraLokal?: SuaraLokal[];
}

export const wisataSolo: WisataSpot[] = [
  {
    id: 1,
    nama: "Keraton Surakarta Hadiningrat",
    deskripsi:
      "Istana resmi Kesunanan Surakarta yang dibangun tahun 1745. Menyimpan koleksi keris, gamelan, dan pusaka kerajaan.",
    kategori: "sejarah",
    lat: -7.577200,
    lng: 110.828100,
    gambar: "🏛️",
    alamat: "Jl. Sidikoro No.1, Baluwarti, Pasar Kliwon",
    jam_buka: "09:00 - 14:00 (Selasa - Minggu)",
    suaraLokal: [
      {
        nama: "Mbah Warsito",
        peran: "Abdi dalem sepuh keraton",
        opini: "Keraton iki didegake tahun 1745 sawise pindhah saka Kartasura amarga Geger Pecinan. Saben Malem 1 Suro, kene dadi punjering tradisi Kirab Pusaka Kyai Slamet. Lembu putih albino sing mlaku ing ngarep kuwi dudu kewan sembarangan, nanging pusaka kang kinurmatan.",
      },
      {
        nama: "Ibu Hartini",
        peran: "Warga Kampung Baluwarti",
        opini: "Kampung Baluwarti ing sajroning beteng iki unik banget. Wiwit biyen, wargane urip kanthi tata krama khas keraton, guneman alus lan guyub rukun. Seneng nek ana kanca-kanca luar kutha sing kepengin sinau babagan filosofi arsitektur joglo keraton.",
      },
      {
        nama: "Mas Bagus",
        peran: "Pamong budaya anom Solo",
        opini: "Menara Panggung Sangga Buwana ing njero iku ceritane papan panembahe Sinuhun marang Gusti Kang Akarya Jagad lan pepanggihan mistis karo Kanjeng Ratu Kidul. Sugeng rawuh lan mangga dipunresapi suwasanane kang tentrem.",
      },
    ],
  },
  {
    id: 2,
    nama: "Pura Mangkunegaran",
    deskripsi:
      "Istana Kadipaten Mangkunegaran dengan arsitektur Jawa klasik. Terdapat museum berisi koleksi perhiasan emas dan topeng.",
    kategori: "sejarah",
    lat: -7.566390,
    lng: 110.823060,
    gambar: "🏰",
    foto: "/images/mangkunegaran.webp",
    alamat: "Jl. Ronggowarsito No.81, Keprabon, Banjarsari",
    jam_buka: "09:00 - 15:00 (Senin - Sabtu)",
    suaraLokal: [
      {
        nama: "Raden Mas Danang",
        peran: "Kerabat & pemerhati sejarah Praja Mangkunegaran",
        opini: "Pendhapa Ageng Mangkunegaran iki salah siji pendhapa kayu paling jembar sa-Indonesia tanpa cagak ing tengah. Mangkunegaran wiwit jaman KGPAA Mangkunegara I (Pangeran Sambernyawa) misuwur minangka pelopor modernisasi Jawa kang tetep ngugemi budhaya.",
      },
      {
        nama: "Mbak Retno",
        peran: "Penari Bedhaya Mangkunegaran",
        opini: "Ing kene tarian Jawa klasik kaya Tari Bedhaya Bedhah Madiun isih rutin dilatih lan dipentasake. Gerakane alus banget, ngandhut semedi lan olah rasa. Saben Gladhi Resik, suwasanane magis lan ngelingake kita marang luhure seni karaton.",
      },
      {
        nama: "Pak Joko",
        peran: "Warga Keprabon",
        opini: "Saiki Mangkunegaran tambah urip amarga ana Taman Pracima Tuin. Apik banget, nggabungake konsep taman kraton jaman biyen karo kuliner khas Mangkunegaran kaya Dendeng Age lan Selat.",
      },
    ],
  },
  {
    id: 3,
    nama: "Pasar Gede Hardjonagoro",
    deskripsi:
      "Pasar tradisional ikonik Solo sejak 1930. Terkenal dengan jajanan khas Solo seperti Serabi Notosuman dan Intip.",
    kategori: "kuliner",
    lat: -7.569167,
    lng: 110.831667,
    gambar: "🏪",
    alamat: "Jl. Jend. Urip Sumoharjo, Sudiroprajan, Jebres",
    jam_buka: "06:00 - 17:00 (Setiap Hari)",
    suaraLokal: [
      {
        nama: "Mbok Yatinem",
        peran: "Bakul dawet telasih generasi kaping kalih",
        opini: "Pasar Gede dirancang arsitek Walanda Thomas Karsten taun 1930. Bangunane dirancang hawane tetep semilir sanajan pasar rame. Dawet telasih lan lenjongan kene resep kuna, nggunakake gula jawa asli lan santen seger saben esuk.",
      },
      {
        nama: "Koh A-Chai",
        peran: "Warga Pecinan Sudiroprajan",
        opini: "Pasar Gede iki lambang paseduluran warga Jawa lan Tionghoa ing Solo. Saben Imlek, ana Grebeg Sudiro ing ngarep pasar, arak-arakan gunungan kue keranjang diiringi reog lan liong. Guyub rukun tenan wis puluhan taun.",
      },
    ],
  },
  {
    id: 4,
    nama: "Kampung Batik Laweyan",
    deskripsi:
      "Sentra industri batik tertua di Solo. Banyak showroom batik dan workshop membatik untuk wisatawan.",
    kategori: "budaya",
    lat: -7.569722,
    lng: 110.792500,
    gambar: "🎨",
    alamat: "Laweyan, Kec. Laweyan",
    jam_buka: "08:00 - 17:00 (Setiap Hari)",
    suaraLokal: [
      {
        nama: "Pak Triyono",
        peran: "Juragan batik Laweyan generasi kaping tiga",
        opini: "Laweyan iki wis dadi punjer saudagar wiwit jaman Kraton Pajang abad 16, dadi cikal bakale Sarekat Dagang Islam taun 1911 dening Kyai Samanhudi. Tembok-tembok dhuwur ing gang sempit kuwi asline benteng omah sudagar jaman biyen.",
      },
      {
        nama: "Mbak Anindya",
        peran: "Pengajar canting lan pewarnaan alami",
        opini: "Batik Laweyan nduweni ciri motif geometris lan warna sogan sing khas. Sing paling nyenengake yaiku nalika wisatawan nyoba nyanting dhewe, ngrasakake sepira butuh sabar lan tlaten gawe selembar jarik tradisi.",
      },
    ],
  },
  {
    id: 5,
    nama: "Kampung Batik Kauman",
    deskripsi:
      "Kampung batik bersejarah di dekat Keraton. Menjual batik tulis dan cap khas Solo dengan harga terjangkau.",
    kategori: "budaya",
    lat: -7.575500,
    lng: 110.826700,
    gambar: "🎨",
    alamat: "Kauman, Kec. Pasar Kliwon",
    jam_buka: "08:00 - 17:00 (Setiap Hari)",
    suaraLokal: [
      {
        nama: "Bu Hj. Nurul",
        peran: "Pengrajin batik tulis Kauman",
        opini: "Biyen Kauman iki pemukiman para ulama lan abdi dalem pamethikan. Mula motife kerep ngemot motif klasik pakem kraton kaya Parang Rusak, Sidomukti, lan Semen Rama sing saben garis lan corake ngandhut donga lan panyuwunan becik.",
      },
      {
        nama: "Mas Ilham",
        peran: "Pemandu wisata mlaku-mlaku Kauman",
        opini: "Mlaku neng gang-gang cilik Kauman kuwi kaya mlebu lorong wektu. Omah-omah kuna kanthi perpaduan arsitektur Jawa, Loji Kolonial, lan sentuhan Timur Tengah isih kajaga apik.",
      },
    ],
  },
  {
    id: 6,
    nama: "Taman Balekambang",
    deskripsi:
      "Taman kota seluas 9,8 hektar dengan danau buatan, taman bermain, dan area hijau. Cocok untuk rekreasi keluarga.",
    kategori: "alam",
    lat: -7.551945,
    lng: 110.808549,
    gambar: "🌳",
    alamat: "Jl. Balekambang, Manahan, Banjarsari",
    jam_buka: "06:00 - 18:00 (Setiap Hari)",
    suaraLokal: [
      {
        nama: "KRT Sastrodipuro",
        peran: "Sejarawan lokal Manahan",
        opini: "Taman iki didegake taun 1921 dening KGPAA Mangkunegara VII minangka bukti katresnan marang putrine, yaiku Partini lan Partinah. Mula ing njero ana telaga Partinah lan taman Partini Tuin kanthi wit-wit beringin sepuh.",
      },
      {
        nama: "Mbak Kusuma",
        peran: "Pangripta seni tari terbuka",
        opini: "Balekambang saiki asri banget kanthi konsep modern nanging ruh alam lan pentas ketoprak lesung Jawa tetep lestari. Nyenengake weruh uncalan menjangan lan manuk sing bebas ing ngisor wit-wit gedhe.",
      },
    ],
  },
  {
    id: 7,
    nama: "Museum Radya Pustaka",
    deskripsi:
      "Museum tertua di Indonesia (1890). Koleksi meliputi keris, arca, wayang, dan naskah kuno Jawa.",
    kategori: "sejarah",
    lat: -7.568680,
    lng: 110.814410,
    gambar: "🏛️",
    alamat: "Jl. Slamet Riyadi No.275, Sriwedari, Laweyan",
    jam_buka: "08:00 - 15:00 (Selasa - Minggu)",
    suaraLokal: [
      {
        nama: "Ki Suwardi",
        peran: "Filolog & pamong naskah Jawa kuno",
        opini: "Radya Pustaka iki museum paling sepuh ing Nusantara, didegake taun 1890 dening KRA Sasradiningrat IV. Ing kene disimpen naskah serat kuna anggitane Pujangga Raden Ngabehi Ranggawarsita, kalebu Serat Kalatidha sing kondhang.",
      },
      {
        nama: "Dini",
        peran: "Mahasiswi Sastra Nusantara",
        opini: "Patung dada Raden Ngabehi Ranggawarsita ing plataran ngarep iku dadi tetenger pakurmatan. Koleksi wayang madya, canthik prau Rajamala, lan arca-arca Hindhu ing kene bukti nyata kuncarane peradaban Jawa kuna.",
      },
    ],
  },
  {
    id: 8,
    nama: "Taman Sriwedari",
    deskripsi:
      "Taman hiburan rakyat bersejarah. Dahulu pusat pertunjukan wayang orang dan seni tradisional Jawa.",
    kategori: "budaya",
    lat: -7.568600,
    lng: 110.820800,
    gambar: "🎭",
    alamat: "Jl. Slamet Riyadi, Sriwedari, Laweyan",
    jam_buka: "08:00 - 22:00 (Setiap Hari)",
    suaraLokal: [
      {
        nama: "Ki Dalang Wardono",
        peran: "Aktor Wayang Wong Sriwedari",
        opini: "Gedhung Wayang Orang (GWO) Sriwedari iku kawah candradimuka seniman Jawa. Wiwit jaman Pakubuwana X, Sriwedari dadi papan klangenan rakyat. Lakon Bharatayuda lan Ramayana ditampilake kanthi dialog tembang macapat kang edi peni.",
      },
      {
        nama: "Pak Harso",
        peran: "Warga sepuh Sriwedari",
        opini: "Sriwedari jaman biyen uga tau dadi papan panyelenggaraan Pekan Olahraga Nasional (PON) kapisan taun 1948 ing Stadion Maladi. Saben Malem Selikuran ing sasi Pasa, arak-arakan tumpeng saka Keraton tumuju Sriwedari ramene ngeram-erami.",
      },
    ],
  },
  {
    id: 9,
    nama: "Masjid Agung Surakarta",
    deskripsi:
      "Masjid bersejarah yang dibangun bersamaan dengan Keraton Surakarta. Arsitektur perpaduan Jawa dan Islam.",
    kategori: "religi",
    lat: -7.574301496364382,
    lng: 110.82657168673674,
    gambar: "🕌",
    alamat: "Jl. Masjid Agung, Kedung Lumbu, Pasar Kliwon",
    jam_buka: "24 Jam",
    suaraLokal: [
      {
        nama: "K.H. Zainal Arifin",
        peran: "Imam & Sejarawan Takmir Masjid Agung",
        opini: "Masjid Agung iki kagungan atap tumpang telu kang nggambarake telung tataran iman: Iman, Islam, lan Ihsan. Ing kene uga ana Jam Bencet utawa jam srengenge kang wis digunakake atusan taun kanggo nemtokake wektu shalat kanthi ngandelake ayang-ayange surya.",
      },
      {
        nama: "Pak Muhsin",
        peran: "Warga Kauman",
        opini: "Saben wulan Maulud, tradisi Sekaten dianakake. Gamelan Sekati Kyai Gunturmadu lan Kyai Guntursari digawa menyang Pagongan Masjid Agung banjur ditabuh seminggu muput kanggo syiar Islam kaya jaman Walisanga.",
      },
    ],
  },
  {
    id: 10,
    nama: "The Heritage Palace (Pabrik Gula Colomadu)",
    deskripsi:
      "Bekas pabrik gula era kolonial yang direstorasi menjadi pusat konvensi dan wisata heritage.",
    kategori: "sejarah",
    lat: -7.534135,
    lng: 110.749920,
    gambar: "🏭",
    alamat: "Jl. Adi Sucipto No.1, Malangjiwan, Colomadu, Karanganyar",
    jam_buka: "09:00 - 21:00 (Setiap Hari)",
    suaraLokal: [
      {
        nama: "Mbah Sukir",
        peran: "Sesepuh Desa Malangjiwan, mantan buruh giling",
        opini: "Pabrik Gula Colomadu diadegake taun 1861 dening KGPAA Mangkunegara IV. Biyen jenenge 'Colomadu' tegese gunung madu. Iki bukti sejarah manawa kraton Jawa bisa mandiri mimpin industri gula modhern ing jaman kolonial.",
      },
      {
        nama: "Rifki",
        peran: "Arsitek konservasi cagar budaya",
        opini: "Revitalisasi bangunan iki dadi The Heritage Palace lan De Tjolomadoe apik banget, amarga mesin uap raksasa lan cerobong asep kuna tetep dipertahanake dadi instalasi museum seni industri.",
      },
    ],
  },
  {
    id: 11,
    nama: "Benteng Vastenburg",
    deskripsi:
      "Benteng peninggalan Belanda yang dibangun tahun 1745. Terletak strategis di pusat Kota Solo.",
    kategori: "sejarah",
    lat: -7.571700,
    lng: 110.830800,
    gambar: "🏰",
    alamat: "Jl. Jend. Sudirman, Kedung Lumbu, Pasar Kliwon",
    jam_buka: "08:00 - 17:00 (Setiap Hari)",
    suaraLokal: [
      {
        nama: "Pak Gunawan",
        peran: "Pemandu sejarah militer kolonial",
        opini: "Benteng iki wiwitane dibangun dening Gubernur Jenderal Baron van Imhoff taun 1745 kanthi jeneng Groemoedigheid. Tujuane biyen kanggo ngawasi gerak-gerik Keraton Surakarta. Posisi meriam-meriam benteng jaman semono madhep langsung nuju kraton.",
      },
      {
        nama: "Mbak Nia",
        peran: "Pegiat festival budaya Solo",
        opini: "Saiki Vastenburg dadi papan favorit kanggo festival musik etnik lan Solo International Performing Arts (SIPA). Tembok bata merah kuna ing wengi dina dadi latar panggung seni pertunjukan sing megah banget.",
      },
    ],
  },
  {
    id: 12,
    nama: "Galabo (Gladag Langen Bogan)",
    deskripsi:
      "Pusat kuliner malam khas Solo. Menyajikan nasi liwet, sate buntel, tengkleng, dan makanan tradisional lainnya.",
    kategori: "kuliner",
    lat: -7.573056,
    lng: 110.830833,
    gambar: "🍜",
    alamat: "Jl. Mayor Sunaryo, Kedung Lumbu, Pasar Kliwon",
    jam_buka: "17:00 - 24:00 (Rabu - Minggu)",
    suaraLokal: [
      {
        nama: "Bu Darmi",
        peran: "Bakul tengkleng Galabo",
        opini: "Tengkleng Solo kuwi sejarahe saka jaman Walanda. Para priyayi lan Walanda mangan daginge, dene para abdi lan rakyat mung oleh balung lan jeroan. Nanging amarga pintere olah bumbu rempah Jawa, masakan balung iki malah dadi kuliner primadona sing gurih.",
      },
      {
        nama: "Bambang",
        peran: "Warga Gladag, pelanggan setia",
        opini: "Galabo kuwi asline singkatan saka Gladag Langen Bogan, tegese papan klangenan mangan ing tlatah Gladag. Mangan lesehan wengi-wengi ing kene ngrasakake anget lan guyube suwasana wengi kutha Solo.",
      },
    ],
  },
  {
    id: 13,
    nama: "Taman Satwa Taru Jurug (Solo Zoo)",
    deskripsi:
      "Kebun binatang Solo di tepi Sungai Bengawan Solo. Memiliki koleksi satwa nusantara dan taman bermain.",
    kategori: "alam",
    lat: -7.564069,
    lng: 110.858697,
    gambar: "🦁",
    alamat: "Jl. Ir. Sutami No.109, Kentingan, Jebres",
    jam_buka: "08:00 - 16:00 (Setiap Hari)",
    suaraLokal: [
      {
        nama: "Pak Sutarmin",
        peran: "Pawang satwa senior Jurug",
        opini: "Taman Jurug iki sejarahe pindhahan saka Kebon Raja Sriwedari taun 1878. Posisi taman iki persis ing pinggir kali legendaris Bengawan Solo. Wit-wit randhu alas lan trembesi ing kene wis umur atusan taun dadi papan ngiyom satwa.",
      },
      {
        nama: "Tyas",
        peran: "Warga Jebres",
        opini: "Saben bakda Syawal ana tradisi Larung Gethek lan Pesta Jaka Tingkir ing pinggir Bengawan Solo cedhak Jurug. Crita rakyat nunggang buaya gethek Jaka Tingkir dadi tontonan tradisi kang rame banget.",
      },
    ],
  },
  {
    id: 14,
    nama: "Pasar Klewer",
    deskripsi:
      "Pasar tekstil dan batik terbesar di Solo. Surga belanja kain batik dengan harga grosir.",
    kategori: "belanja",
    lat: -7.575180,
    lng: 110.826527,
    gambar: "🛍️",
    alamat: "Jl. Dr. Rajiman, Gajahan, Pasar Kliwon",
    jam_buka: "09:00 - 17:00 (Setiap Hari)",
    suaraLokal: [
      {
        nama: "Haji Marwan",
        peran: "Pedagang lawas Pasar Klewer",
        opini: "Biyen arane Pasar Slompretan amarga cedhak stasiun sepur cilik sing unine kaya slompret. Banjur sinebut Klewer amarga para bakul padha nglewerake kain batik ing pundhake nalika nawakake dagangan marang priyayi kraton.",
      },
      {
        nama: "Ibu Nanik",
        peran: "Bakul jarik batik tulis",
        opini: "Ing Klewer iki kowe bisa nemoni atusan motif jarik saka maneka tlatah, saka motif Solo, Jogja, Pekalongan, nganti Lasem. Sing asyik ing kene yaiku seni tawar-menawar nganggo basa Jawa alus, dodolan dadi rumaket kekancan.",
      },
    ],
  },
  {
    id: 15,
    nama: "Klenteng Tien Kok Sie",
    deskripsi:
      "Klenteng tertua di Solo (1745). Arsitektur khas Tionghoa dengan ukiran kayu indah, pusat ibadah Tri Dharma.",
    kategori: "religi",
    lat: -7.569720,
    lng: 110.831360,
    gambar: "⛩️",
    alamat: "Jl. R.E. Martadinata No.12, Balong, Sudiroprajan",
    jam_buka: "07:00 - 17:00 (Setiap Hari)",
    suaraLokal: [
      {
        nama: "Suhu Tan Guan Jin",
        peran: "Rohaniwan Tri Dharma Klenteng Tien Kok Sie",
        opini: "Klenteng iki dibangun taun 1745, bebarengan karo boyongane Keraton Kartasura menyang Sala. Dewi Ma Zu (Mak Co) minangka dewi pelindung samudra dadi altar utama. Iki ngelingake kita menawa leluhur Tionghoa teka liwat jalur banyu Bengawan Solo.",
      },
      {
        nama: "Mbak Meilani",
        peran: "Warga pecinan Pasar Gede",
        opini: "Klenteng iki nate dadi papan akulturasi kang apik banget. Lampion abang sumunar ing sandhinge Pasar Gede Solo, nuduhake yen bhinneka tunggal ika wis mbalung sungsum ing kutha Solo wiwit atusan taun kapungkur.",
      },
    ],
  },
  {
    id: 16,
    nama: "Solo Paragon Mall",
    deskripsi:
      "Pusat perbelanjaan modern di jantung Kota Solo. Terdapat bioskop, restoran, dan berbagai toko branded.",
    kategori: "belanja",
    lat: -7.562460,
    lng: 110.810000,
    gambar: "🏬",
    alamat: "Jl. Yosodipuro No.133, Mangkubumen, Banjarsari",
    jam_buka: "10:00 - 22:00 (Setiap Hari)",
    suaraLokal: [
      {
        nama: "Andi Prasetyo",
        peran: "Penyelenggara pameran budaya modern",
        opini: "Sanajan iki mal modern, Solo Paragon asring dadi papan kanggo pameran UMKM batik kontemporer lan festival kerajinan lokal. Iki nuduhake carane Solo bisa nyawiji antarane modhernitas lan oyot budaya tradisi.",
      },
      {
        nama: "Bu Sita",
        peran: "Warga Mangkubumen",
        opini: "Dalan Yosodipuro ing ngarepe mal iki dijupuk saka asmane pujangga kraton R.Ng. Yosodipuro. Dadi sanajan mlaku-mlaku neng mal, jeneng-jeneng lurung ing Solo tetep ngelingake kita marang para pujangga luhur jaman biyen.",
      },
    ],
  },
  {
    id: 17,
    nama: "Museum Keris Nusantara",
    deskripsi:
      "Museum modern yang memamerkan koleksi keris dari berbagai daerah di Indonesia. Bangunan arsitektur kontemporer.",
    kategori: "sejarah",
    lat: -7.568811,
    lng: 110.810850,
    gambar: "🗡️",
    alamat: "Jl. Bhayangkara No.2, Sriwedari, Laweyan",
    jam_buka: "09:00 - 16:00 (Selasa - Minggu)",
    suaraLokal: [
      {
        nama: "Empu Totok Brojodiningrat",
        peran: "Mpu keris Surakarta",
        opini: "Keris Jawa iku dudu pusaka kanggo memateni, nanging pralambang doa lan pamor spiritual. Pamor wos wutah tegese rejeki kang luber, pamor beras wutah utawa udan mas. Saben luk (lekukan) nduweni teges filosofis tumrap laku uripe manungsa.",
      },
      {
        nama: "Fadli",
        peran: "Edukator Museum Keris",
        opini: "Museum iki diresmikake Presiden Jokowi taun 2017 kanggo nampung ewonan tosan aji Nusantara sawise keris diakoni UNESCO minangka warisan agung kamanungsan. Ana ruangan nggarap keris kanthi piranti besalen tradisional.",
      },
    ],
  },
  {
    id: 18,
    nama: "Sate Kambing Pak Manto",
    deskripsi:
      "Warung legendaris sate buntel kambing khas Solo. Daging kambing cincang dibungkus lemak dan dibakar sempurna.",
    kategori: "kuliner",
    lat: -7.570572,
    lng: 110.816494,
    gambar: "🍢",
    alamat: "Jl. Honggowongso No.36, Sriwedari, Laweyan",
    jam_buka: "10:00 - 22:00 (Setiap Hari)",
    suaraLokal: [
      {
        nama: "Mas Joko Prasojo",
        peran: "Generasi panerus Sate Pak Manto",
        opini: "Almarhum Pak Manto nggawe menu legendaris 'Rica Tengkleng' kanthi bumbu kuah kenthel pedhes gurih lan godhong mrico ireng. Sate buntel dhewe asline inovasi kuliner peranakan Jawa-Arab Solo supaya daging wedhus empuk lan gampang dinikmati kabeh kalangan.",
      },
      {
        nama: "Ibu Laksmi",
        peran: "Pencinta kuliner tradisi Solo",
        opini: "Ambune asap bakaran sate buntel ing prapatan Honggowongso iki wis dadi titikan khas Solo. Mangan sate buntel dibarengi irisan brambang mentah lan tomat seger, rasane pancen ora ana tandhinge.",
      },
    ],
  },
  {
    id: 19,
    nama: "Grojogan Sewu Tawangmangu",
    deskripsi:
      "Air terjun setinggi 81 meter di lereng Gunung Lawu. Udara sejuk dan pemandangan alam yang asri.",
    kategori: "alam",
    lat: -7.660560,
    lng: 111.130280,
    gambar: "💧",
    alamat: "Tawangmangu, Karanganyar",
    jam_buka: "08:00 - 16:00 (Setiap Hari)",
    suaraLokal: [
      {
        nama: "Mbah Marto",
        peran: "Sesepuh lereng Gunung Lawu",
        opini: "Grojogan Sewu arane dijupuk amarga dhuwure banyu lan swarane sewu banyu gumrojog. Hutan lindung ing kiwa tengene iki dianggep wingit lan suci minangka pasarean spiritual Gunung Lawu, mulane kethek-kethek liar ing kene urip bebas wiwit jaman leluhur.",
      },
      {
        nama: "Mbak Endah",
        peran: "Warga Tawangmangu, pedagang sate kelinci",
        opini: "Hawane Tawangmangu adhem banget amarga ing dhuwur 1.200 mdpl. Saben medhun 1.250 undhak-undhakan watu, kowe bakal weruh kali sumber banyu resik kang dadi sumber urip kanggo tlatah Solo Raya.",
      },
    ],
  },
  {
    id: 20,
    nama: "Candi Cetho",
    deskripsi:
      "Candi Hindu abad ke-15 di lereng Gunung Lawu. Suasana mistis dengan pemandangan pegunungan yang memukau.",
    kategori: "sejarah",
    lat: -7.591728,
    lng: 111.155519,
    gambar: "⛩️",
    alamat: "Dusun Cetho, Gumeng, Jenawi, Karanganyar",
    jam_buka: "08:00 - 16:00 (Setiap Hari)",
    suaraLokal: [
      {
        nama: "Mangku Wayan Sukarma",
        peran: "Pemangku Adat Hindu Candi Cetho",
        opini: "Candi Cetho iki dibangun ing pungkasan jaman Majapahit abad 15 nalika Prabu Brawijaya V ngungsi ing Lawu. Bentuke punden berundak tumpang 14, beda karo candi abad 9, amarga bali menyang kearifan megalitikum asli Nusantara minangka papan ruwatan lan panyucen dhiri.",
      },
      {
        nama: "Pak Darsono",
        peran: "Petani teh Dusun Cetho",
        opini: "Gapura candi sing kaya Candi Bentar ing pucuk kebon teh iki asring katutup pedhut kandel. Nalika esuk srengenge njedhul, suwasanane kaya gerbang nuju kahyangan. Adat nganggo kain poleng catur ireng-putih tetep diuri-uri minangka pangeling keseimbangan rwa bhineda.",
      },
    ],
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
