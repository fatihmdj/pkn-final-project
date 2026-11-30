import { WisataSpot, kategoriConfig } from "@/data/wisata-solo";

interface WisataDetailProps {
  spot: WisataSpot;
}

export default function WisataDetail({ spot }: WisataDetailProps) {
  const config = kategoriConfig[spot.kategori];

  return (
    <main className="min-h-screen bg-[#F4F5F4] px-4 py-8 text-[#1E2420] sm:py-12">
      <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-[#E2E5E3] bg-white p-6 shadow-sm sm:p-10">
        {/* Hard navigation supaya Leaflet bisa init ulang dari awal */}
        <a
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#E9F0EB] px-4 py-2 text-sm font-semibold text-[#3D6147] transition hover:bg-[#d8e5dc]"
        >
          ← Kembali ke Peta
        </a>

        <div className="flex flex-col gap-4 border-b border-[#E2E5E3] pb-6 sm:flex-row sm:items-center sm:gap-6">
          <span className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-[#E9F0EB] text-5xl">
            {spot.gambar}
          </span>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-[#1E2420] sm:text-3xl">
              {spot.nama}
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-3 py-1 text-xs font-semibold text-white"
                style={{ backgroundColor: config.warna }}
              >
                {config.label}
              </span>
              {spot.jam_buka && (
                <span className="rounded-full bg-[#F4F5F4] px-3 py-1 text-xs text-[#5C6660]">
                  🕐 {spot.jam_buka}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-bold text-[#1E2420]">Deskripsi</h2>
          <p className="leading-relaxed text-[#5C6660]">{spot.deskripsi}</p>
        </div>

        <div className="space-y-2 rounded-2xl bg-[#F4F5F4] p-5 text-sm text-[#5C6660]">
          <p className="flex items-start gap-2.5">
            <span className="text-base">📍</span>
            <span>
              <strong className="text-[#1E2420]">Alamat:</strong> {spot.alamat}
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

        <div className="pt-2">
          <a
            href={`https://www.google.com/maps?q=${spot.lat},${spot.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#4F795B] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#3D6147]"
          >
            ↗ Buka di Google Maps
          </a>
        </div>
      </div>
    </main>
  );
}
