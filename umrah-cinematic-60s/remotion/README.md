# Projek Remotion — Video Sinematik Umrah Darul Mubarak (9:16)

Komposisi: `DM-Umrah-60s`, `DM-Umrah-30s`, `DM-Umrah-15s`, `DM-Thumbnail` (still).

## Mula
```bash
npm install
npm run studio        # pratonton interaktif dalam pelayar
```

## Edit
| Apa | Fail |
|---|---|
| Nama syarikat, tagline, CTA, WhatsApp, lesen, logo | `src/config/company.ts` |
| Masa babak, klip, teks skrin, sari kata (60/30/15 s) | `src/config/storyboard.ts` |
| Warna & fon | `src/config/theme.ts` |
| Animasi tajuk & sari kata | `src/components/Typography.tsx` |
| Kad akhir jenama & CTA | `src/components/EndCard.tsx` |
| Gred warna & kilatan cahaya | `src/components/FilmGrade.tsx` |
| Motif geometri | `src/components/GeometricPattern.tsx` |

## Media
- `public/footage/` — klip sebenar DM (dipotong & diputar ke 9:16 daripada folder Drive: C0146, C0147, C0153).
- `public/ai-clips/` — letak klip AI/stok mengikut nama dalam `storyboard.ts`, kemudian `ready: true`.
- `public/audio/` — suara latar, muzik (atau versi tanpa alat muzik), ambien; tetapkan dalam `company.ts`.
- `public/brand/logo.png` — logo rasmi; `hasLogo: true`.
- `public/fonts/` — Cinzel & Montserrat (SIL OFL), dimuat secara tempatan.

## Render (selepas pratonton diluluskan)
```bash
npm run render        # out/DM_Umrah_60s_9x16.mp4
npm run render:30
npm run render:15
npm run still
```
Pratonton bingkai setiap babak: `preview/PREVIEW_BOARD.jpg`.
