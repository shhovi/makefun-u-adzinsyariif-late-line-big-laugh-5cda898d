import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Kalimat alasan yang menjadi isi entry. Teks ini memang sengaja
// ditulis apa adanya di sini supaya program tinggal memeriksanya
// lalu menyimpannya ke berkas keluaran tanpa mengubah satu huruf pun.
const kalimatAlasan =
  "Sorry I'm late: the office elevator stopped at every floor to campaign, trapping me as its only voter.";

// Folder tujuan dibaca dari lingkungan kerja. Bila variabelnya
// kosong atau tidak dipasang, program memakai folder bawaan /output
// sesuai ketentuan tugas, bukan folder tempat program dijalankan.
function tentukanFolderTujuan(): string {
  const dariLingkungan = process.env.MAKEFUN_OUTPUT_DIR;
  if (typeof dariLingkungan === "string" && dariLingkungan.trim() !== "") {
    return dariLingkungan;
  }
  return "/output";
}

// Pemeriksaan dikumpulkan sebagai daftar masalah supaya semua
// kegagalan bisa dilaporkan sekaligus, bukan berhenti di yang pertama.
// Aturannya sederhana: panjang wajar, hanya satu baris, dan tidak ada
// spasi menggantung di ujung awal maupun ujung akhir kalimat.
function kumpulkanMasalah(teks: string): string[] {
  const daftar: string[] = [];

  if (teks.length < 1 || teks.length > 140) {
    daftar.push(`panjang ${teks.length} di luar rentang 1-140 karakter`);
  }
  if (teks.includes("\n") || teks.includes("\r")) {
    daftar.push("teks mengandung baris baru sehingga tidak lagi satu baris");
  }
  if (teks.startsWith(" ") || teks.endsWith(" ")) {
    daftar.push("ada spasi di awal atau di akhir kalimat");
  }
  if (teks.includes("\t")) {
    daftar.push("teks mengandung tab yang tidak diperlukan");
  }

  return daftar;
}

// Alur utama: periksa dulu, baru tulis. Urutan ini penting agar
// berkas keluaran tidak pernah berisi kalimat yang belum lolos aturan.
// Kode keluar nol berarti semuanya beres; selain itu program gagal.
function jalankan(): void {
  const masalah = kumpulkanMasalah(kalimatAlasan);
  if (masalah.length > 0) {
    for (const butir of masalah) {
      console.error(`gagal: ${butir}`);
    }
    process.exit(1);
  }

  const folder = tentukanFolderTujuan();
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "entry.txt"), `${kalimatAlasan}\n`, "utf8");
}

jalankan();
