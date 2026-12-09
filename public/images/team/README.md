# Foto anggota tim — Tentang Kami

Letakkan foto anggota di folder ini, lalu isi field `image` pada array `TEAM`
di `lib/data/content.ts`.

## Langkah

1. Simpan foto dengan nama sesuai id anggota (disarankan rasio **4:5**, mis.
   `680 × 850 px`, format `.jpg` / `.png` / `.webp`):

   | id        | Nama                            | Contoh file          |
   | --------- | ------------------------------- | -------------------- |
   | member-1  | Muh. Fadlan Kamil               | `member-1.jpg`       |
   | member-2  | M. Rifqi Aziz                   | `member-2.jpg`       |
   | member-3  | Angelina Florensia Kristianti   | `member-3.jpg`       |
   | member-4  | Farhatun Nisa                   | `member-4.jpg`       |
   | member-5  | Aulia Silviana Puspita Ningrum  | `member-5.jpg`       |

2. Buka `lib/data/content.ts`, isi `image` pada anggota terkait:

   ```ts
   {
     id: "member-1",
     name: "Muh. Fadlan Kamil",
     nim: "263107040035",
     role: "Mahasiswa Teknologi Informasi",
     bio: "",
     image: "/images/team/member-1.jpg",
   }
   ```

3. Simpan. Kartu otomatis memakai foto tersebut.

Jika `image` dibiarkan kosong (`""`), kartu menampilkan placeholder inisial
dengan tulisan **"Foto menyusul"** — jadi tidak ada gambar rusak.
