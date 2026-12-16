/**
 * MAKLUMAT SYARIKAT — EDIT DI SINI SAHAJA.
 * Nilai dalam [KURUNGAN SIKU] ialah placeholder: ganti dengan maklumat rasmi sebelum render akhir.
 * Jangan masukkan harga, tarikh, jarak hotel atau jaminan perkhidmatan yang belum disahkan.
 */
export const company = {
  name: "DARUL MUBARAK",
  nameLine2: "TRAVEL & TOURS",
  tagline: "Realisasikan Impian Menjadi Tetamu Allah.",
  cta: "HUBUNGI KAMI UNTUK TEMPAHAN UMRAH",
  // No. WhatsApp seperti tertera pada poster rasmi Ramadan 2027 syarikat — sahkan sebelum diterbitkan.
  whatsapp: "016-524 7001",
  whatsapp2: "016-524 3001",
  website: "[LAMAN WEB]",
  licence: "[NO. LESEN MOTAC]",
  ssm: "[NO. SYARIKAT]",
  // Letakkan logo rasmi (PNG lutsinar) di public/brand/logo.png dan tukar kepada true.
  hasLogo: false,
  logoFile: "brand/logo.png",
};

/** Fail audio pilihan dalam public/audio. Tetapkan null jika tiada. */
export const audio = {
  voiceover: null as string | null, // cth. "audio/voiceover_60s.wav"
  music: null as string | null, // cth. "audio/music_bed.wav" (atau versi tanpa alat muzik)
  ambience: null as string | null, // cth. "audio/ambience.wav"
  musicVolume: 0.18,
  ambienceVolume: 0.25,
};

/** Tunjuk sari kata suara latar (disyorkan: kebanyakan penonton menonton tanpa bunyi). */
export const showSubtitles = true;
