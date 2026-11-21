# Web Portofolio | Satriohaji Istyawan

Portofolio web interaktif dengan arah desain **Swiss Editorial Studio** yang diselaraskan langsung dengan palet potret studio (`#D91312` Signal Vermilion di atas latar arsip terang `#F5F5F3`), menggunakan font *self-hosted* (`Bricolage Grotesque`, `Geist`, `JetBrains Mono`) dan `Phosphor Icons` lokal tanpa ketergantungan eksternal.

## Sorotan Interaktif
1. **Hero Split Asimetris & Focus Lens**  
   Memasang foto potret Anda yang sudah dirapikan (*edge-to-edge crop*) dengan efek *pointer tilt* ringan serta tombol fokus cepat (`CRM`, `Reels`, `Data`) dan switcher bahasa `ID / EN` 1-klik.
2. **Web App CRM Reminder AHASS (`D:\Satt\123`)**  
   - **Tugas KPB:** Filter segmen & KPB, pencarian *real-time*, generator **Teks Booking** per baris, serta tombol **Kirim Antrean WA** yang mensimulasikan log batch *Fonnte Queue Worker* langkah demi langkah.
   - **Simulasi Retensi:** Kalkulator interaktif dengan *range slider* untuk memproyeksikan validitas WA (`48-65%`), jumlah batch antrean, penghematan jam kerja, dan estimasi *Unit Entry* (`12-17%`).
   - **Composer WA:** Editor template pesan langsung dengan sisipan token variabel (`{nama}`, `{nopol}`, `{tipe_motor}`, `{jenis_kpb}`, `{jatuh_tempo}`) dan *preview* seketika.
3. **Studio ARGON Screening Room (`D:\Satt\Konten IG`)**  
   Pemutar video vertikal 9:16 langsung di halaman (*in-page stage*) dengan kontrol *Play/Pause*, *Mute*, *Speed* (`1.0x / 1.25x / 1.5x`), *timeline scrubber*, perpindahan episode, serta tab **Pipeline & Karakter** (Nadia, Oli, Remotion, QA).
4. **Rekam Jejak & Filter Keahlian**  
   Klik kategori keahlian untuk menyorot pengalaman kerja, proyek Bitlabs, organisasi, pendidikan, dan sertifikasi yang relevan.

---

## Cara Membuka di Komputer (Lokal)

Jalankan server lokal di folder `D:\Satt\Backup HP\as\portfolio`:
```powershell
python -m http.server 8080
```
Lalu buka `http://localhost:8080` di browser (atau klik dua kali `index.html`).

## Cara Online-kan Gratis (Deploy)
Tarik (*drag & drop*) seluruh folder `portfolio` ke [app.netlify.com/drop](https://app.netlify.com/drop) atau unggah ke GitHub Pages / Vercel. Seluruh font, ikon, foto, CV PDF, dan 6 video sudah tersimpan mandiri (*self-hosted*) di folder `assets/`.
