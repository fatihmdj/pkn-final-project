"use client";

import { useState } from "react";
import { addUsulan, UsulanWisata } from "@/lib/usulan";

const KATEGORI_OPTIONS: { value: UsulanWisata["kategori"]; label: string; icon: string }[] = [
  { value: "sejarah", label: "Sejarah & Heritage", icon: "🏛️" },
  { value: "alam", label: "Alam & Taman", icon: "🌳" },
  { value: "budaya", label: "Budaya & Seni", icon: "🎨" },
  { value: "kuliner", label: "Kuliner", icon: "🍜" },
  { value: "religi", label: "Tempat Ibadah", icon: "🕌" },
  { value: "belanja", label: "Belanja", icon: "🛍️" },
];

type FormState = {
  nama: string;
  kategori: UsulanWisata["kategori"];
  deskripsi: string;
  alamat: string;
  jam_buka: string;
  lat: string;
  lng: string;
  namaPengusul: string;
  kontak: string;
};

const INITIAL: FormState = {
  nama: "",
  kategori: "sejarah",
  deskripsi: "",
  alamat: "",
  jam_buka: "",
  lat: "",
  lng: "",
  namaPengusul: "",
  kontak: "",
};

export default function UsulanPage() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  function set(key: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): boolean {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.nama.trim()) e.nama = "Nama wisata wajib diisi.";
    if (!form.deskripsi.trim()) e.deskripsi = "Deskripsi wajib diisi.";
    if (!form.alamat.trim()) e.alamat = "Alamat wajib diisi.";
    if (!form.namaPengusul.trim()) e.namaPengusul = "Nama pengusul wajib diisi.";
    if (form.lat && isNaN(Number(form.lat))) e.lat = "Latitude harus berupa angka.";
    if (form.lng && isNaN(Number(form.lng))) e.lng = "Longitude harus berupa angka.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    addUsulan(form);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F4F5F4] p-6">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#E9F0EB] text-5xl">
            ✅
          </div>
          <h1 className="text-2xl font-extrabold text-[#1E2420]">Usulan Terkirim!</h1>
          <p className="text-[#5C6660] leading-relaxed">
            Makasih udah berbagi, <strong className="text-[#1E2420]">{form.namaPengusul}</strong>!
            Usulan wisata <strong className="text-[#1E2420]">{form.nama}</strong> akan kami
            tinjau dan pertimbangkan untuk ditambahkan ke peta.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row justify-center">
            <a
              href="/"
              className="rounded-xl bg-[#4F795B] px-6 py-3 text-sm font-bold text-white hover:bg-[#3D6147] transition"
            >
              ← Kembali ke Peta
            </a>
            <button
              onClick={() => { setForm(INITIAL); setSubmitted(false); }}
              className="rounded-xl border border-[#4F795B] px-6 py-3 text-sm font-bold text-[#4F795B] hover:bg-[#E9F0EB] transition"
            >
              + Usulkan Lagi
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F5F4] px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-2xl space-y-6">
        {/* Header */}
        <div className="flex items-start gap-3">
          <a
            href="/"
            className="mt-1 inline-flex items-center gap-1 rounded-xl bg-[#E9F0EB] px-3 py-1.5 text-xs font-semibold text-[#3D6147] hover:bg-[#d8e5dc] transition"
          >
            ← Peta
          </a>
          <div>
            <h1 className="text-2xl font-extrabold text-[#1E2420] sm:text-3xl">
              Usulkan Wisata
            </h1>
            <p className="mt-1 text-sm text-[#5C6660]">
              Tahu tempat wisata keren di Solo yang belum ada di peta? Yuk bagikan ke kami!
              Kami akan tinjau dan pertimbangkan untuk ditambahkan.
            </p>
          </div>
        </div>

        {/* Info banner */}
        <div className="flex items-start gap-3 rounded-2xl bg-[#E9F0EB] p-4 text-sm text-[#3D6147]">
          <span className="text-lg">💡</span>
          <span>
            Buat dapetin koordinat, buka Google Maps → cari lokasinya → klik lokasi → salin
            angka koordinat yang muncul di bawah.
          </span>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-3xl border border-[#E2E5E3] bg-white shadow-sm"
        >
          <div className="space-y-6 p-6 sm:p-8">
            {/* Nama Wisata */}
            <Field label="Nama Tempat Wisata" required error={errors.nama}>
              <input
                type="text"
                placeholder="cth. Warung Kopi Pak Bejo"
                value={form.nama}
                onChange={(e) => set("nama", e.target.value)}
                className={inputCls(errors.nama)}
              />
            </Field>

            {/* Kategori */}
            <Field label="Kategori" required>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {KATEGORI_OPTIONS.map((k) => (
                  <button
                    key={k.value}
                    type="button"
                    onClick={() => set("kategori", k.value)}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition ${form.kategori === k.value
                      ? "border-[#4F795B] bg-[#E9F0EB] text-[#3D6147]"
                      : "border-[#E2E5E3] text-[#5C6660] hover:border-[#4F795B] hover:bg-[#F4F5F4]"
                      }`}
                  >
                    <span>{k.icon}</span>
                    <span>{k.label}</span>
                  </button>
                ))}
              </div>
            </Field>

            {/* Deskripsi */}
            <Field label="Deskripsi Singkat" required error={errors.deskripsi}>
              <textarea
                rows={3}
                placeholder="Ceritain singkat tentang tempat ini — apa yang menarik, kenapa wajib dikunjungi..."
                value={form.deskripsi}
                onChange={(e) => set("deskripsi", e.target.value)}
                className={inputCls(errors.deskripsi)}
              />
            </Field>

            {/* Alamat */}
            <Field label="Alamat Lengkap" required error={errors.alamat}>
              <input
                type="text"
                placeholder="cth. Jl. Slamet Riyadi No.10, Sriwedari, Solo"
                value={form.alamat}
                onChange={(e) => set("alamat", e.target.value)}
                className={inputCls(errors.alamat)}
              />
            </Field>

            {/* Jam Buka */}
            <Field label="Jam Operasional" hint="Opsional">
              <input
                type="text"
                placeholder="cth. 08:00 - 17:00 (Setiap Hari)"
                value={form.jam_buka}
                onChange={(e) => set("jam_buka", e.target.value)}
                className={inputCls()}
              />
            </Field>

            {/* Koordinat */}
            <div>
              <p className="mb-2 text-sm font-semibold text-[#1E2420]">
                Koordinat GPS{" "}
                <span className="font-normal text-[#5C6660]">(opsional tapi sangat membantu)</span>
              </p>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Latitude" error={errors.lat}>
                  <input
                    type="text"
                    placeholder="cth. -7.5679"
                    value={form.lat}
                    onChange={(e) => set("lat", e.target.value)}
                    className={inputCls(errors.lat)}
                  />
                </Field>
                <Field label="Longitude" error={errors.lng}>
                  <input
                    type="text"
                    placeholder="cth. 110.8243"
                    value={form.lng}
                    onChange={(e) => set("lng", e.target.value)}
                    className={inputCls(errors.lng)}
                  />
                </Field>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-[#E2E5E3]" />

            {/* Pengusul */}
            <p className="text-sm font-bold text-[#1E2420]">Identitas Pengusul</p>

            <Field label="Nama Kamu" required error={errors.namaPengusul}>
              <input
                type="text"
                placeholder="cth. Budi Santoso"
                value={form.namaPengusul}
                onChange={(e) => set("namaPengusul", e.target.value)}
                className={inputCls(errors.namaPengusul)}
              />
            </Field>

            <Field
              label="No. HP / Email"
              hint="Opsional — kalau kami perlu info tambahan"
            >
              <input
                type="text"
                placeholder="cth. 0812-3456-7890 atau budi@email.com"
                value={form.kontak}
                onChange={(e) => set("kontak", e.target.value)}
                className={inputCls()}
              />
            </Field>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between gap-4 border-t border-[#E2E5E3] bg-[#F9FAF9] px-6 py-4 sm:px-8">
            <p className="text-xs text-[#5C6660]">
              Data kamu hanya digunakan untuk keperluan peta wisata Solo.
            </p>
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-[#4F795B] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#3D6147]"
            >
              Kirim Usulan
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

function inputCls(error?: string) {
  return `w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#1E2420] placeholder:text-[#AAAAAA] outline-none transition focus:ring-2 ${error
    ? "border-red-400 bg-red-50 focus:ring-red-200"
    : "border-[#E2E5E3] bg-[#F9FAF9] focus:border-[#4F795B] focus:ring-[#C8DDD0] focus:bg-white"
    }`;
}

function Field({
  label,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="flex items-center gap-1.5 text-sm font-semibold text-[#1E2420]">
        {label}
        {required && <span className="text-red-500">*</span>}
        {hint && <span className="font-normal text-[#5C6660]">({hint})</span>}
      </label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
