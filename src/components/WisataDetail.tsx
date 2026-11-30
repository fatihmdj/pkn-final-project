import Image from "next/image";
import { WisataSpot, kategoriConfig } from "@/data/wisata-solo";

interface WisataDetailProps {
  spot: WisataSpot;
}

export default function WisataDetail({ spot }: WisataDetailProps) {
  const config = kategoriConfig[spot.kategori];
  const fotoSrc = spot.foto ?? "/images/placeholder.svg";

  return (
    <main className="min-h-screen bg-[#F4F5F4] px-4 py-8 text-[#1E2420] sm:py-12">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Back button */}
        <a
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#E9F0EB] px-4 py-2 text-sm font-semibold text-[#3D6147] transition hover:bg-[#d8e5dc]"
        >
          ← Kembali ke Peta
        </a>

        {/* Card */}
        <div className="overflow-hidden rounded-3xl border border-[#E2E5E3] bg-white shadow-sm">
          {/* Hero Photo */}
          <div className="relative h-72 w-full sm:h-96">
            <Image
              src={fotoSrc}
              alt={`Foto ${spot.nama}`}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 768px"
            />
            {/* Gradient overlay at bottom */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />
            {/* Category badge on photo */}
            <span
              className="absolute bottom-4 left-4 rounded-full px-3 py-1 text-xs font-semibold text-white shadow"
              style={{ backgroundColor: config.warna }}
            >
              {config.icon} {config.label}
            </span>
          </div>

          {/* Content */}
          <div className="space-y-6 p-6 sm:p-10">
            {/* Title row */}
            <div className="flex items-start gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#E9F0EB] text-3xl">
                {spot.gambar}
              </span>
              <div className="space-y-1 pt-1">
                <h1 className="text-2xl font-extrabold tracking-tight text-[#1E2420] sm:text-3xl">
                  {spot.nama}
                </h1>
                {spot.jam_buka && (
                  <span className="inline-block rounded-full bg-[#F4F5F4] px-3 py-1 text-xs text-[#5C6660]">
                    🕐 {spot.jam_buka}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h2 className="text-base font-bold text-[#1E2420]">Deskripsi</h2>
              <p className="leading-relaxed text-[#5C6660]">{spot.deskripsi}</p>
            </div>

            {/* Info box */}
            <div className="space-y-3 rounded-2xl bg-[#F4F5F4] p-5 text-sm text-[#5C6660]">
              <p className="flex items-start gap-2.5">
                <span className="text-base">📍</span>
                <span>
                  <strong className="text-[#1E2420]">Alamat:</strong>{" "}
                  {spot.alamat}
                </span>
              </p>
              {spot.jam_buka && (
                <p className="flex items-start gap-2.5">
                  <span className="text-base">🕐</span>
                  <span>
                    <strong className="text-[#1E2420]">Jam Operasional:</strong>{" "}
                    {spot.jam_buka}
                  </span>
                </p>
              )}
            </div>

            {/* Suara Lokal */}
            {spot.suaraLokal && spot.suaraLokal.length > 0 && (
              <div className="space-y-4">
                <h2 className="flex items-center gap-2 text-base font-bold text-[#1E2420]">
                  <span>🗣️</span> Suara & Cerita Warga Lokal
                </h2>
                <p className="text-xs text-[#5C6660]">
                  Kisah sejarah, adat tradisi, dan cerita tutur dari warga yang hidup berdampingan dengan tempat ini.
                </p>
                <div className="space-y-3">
                  {spot.suaraLokal.map((s, i) => (
                    <div
                      key={i}
                      className="rounded-2xl border border-[#E2E5E3] bg-[#F9FAF9] p-4"
                    >
                      {/* Avatar + nama */}
                      <div className="mb-2 flex items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#E9F0EB] text-lg">
                          {["👴", "👵", "👨", "👩", "🧑"][i % 5]}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#1E2420]">
                            {s.nama}
                          </p>
                          <p className="text-xs text-[#5C6660]">{s.peran}</p>
                        </div>
                      </div>
                      {/* Opini */}
                      <p className="text-sm leading-relaxed text-[#3D3D3D]">
                        &ldquo;{s.opini}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <a
              href={`https://www.google.com/maps?q=${spot.lat},${spot.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#4F795B] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#3D6147]"
            >
              Buka di Google Maps
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
