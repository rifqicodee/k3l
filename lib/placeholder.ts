/* ============================================================
 * Placeholder foto tim (Tentang Kami)
 * Membuat avatar SVG dari inisial nama, dipakai saat `member.image`
 * belum diisi. Tidak perlu file gambar apa pun.
 * ============================================================ */

/** Ambil 1–2 inisial dari nama, abaikan sapaan umum (Muh., M., dll). */
export function getInitials(name: string): string {
  const parts = name
    .replace(/[^\p{L}\s.]/gu, "")
    .split(/\s+/)
    .filter(Boolean);
  const skip = /^(muh\.?|muhammad|m\.?|moh\.?|mohammad)$/i;
  const words = parts.filter((word) => !skip.test(word));
  const source = words.length ? words : parts;
  const initials = source
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
  return initials || "?";
}

function toDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** Placeholder besar untuk area foto kartu (rasio 4:5). */
export function photoPlaceholder(name: string): string {
  const initials = getInitials(name);
  return toDataUri(`<svg xmlns="http://www.w3.org/2000/svg" width="680" height="850" viewBox="0 0 680 850">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#eef0e2"/>
      <stop offset="1" stop-color="#cdd6bd"/>
    </linearGradient>
    <linearGradient id="ring" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5f8a3f"/>
      <stop offset="1" stop-color="#3d5f2a"/>
    </linearGradient>
  </defs>
  <rect width="680" height="850" fill="url(#bg)"/>
  <circle cx="340" cy="340" r="150" fill="url(#ring)"/>
  <text x="340" y="392" font-family="Segoe UI, Arial, sans-serif" font-size="126" font-weight="700" fill="#ffffff" text-anchor="middle" letter-spacing="2">${initials}</text>
  <text x="340" y="558" font-family="Segoe UI, Arial, sans-serif" font-size="27" font-weight="600" fill="#4a7233" text-anchor="middle">Foto menyusul</text>
  <text x="340" y="594" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#6b7a5c" text-anchor="middle">Isi lewat field image di content.ts</text>
</svg>`);
}

/** Placeholder kecil untuk avatar mini di footer kartu. */
export function avatarPlaceholder(name: string): string {
  const initials = getInitials(name);
  return toDataUri(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
  <rect width="96" height="96" fill="#4a7233"/>
  <text x="48" y="60" font-family="Segoe UI, Arial, sans-serif" font-size="36" font-weight="700" fill="#ffffff" text-anchor="middle">${initials}</text>
</svg>`);
}
