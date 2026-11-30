"use client";

import { useEffect, useState, useCallback } from "react";
import {
  getUsulan,
  updateStatusUsulan,
  deleteUsulan,
  UsulanWisata,
  StatusUsulan,
} from "@/lib/usulan";

const STATUS_CONFIG: Record<
  StatusUsulan,
  { label: string; color: string; bg: string }
> = {
  menunggu: { label: "Menunggu", color: "#b45309", bg: "#fef3c7" },
  disetujui: { label: "Disetujui", color: "#15803d", bg: "#dcfce7" },
  ditolak: { label: "Ditolak", color: "#b91c1c", bg: "#fee2e2" },
};

const KATEGORI_ICON: Record<string, string> = {
  sejarah: "🏛️",
  alam: "🌳",
  budaya: "🎨",
  kuliner: "🍜",
  religi: "🕌",
  belanja: "🛍️",
};

export default function AdminUsulanPage() {
  const [data, setData] = useState<UsulanWisata[]>([]);
  const [filter, setFilter] = useState<StatusUsulan | "semua">("semua");
  const [catatan, setCatatan] = useState<Record<string, string>>({});
  const [expanded, setExpanded] = useState<string | null>(null);

  const reload = useCallback(() => setData(getUsulan()), []);
  useEffect(() => { reload(); }, [reload]);

  const filtered = filter === "semua" ? data : data.filter((u) => u.status === filter);

  function handleStatus(id: string, status: StatusUsulan) {
    updateStatusUsulan(id, status, catatan[id]);
    reload();
  }

  function handleDelete(id: string) {
    if (confirm("Hapus usulan ini secara permanen?")) {
      deleteUsulan(id);
      reload();
    }
  }

  const counts = {
    semua: data.length,
    menunggu: data.filter((u) => u.status === "menunggu").length,
    disetujui: data.filter((u) => u.status === "disetujui").length,
    ditolak: data.filter((u) => u.status === "ditolak").length,
  };

  return (
    <main className="min-h-screen bg-[#F4F5F4] px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-[#1E2420] sm:text-3xl">
              🛠️ Panel Review Usulan
            </h1>
            <p className="mt-1 text-sm text-[#5C6660]">
              Tinjau dan kelola usulan wisata dari warga lokal
            </p>
          </div>
          <a
            href="/"
            className="rounded-xl bg-[#E9F0EB] px-4 py-2 text-sm font-semibold text-[#3D6147] hover:bg-[#d8e5dc] transition"
          >
            ← Kembali ke Peta
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {(["semua", "menunggu", "disetujui", "ditolak"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`rounded-2xl border p-4 text-left transition ${
                filter === s
                  ? "border-[#4F795B] bg-[#E9F0EB]"
                  : "border-[#E2E5E3] bg-white hover:border-[#4F795B]"
              }`}
            >
              <p className="text-2xl font-extrabold text-[#1E2420]">{counts[s]}</p>
              <p className="mt-0.5 text-xs capitalize text-[#5C6660]">
                {s === "semua" ? "Total Usulan" : STATUS_CONFIG[s as StatusUsulan].label}
              </p>
            </button>
          ))}
        </div>

        {/* List */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-[#E2E5E3] bg-white p-12 text-center">
            <p className="text-4xl">📭</p>
            <p className="mt-3 font-semibold text-[#1E2420]">Belum ada usulan</p>
            <p className="text-sm text-[#5C6660]">
              {filter === "semua"
                ? "Usulan dari warga akan muncul di sini."
                : `Tidak ada usulan dengan status "${filter}".`}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((u) => {
              const st = STATUS_CONFIG[u.status];
              const isOpen = expanded === u.id;
              return (
                <div
                  key={u.id}
                  className="overflow-hidden rounded-2xl border border-[#E2E5E3] bg-white shadow-sm"
                >
                  {/* Summary row */}
                  <button
                    className="flex w-full items-start gap-3 p-4 text-left hover:bg-[#F9FAF9] transition"
                    onClick={() => setExpanded(isOpen ? null : u.id)}
                  >
                    <span className="mt-0.5 text-2xl">{KATEGORI_ICON[u.kategori]}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-bold text-[#1E2420]">{u.nama}</p>
                        <span
                          className="rounded-full px-2 py-0.5 text-xs font-semibold"
                          style={{ color: st.color, backgroundColor: st.bg }}
                        >
                          {st.label}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-sm text-[#5C6660]">{u.alamat}</p>
                      <p className="mt-0.5 text-xs text-[#AAAAAA]">
                        Oleh {u.namaPengusul} •{" "}
                        {new Date(u.tanggalUsulan).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <span className="shrink-0 text-[#5C6660]">{isOpen ? "▲" : "▼"}</span>
                  </button>

                  {/* Detail panel */}
                  {isOpen && (
                    <div className="border-t border-[#E2E5E3] bg-[#F9FAF9] p-4 space-y-4">
                      {/* Info grid */}
                      <div className="grid gap-3 text-sm sm:grid-cols-2">
                        <Info label="Kategori">
                          {KATEGORI_ICON[u.kategori]} {u.kategori}
                        </Info>
                        <Info label="Jam Buka">{u.jam_buka || "—"}</Info>
                        <Info label="Koordinat">
                          {u.lat && u.lng ? (
                            <a
                              href={`https://www.google.com/maps?q=${u.lat},${u.lng}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#4F795B] underline"
                            >
                              {u.lat}, {u.lng} ↗
                            </a>
                          ) : (
                            "Tidak disediakan"
                          )}
                        </Info>
                        <Info label="Kontak">{u.kontak || "—"}</Info>
                      </div>

                      <Info label="Deskripsi">
                        <p className="mt-1 leading-relaxed text-[#3D3D3D]">
                          {u.deskripsi}
                        </p>
                      </Info>

                      {u.catatanAdmin && (
                        <Info label="Catatan Admin">
                          <p className="mt-1 text-[#3D3D3D]">{u.catatanAdmin}</p>
                        </Info>
                      )}

                      {/* Catatan admin input */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#1E2420]">
                          Catatan Admin (opsional)
                        </label>
                        <textarea
                          rows={2}
                          placeholder="Tambah catatan sebelum approve/tolak..."
                          value={catatan[u.id] ?? u.catatanAdmin ?? ""}
                          onChange={(e) =>
                            setCatatan((c) => ({ ...c, [u.id]: e.target.value }))
                          }
                          className="w-full rounded-xl border border-[#E2E5E3] bg-white px-3 py-2 text-sm text-[#1E2420] outline-none focus:border-[#4F795B] focus:ring-2 focus:ring-[#C8DDD0]"
                        />
                      </div>

                      {/* Action buttons */}
                      <div className="flex flex-wrap gap-2">
                        {u.status !== "disetujui" && (
                          <button
                            onClick={() => handleStatus(u.id, "disetujui")}
                            className="rounded-xl bg-[#15803d] px-4 py-2 text-sm font-bold text-white hover:bg-[#166534] transition"
                          >
                            ✅ Setujui
                          </button>
                        )}
                        {u.status !== "ditolak" && (
                          <button
                            onClick={() => handleStatus(u.id, "ditolak")}
                            className="rounded-xl bg-[#b91c1c] px-4 py-2 text-sm font-bold text-white hover:bg-[#991b1b] transition"
                          >
                            ❌ Tolak
                          </button>
                        )}
                        {u.status !== "menunggu" && (
                          <button
                            onClick={() => handleStatus(u.id, "menunggu")}
                            className="rounded-xl border border-[#E2E5E3] px-4 py-2 text-sm font-semibold text-[#5C6660] hover:bg-[#F4F5F4] transition"
                          >
                            🔄 Reset ke Menunggu
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(u.id)}
                          className="ml-auto rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-500 hover:bg-red-50 transition"
                        >
                          🗑️ Hapus
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

function Info({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-[#AAAAAA]">{label}</p>
      <div className="mt-0.5 text-sm text-[#1E2420]">{children}</div>
    </div>
  );
}
