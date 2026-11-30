"use client";

import { useEffect, useMemo, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { wisataSolo, kategoriConfig, WisataSpot } from "@/data/wisata-solo";
import Link from "next/link";

const categoryIcons: Record<WisataSpot["kategori"], string> = {
  sejarah: "🏛️",
  alam: "🌳",
  budaya: "🎨",
  kuliner: "🍜",
  religi: "🕌",
  belanja: "🛍️",
};

// Fix default marker icon issue in Next.js
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

function createCustomIcon(kategori: WisataSpot["kategori"], selected: boolean, pulse: number) {
  const config = kategoriConfig[kategori];
  return L.divIcon({
    html: `<div class="pin-bounce" data-pulse="${selected ? pulse : "idle"}"><div class="pin-marker" style="background:${config.warna};width:36px;height:36px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);display:flex;align-items:center;justify-content:center;border:3px solid ${selected ? "#4F795B" : "white"};box-shadow:${selected ? "0 0 0 4px rgba(79,121,91,.18),0 4px 12px rgba(30,36,32,.32)" : "0 3px 10px rgba(30,36,32,.28)"}"><span style="transform:rotate(45deg);font-size:16px">${categoryIcons[kategori]}</span></div></div>`,
    className: `custom-marker${selected ? " custom-marker-selected" : ""}`,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  });
}

function FlyToLocation({ center }: { center: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.flyTo(center, 16, { duration: 1.5 });
  }, [center, map]);
  return null;
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
      <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
      <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function MapComponent() {
  const [activeKategori, setActiveKategori] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpot, setSelectedSpot] = useState<WisataSpot | null>(null);
  const [selectionPulse, setSelectionPulse] = useState(0);
  const [flyTo, setFlyTo] = useState<[number, number] | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const filteredSpots = wisataSolo.filter((spot) => {
    const matchKategori = !activeKategori || spot.kategori === activeKategori;
    const query = searchQuery.trim().toLowerCase();
    const matchSearch =
      !query ||
      spot.nama.toLowerCase().includes(query) ||
      spot.deskripsi.toLowerCase().includes(query);
    return matchKategori && matchSearch;
  });

  const markerIcons = useMemo(
    () => new Map(wisataSolo.map((spot) => [
      spot.id,
      createCustomIcon(spot.kategori, selectedSpot?.id === spot.id, selectionPulse),
    ] as const)),
    [selectedSpot?.id, selectionPulse],
  );

  const handleSpotClick = (spot: WisataSpot, shouldFly = true) => {
    setSelectedSpot(spot);
    setSelectionPulse((pulse) => pulse + 1);
    if (shouldFly) setFlyTo([spot.lat, spot.lng]);
  };

  return (
    <main className="relative flex h-screen w-full overflow-hidden bg-[#F4F5F4]">
      {/* Sidebar */}
      <aside
        className={`absolute left-0 top-0 z-[1000] h-full transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
        style={{ width: "min(390px, 100vw)" }}
        aria-label="Pencarian dan daftar wisata"
      >
        <div className="flex h-full flex-col overflow-hidden border-r border-[#E2E5E3] bg-[#F4F5F4] shadow-[8px_0_30px_rgba(30,36,32,0.08)]">
          <header className="border-b border-[#E2E5E3] bg-white p-5">
            <div className="mb-1 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#E9F0EB] text-2xl" aria-hidden="true">🗺️</span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#4F795B]">Panduan kota</p>
                  <h1 className="mt-1 text-xl font-extrabold tracking-[-0.04em] text-[#1E2420]">Wisata Solo</h1>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Tutup panel daftar wisata"
                className="grid h-9 w-9 place-items-center rounded-xl text-[#5C6660] transition hover:bg-[#F4F5F4] hover:text-[#1E2420]"
              >
                <CloseIcon />
              </button>
            </div>
            <p className="mt-2 max-w-[290px] text-[13px] leading-relaxed text-[#5C6660]">
              Temukan tempat menarik, cerita, dan sudut terbaik di Kota Solo.
            </p>

            <label className="relative mt-4 flex h-12 items-center rounded-xl border border-[#E2E5E3] bg-white text-[#718078] shadow-sm transition focus-within:border-[#4F795B] focus-within:ring-4 focus-within:ring-[#4F795B]/10">
              <span className="absolute left-3.5"><SearchIcon /></span>
              <input
                type="search"
                placeholder="Cari tempat wisata..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-full min-w-0 flex-1 bg-transparent py-2.5 pl-10 pr-4 text-sm text-[#1E2420] outline-none placeholder:text-[#98A19B]"
                aria-label="Cari tempat wisata"
              />
            </label>
          </header>

          <section className="border-b border-[#E2E5E3] bg-[#F4F5F4] px-5 py-3.5" aria-label="Filter kategori">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5C6660]">Kategori</h2>
              <span className="text-[11px] font-medium text-[#87918A]">Pilih untuk menyaring</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveKategori(null)}
                className={`rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition ${!activeKategori ? "border-[#4F795B] bg-[#4F795B] text-white shadow-sm" : "border-[#E2E5E3] bg-white text-[#5C6660] hover:border-[#B8C8BC] hover:bg-[#E9F0EB]"}`}
              >
                Semua <span className={!activeKategori ? "text-white/75" : "text-[#87918A]"}>({wisataSolo.length})</span>
              </button>
              {Object.entries(kategoriConfig).map(([key, config]) => {
                const count = wisataSolo.filter((s) => s.kategori === key).length;
                const active = activeKategori === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveKategori(active ? null : key)}
                    className={`rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition ${active ? "border-[#4F795B] bg-[#4F795B] text-white shadow-sm" : "border-[#E2E5E3] bg-white text-[#5C6660] hover:border-[#B8C8BC] hover:bg-[#E9F0EB]"}`}
                  >
                    <span aria-hidden="true">{categoryIcons[key as WisataSpot["kategori"]]} </span>{config.label} <span className={active ? "text-white/75" : "text-[#87918A]"}>({count})</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="flex-1 overflow-y-auto p-4" aria-label="Daftar tempat wisata">
            {filteredSpots.length === 0 ? (
              <div className="grid min-h-48 place-content-center justify-items-center gap-2 text-center text-[#7D8881]">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#4F795B]"><SearchIcon /></span>
                <p className="text-sm font-semibold text-[#1E2420]">Belum ada tempat yang cocok</p>
                <p className="text-xs">Coba kata kunci atau kategori lain.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredSpots.map((spot) => {
                  const selected = selectedSpot?.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => handleSpotClick(spot)}
                      aria-pressed={selected}
                      className={`group w-full rounded-xl border p-4 text-left shadow-sm transition duration-200 hover:-translate-y-px hover:shadow-md ${selected ? "border-[#B9CCBE] bg-[#E9F0EB] ring-1 ring-[#4F795B]/10" : "border-[#E2E5E3] bg-white hover:border-[#C9D6CC] hover:bg-[#FCFDFC]"}`}
                    >
                      <div className="flex items-start gap-3">
                        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-[25px] transition ${selected ? "bg-white" : "bg-[#F4F5F4] group-hover:bg-[#E9F0EB]"}`} aria-hidden="true">{categoryIcons[spot.kategori]}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[13px] font-bold leading-relaxed text-[#1E2420]">{spot.nama}</span>
                          <span className="mt-1.5 block line-clamp-2 text-[11px] leading-relaxed text-[#68736C]">{spot.deskripsi}</span>
                          <span className="mt-3 inline-flex rounded-full bg-[#E9F0EB] px-2.5 py-1 text-[10px] font-semibold text-[#3D6147]">
                            {categoryIcons[spot.kategori]} {kategoriConfig[spot.kategori].label}
                          </span>
                        </span>
                        <span className="mt-1 text-[#A3ADA6] transition group-hover:translate-x-0.5 group-hover:text-[#4F795B]" aria-hidden="true">›</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          <footer className="border-t border-[#E2E5E3] bg-white px-5 py-3.5 space-y-3">
            <p className="text-center text-[11px] font-medium text-[#7D8881]">
              Menampilkan <span className="font-bold text-[#3D6147]">{filteredSpots.length}</span> dari {wisataSolo.length} tempat wisata
            </p>
            <a
              href="/usulan"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#4F795B] py-2.5 text-xs font-bold text-white transition hover:bg-[#3D6147]"
            >
              <span></span> Usulkan Wisata
            </a>
          </footer>
        </div>
      </aside>

      {!sidebarOpen && (
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Buka daftar wisata"
          className="absolute left-4 top-4 z-[1000] grid h-12 w-12 place-items-center rounded-2xl border border-[#E2E5E3] bg-white text-xl text-[#3D6147] shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
        >
          ☰
        </button>
      )}

      {/* Map */}
      <div className="h-full w-full">
        <MapContainer
          center={[-7.5755, 110.8254]}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
          zoomControl={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <FlyToLocation center={flyTo} />

          {filteredSpots.map((spot) => (
            <Marker
              key={spot.id}
              position={[spot.lat, spot.lng]}
              icon={markerIcons.get(spot.id)!}
              eventHandlers={{ click: () => handleSpotClick(spot, false) }}
            >
              <Popup maxWidth={300} className="custom-popup">
                <div className="p-1">
                  <div className="relative mb-2.5 h-28 w-full overflow-hidden rounded-xl bg-[#E9F0EB]">
                    <img
                      src={spot.foto ?? "/images/placeholder.svg"}
                      alt={spot.nama}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="mb-2 flex items-center gap-2">
                    <span
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#E9F0EB] text-lg"
                      aria-hidden="true"
                    >
                      {categoryIcons[spot.kategori]}
                    </span>
                    <h3 className="text-[14px] font-bold leading-tight text-[#1E2420]">
                      {spot.nama}
                    </h3>
                  </div>
                  <p className="mb-3 text-[12px] leading-relaxed text-[#5C6660]">
                    {spot.deskripsi}
                  </p>
                  <div className="space-y-1.5 border-t border-[#E2E5E3] pt-2.5 text-[11px] leading-relaxed text-[#5C6660]">
                    <p className="flex items-start gap-1.5">
                      <span aria-hidden="true">📍</span>
                      <span>{spot.alamat}</span>
                    </p>
                    {spot.jam_buka && (
                      <p className="flex items-start gap-1.5">
                        <span aria-hidden="true">🕐</span>
                        <span>{spot.jam_buka}</span>
                      </p>
                    )}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {/* <a
                      href={`https://www.google.com/maps?q=${spot.lat},${spot.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F795B] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#3D6147]"
                    >
                      Google Maps
                    </a> */}
                    <Link
                      href={`/wisata/${spot.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#E9F0EB] px-3 py-1.5 text-xs font-bold text-[#3D6147] transition hover:bg-[#d8e5dc]"
                    >
                      Detail Wisata
                    </Link>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Selected spot detail */}
      {selectedSpot && (
        <section className="absolute bottom-5 left-4 right-4 z-[1000] mx-auto w-auto max-w-[540px] rounded-2xl border border-[#E2E5E3] bg-white p-5 shadow-[0_16px_48px_rgba(30,36,32,0.18)] sm:bottom-7" aria-label={`Detail ${selectedSpot.nama}`}>
          <button
            type="button"
            onClick={() => setSelectedSpot(null)}
            aria-label="Tutup detail tempat"
            className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-lg text-[#7D8881] transition hover:bg-[#F4F5F4] hover:text-[#1E2420]"
          >
            <CloseIcon />
          </button>
          <div className="flex items-start gap-3.5 pr-8">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#E9F0EB] text-[27px]" aria-hidden="true">{categoryIcons[selectedSpot.kategori]}</span>
            <div className="min-w-0 pt-0.5">
              <h2 className="text-[16px] font-extrabold leading-relaxed tracking-[-0.025em] text-[#1E2420] sm:text-lg">{selectedSpot.nama}</h2>
              <span className="mt-1.5 inline-flex rounded-full bg-[#E9F0EB] px-2.5 py-1 text-[10px] font-semibold text-[#3D6147]">
                {categoryIcons[selectedSpot.kategori]} {kategoriConfig[selectedSpot.kategori].label}
              </span>
            </div>
          </div>
          <p className="mt-3 text-[12px] leading-relaxed text-[#5C6660]">{selectedSpot.deskripsi}</p>
          <div className="mt-3 space-y-2 text-[11px] leading-relaxed text-[#5C6660]">
            <p className="flex items-start gap-2"><span className="mt-px" aria-hidden="true">📍</span><span>{selectedSpot.alamat}</span></p>
            {selectedSpot.jam_buka && <p className="flex items-start gap-2"><span className="mt-px" aria-hidden="true">🕐</span><span>{selectedSpot.jam_buka}</span></p>}
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              href={`https://www.google.com/maps?q=${selectedSpot.lat},${selectedSpot.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[#4F795B] px-4 py-2.5 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#3D6147] focus-visible:outline-white"
            >
              Buka di Google Maps
            </a>
            <Link
              href={`/wisata/${selectedSpot.id}`}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[#E9F0EB] px-4 py-2.5 text-[12px] font-bold text-[#3D6147] transition hover:bg-[#d8e5dc]"
            >
              Detail Wisata
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}
