import type { Cut } from "./types";

/**
 * PAPAN CERITA — semua masa dalam SAAT.
 * Klip "footage" = rakaman sebenar Darul Mubarak (folder Drive, Ogos 2023).
 * Klip "ai" = slot klip AI. Jana dengan prompt dalam KREATIF_LENGKAP.md §3,
 * letak dalam public/ai-clips/ dan tukar ready:true.
 */

const ai = (id: string, label: string, file: string) =>
  ({ kind: "ai", file: `ai-clips/${file}`, ready: false, label, promptRef: id }) as const;

export const cut60: Cut = {
  id: "60s",
  durationSec: 60,
  endCardAt: 54.5,
  flashes: [5, 12, 20, 32, 42, 52],
  shots: [
    { from: 0, dur: 5, media: ai("S1", "Subuh · jemaah melihat gambar Kaabah di tepi tingkap", "S1_tingkap_subuh.mp4"), zoom: "in" },
    { from: 5, dur: 3.5, media: ai("S2a", "Tangan pasangan warga emas memegang pasport", "S2a_pasport.mp4"), zoom: "in" },
    { from: 8.5, dur: 3.5, media: ai("S2b", "Pasangan warga emas tersenyum, bagasi siap", "S2b_bagasi.mp4"), pan: "right" },
    { from: 12, dur: 4, media: ai("S3a", "Tingkap pesawat · awan keemasan", "S3a_pesawat.mp4"), pan: "left" },
    { from: 16, dur: 4, media: ai("S3b", "Udara · Masjidil Haram & menara jam waktu senja", "S3b_makkah_udara.mp4"), zoom: "out" },
    { from: 20, dur: 6, media: ai("S4a", "Pandangan pertama Kaabah · jemaah menitis air mata", "S4a_kaabah_pertama.mp4"), zoom: "in" },
    { from: 26, dur: 6, media: ai("S4b", "Jemaah menadah tangan berdoa · Kaabah di latar", "S4b_doa.mp4"), zoom: "none" },
    { from: 32, dur: 4.5, media: ai("S5a", "Payung Masjid Nabawi terbuka · golden hour", "S5a_nabawi.mp4"), zoom: "out" },
    { from: 36.5, dur: 1.9, media: { kind: "footage", file: "footage/C0146.mp4", label: "Rakaman DM · jemaah berkumpul" }, zoom: "in" },
    { from: 38.4, dur: 3.6, media: { kind: "footage", file: "footage/C0147.mp4", label: "Rakaman DM · jemaah bersama" }, zoom: "in" },
    { from: 42, dur: 5, media: { kind: "footage", file: "footage/C0153.mp4", label: "Rakaman DM · jemaah dibantu" }, pan: "right" },
    { from: 47, dur: 5, media: { kind: "footage", file: "footage/C0147.mp4", startFrom: 4, label: "Rakaman DM · taklimat mutawwif" }, zoom: "in" },
    { from: 52, dur: 8, media: ai("S7", "Kaabah megah · syot udara perlahan", "S7_kaabah_akhir.mp4"), zoom: "out" },
  ],
  titles: [
    { from: 0.6, dur: 4.2, text: "Berapa lama lagi kita mahu menunggu?" },
    { from: 6.2, dur: 5.4, text: "Impian yang sekian lama disimpan…" },
    { from: 13.2, dur: 6.4, text: "Akhirnya, langkah menuju Baitullah." },
    { from: 27, dur: 4.8, text: "Di sini, air mata berbicara tanpa kata." },
    { from: 34, dur: 7.6, text: "Perjalanan yang mendekatkan hati kepada-Nya." },
    { from: 44.5, dur: 7.2, text: "Bersama anda, dalam setiap langkah ibadah." },
  ],
  subtitles: [
    { from: 0.4, dur: 3.4, text: "Dalam kesibukan mengejar dunia…" },
    { from: 4.2, dur: 6.6, text: "Pernahkah hati kita merindui sebuah perjalanan yang membawa kita lebih dekat kepada Allah?" },
    { from: 12.2, dur: 4.0, text: "Sebuah perjalanan yang bukan sekadar merentasi benua…" },
    { from: 16.6, dur: 3.6, text: "Tetapi perjalanan yang menyentuh lubuk jiwa." },
    { from: 21.5, dur: 5.5, text: "Di hadapan Baitullah, segala resah diluahkan dalam doa." },
    { from: 32.8, dur: 5.6, text: "Di bumi Madinah, kerinduan kepada Rasulullah SAW menyapa hati." },
    { from: 42.6, dur: 4.4, text: "Jangan biarkan impian itu terus menjadi angan-angan." },
    { from: 47.4, dur: 5.0, text: "Bersama Darul Mubarak Travel & Tours, mulakan langkah menuju Tanah Suci." },
    { from: 55.2, dur: 4.4, text: "Semoga kita dikurniakan rezeki menjadi tetamu Allah." },
  ],
};

export const cut30: Cut = {
  id: "30s",
  durationSec: 30,
  endCardAt: 24.5,
  flashes: [3, 11, 17],
  shots: [
    { from: 0, dur: 3, media: ai("S1", "Subuh · gambar Kaabah di tangan", "S1_tingkap_subuh.mp4"), zoom: "in" },
    { from: 3, dur: 4, media: ai("S4a", "Pandangan pertama Kaabah", "S4a_kaabah_pertama.mp4"), zoom: "in" },
    { from: 7, dur: 4, media: ai("S4b", "Jemaah berdoa", "S4b_doa.mp4"), zoom: "none" },
    { from: 11, dur: 3, media: ai("S5a", "Masjid Nabawi", "S5a_nabawi.mp4"), zoom: "out" },
    { from: 14, dur: 3, media: { kind: "footage", file: "footage/C0147.mp4", label: "Rakaman DM" }, zoom: "in" },
    { from: 17, dur: 4, media: { kind: "footage", file: "footage/C0153.mp4", label: "Rakaman DM" }, pan: "right" },
    { from: 21, dur: 9, media: ai("S7", "Kaabah megah", "S7_kaabah_akhir.mp4"), zoom: "out" },
  ],
  titles: [
    { from: 0.3, dur: 2.6, text: "Berapa lama lagi kita mahu menunggu?" },
    { from: 7.6, dur: 3.2, text: "Di sini, air mata berbicara tanpa kata." },
    { from: 17.4, dur: 3.4, text: "Bersama anda, dalam setiap langkah ibadah." },
  ],
  subtitles: [
    { from: 0.3, dur: 2.7, text: "Pernahkah hati kita merindui Baitullah?" },
    { from: 3.4, dur: 4.0, text: "Di hadapan Kaabah, segala resah diluahkan dalam doa." },
    { from: 11.2, dur: 3.4, text: "Di bumi Madinah, rindu kepada Rasulullah SAW menyapa hati." },
    { from: 15, dur: 2.6, text: "Jangan biarkan impian itu terus tertangguh." },
    { from: 17.8, dur: 4.2, text: "Bersama Darul Mubarak Travel & Tours, mulakan langkah menuju Tanah Suci." },
    { from: 25.5, dur: 4.0, text: "Semoga kita dijemput menjadi tetamu Allah." },
  ],
};

export const cut15: Cut = {
  id: "15s",
  durationSec: 15,
  endCardAt: 10,
  flashes: [3, 7.5],
  shots: [
    { from: 0, dur: 3, media: ai("S4b", "Jemaah berdoa di hadapan Kaabah", "S4b_doa.mp4"), zoom: "in" },
    { from: 3, dur: 4.5, media: ai("S4a", "Pandangan pertama Kaabah", "S4a_kaabah_pertama.mp4"), zoom: "in" },
    { from: 7.5, dur: 3, media: { kind: "footage", file: "footage/C0147.mp4", label: "Rakaman DM" }, zoom: "in" },
    { from: 10.5, dur: 4.5, media: ai("S7", "Kaabah megah", "S7_kaabah_akhir.mp4"), zoom: "out" },
  ],
  titles: [
    { from: 0.2, dur: 2.7, text: "Masih menyimpan niat ke Baitullah?" },
    { from: 3.4, dur: 3.8, text: "Jangan biarkan dunia menjadi alasan." },
  ],
  subtitles: [
    { from: 0.2, dur: 2.8, text: "Niat sudah lama disimpan…" },
    { from: 3.2, dur: 4.0, text: "Apabila Allah menjemput, jangan biarkan dunia menjadi alasan." },
    { from: 7.5, dur: 2.6, text: "Kami bersama anda dalam setiap langkah ibadah." },
  ],
};
