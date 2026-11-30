export type StatusUsulan = "menunggu" | "disetujui" | "ditolak";

export interface UsulanWisata {
  id: string;
  nama: string;
  kategori: "sejarah" | "alam" | "budaya" | "kuliner" | "religi" | "belanja";
  deskripsi: string;
  alamat: string;
  jam_buka: string;
  lat: string;
  lng: string;
  namaPengusul: string;
  kontak: string;
  tanggalUsulan: string;
  status: StatusUsulan;
  catatanAdmin?: string;
}

const STORAGE_KEY = "wisata_solo_usulan";

export function getUsulan(): UsulanWisata[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UsulanWisata[]) : [];
  } catch {
    return [];
  }
}

export function saveUsulan(data: UsulanWisata[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function addUsulan(
  input: Omit<UsulanWisata, "id" | "tanggalUsulan" | "status" | "catatanAdmin">
): UsulanWisata {
  const existing = getUsulan();
  const baru: UsulanWisata = {
    ...input,
    id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    tanggalUsulan: new Date().toISOString(),
    status: "menunggu",
  };
  saveUsulan([...existing, baru]);
  return baru;
}

export function updateStatusUsulan(
  id: string,
  status: StatusUsulan,
  catatanAdmin?: string
): void {
  const existing = getUsulan();
  const updated = existing.map((u) =>
    u.id === id ? { ...u, status, catatanAdmin: catatanAdmin ?? u.catatanAdmin } : u
  );
  saveUsulan(updated);
}

export function deleteUsulan(id: string): void {
  const existing = getUsulan();
  saveUsulan(existing.filter((u) => u.id !== id));
}
