# Cara menaruh lagu & foto (assets)

Folder wajib sesuai kode:

- `assets/music/`  → file musik untuk autoplay di `<audio id="bgMusic">`
- `assets/images/` → file foto gallery untuk `photo1.jpg` s/d `photo9.jpg`

## 1) Tambah lagu

Buat folder:
- `assets/music/`

Letakkan file musik dengan nama yang sama persis:
- `assets/music/music.mp3`
- (opsional) `assets/music/music.ogg`

Contoh:
- `music.mp3` (wajib jika tidak pakai ogg)

Kalau file tidak ada, UI tetap jalan, tapi audio tidak akan berbunyi sampai file tersedia.

## 2) Tambah foto gallery

Buat folder:
- `assets/images/`

Letakkan 9 foto dengan nama yang sama persis:
- `assets/images/photo1.jpg`
- `assets/images/photo2.jpg`
- `assets/images/photo3.jpg`
- `assets/images/photo4.jpg`
- `assets/images/photo5.jpg`
- `assets/images/photo6.jpg`
- `assets/images/photo7.jpg`
- `assets/images/photo8.jpg`
- `assets/images/photo9.jpg`

Tips ukuran agar cepat:
- lebar 900–1600px sudah cukup
- kompres ke kualitas ~70–85%

Kalau file belum ada, lightbox akan memakai placeholder SVG (jadi tidak crash).

## 3) Opsional: ganti teks/tema

- Tanggal countdown: ubah `ANNIVERSARY_DATE` di `script.js`

## 4) Struktur yang disarankan

```
web/
  index.html
  style.css
  script.js
  assets/
    images/
      photo1.jpg
      ...
      photo9.jpg
    music/
      music.mp3
      music.ogg
    icons/
      (boleh kosong)
```

