import type { Kegiatan } from "./schema";

/** Slug halaman redaksi kegiatan: judul dipendekkan + tanggal agar unik. */
export function kegiatanSlug(k: Pick<Kegiatan, "title" | "date">): string {
  const words = k.title
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " dan ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean)
    .slice(0, 9)
    .join("-");
  return `${words || "kegiatan"}-${k.date.replace(/-/g, "")}`;
}

export function kegiatanHref(k: Pick<Kegiatan, "title" | "date">): string {
  return `/prodi/kegiatan/${kegiatanSlug(k)}`;
}

/** Isi halaman: artikel lengkap bila ada, kalau belum ada pakai ringkasannya. */
export function kegiatanText(k: Kegiatan): string {
  return (k.body?.trim() || k.summary || "").trim();
}

/** Nama situs sumber untuk baris "Sumber rujukan" (tanpa www). */
export function sourceHost(url?: string): string | null {
  if (!url || !/^https?:\/\//i.test(url)) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}
