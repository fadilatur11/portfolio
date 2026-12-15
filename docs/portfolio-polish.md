# Pemeriksaan portofolio Fadilatur Rokhman

15 Desember 2026 · Versi lokal · **PASS untuk cakupan pengujian di bawah**

## Arah desain

Rekruter dan calon klien perlu mengenali nama dan peran Fadilatur, meninjau pekerjaan, lalu menemukan CV atau alamat email. Identitas yang sudah disetujui memakai ruang gelap, huruf terang yang padat, dan orbit berwarna hangat. Nama memimpin pembuka. Saat pengunjung berpindah ke galeri, gambar aplikasi menjadi pusat perhatian. Bagian profil memberi ruang untuk membaca sebelum satu baris CV dan alamat kontak.

| Keputusan | Hasil dan bukti |
| --- | --- |
| Arah | PASS · Identitas kosmik dan permintaan gerak penuh menjadi dasar penyempurnaan. |
| Intensitas | PASS · ENERGY 3, RHYTHM 3, MOTION 3. Pengaturan desain memakai DESIGN_VARIANCE 8, MOTION_INTENSITY 9, VISUAL_DENSITY 4. |
| Ritme | PASS · Pembuka memenuhi layar, galeri bersanding dengan indeks, bio dibagi empat paragraf, CV cukup satu baris. |
| Fokus | PASS · Nama, pratinjau proyek, pengalaman, CV, dan email masing-masing mendapat giliran utama. |
| Ruang | PASS · Tepi kiri menyatukan bagian halaman. Jarak antarbab lebih lebar dari jarak antarparagraf. |
| Aksen | PASS · Oranye menandai aksi penting. Warna tombol utama mengikuti adegan yang dipilih. |
| Identitas | PASS · Potongan diagonal pada monogram FR diulang di akhir nama. |

## Hasil uji interaksi

Pengujian memakai Chrome dengan lebar 320 sampai 2560 piksel, termasuk simulasi sentuh, posisi mendatar, animasi penuh dan pengurangan gerak. Uji ini belum mencakup perangkat fisik, Safari atau Firefox.

| Kontrol | Hasil dan bukti |
| --- | --- |
| Skip to content | PASS · Tab dan Enter melewati navigasi. Tab berikutnya mencapai View selected work. |
| Menu | PASS · Enter membuka menu, Tab mencapai Home, Escape mengembalikan fokus. Memilih tautan atau mengetuk di luar menu menutupnya. |
| FR dan Home | PASS · Kembali ke pembuka. |
| Work dan View selected work | PASS · Keduanya menuju galeri dengan judul di bawah navigasi tetap. |
| About | PASS · Menu desktop dan HP mencapai profil. |
| Resume | PASS · Mengarah ke baris CV dan tetap aktif saat layar juga memuat bagian kontak. |
| Open PDF | PASS · Berkas CV lokal merespons HTTP 200 dengan penanda berkas PDF. |
| Let’s talk dan email | PASS · Bagian kontak aktif. Tujuan email sesuai dengan alamat di halaman. |
| GitHub dan LinkedIn | PASS · Tautan di pembuka dan kontak mengarah ke URL yang sama untuk tiap akun. Tujuan eksternal dan email diperiksa tanpa mengirim pesan atau menguji situs tujuan. |
| Sound off dan Sound on | PASS · Audio dimulai lewat klik dan dapat dimatikan kembali setelah berganti adegan. |
| Previous scene dan Next scene | PASS · Singularity, Blue Orbit dan Supernova tampil dengan urutan yang bisa diputar balik. |
| Featured | PASS · Olsera Backoffice, Javamifi, E-Koperasi, Medivac Asia, Disolonline dan Niveamen Topskor menampilkan gambar serta deskripsinya. |
| Archive | PASS · Rilis ID, Watyutink, Utakatiotak, Epaper Topskor, Lemeleh, Detik Brandstudio dan Oulu menampilkan gambar masing-masing. |
| Previous project dan Next project | PASS · Dapat melewati awal dan akhir koleksi. Tujuh ketukan berturut-turut berhenti pada satu gambar yang sesuai judul. |
| Indeks, keyboard dan sentuhan | PASS · Tombol arah, Home, End dan usap mendatar mengubah pilihan. Semua judul diperiksa pada lebar 320 dan 1440 piksel. |
| Try again | PASS · Permintaan gambar Javamifi sengaja diblokir satu kali. Tombol memuatnya kembali tanpa mengubah proyek. |
| Back to top | PASS · Halaman kembali ke posisi gulir nol. |

## Pemeriksaan desain dan implementasi

| Kode | Hasil dan bukti |
| --- | --- |
| R-01 | PASS · Lapisan gelap di atas gambar menjaga keterbacaan teks di depan orbit. |
| R-02 | PASS · Pemeriksaan teks antarmuka tidak menemukan tanda pisah panjang. |
| R-03 | PASS · Tidak ada gulir mendatar pada dokumen dalam 16 ukuran yang diuji. Indeks proyek HP bergulir dalam areanya sendiri. |
| R-04 | PASS · Logo sosial menunjukkan tujuan. Panah dan gelombang audio menunjukkan fungsi kontrol. |
| R-05 | PASS · Susunan halaman berubah mengikuti materi tiap bagian. Galeri memakai satu gambar aktif. |
| R-06 | PASS · Archivo yang dipadatkan menjaga nama tetap dua baris. IBM Plex Mono meratakan lebar angka indeks. |
| R-07 | PASS · Partikel mengikuti orbit dan bentuk di profil. Latar area baca tetap polos. |
| R-08 | PASS · Panah menunjukkan arah perpindahan, proyek aktif atau pembukaan PDF di tab baru. |
| R-09 | PASS · Judul pembuka langsung menampilkan nama. Ketersediaan kerja tampil sebagai teks. |
| R-10 | PASS · Hanya navigasi yang mengaburkan latar ketika digulir. Preferensi pengurangan transparansi menonaktifkannya. |
| R-11 | PASS · Tombol utama dan pratinjau memakai sudut 6 piksel. Tautan dan daftar tetap terbuka. |
| R-12 | PASS · Tata letak menggunakan jarak dan garis tipis tanpa tumpukan bayangan. |
| R-13 | PASS · Cahaya terpusat di ilustrasi. Titik hijau statis menyertai status ketersediaan. |
| R-14 | PASS · Indeks memilih gambar proyek yang ditampilkan. Tidak ada deretan kartu duplikat. |
| R-15 | PASS · View selected work dan Open PDF menyebut tujuan secara langsung. |
| R-16 | PASS · Bio menjelaskan pekerjaan konkret seperti integrasi API, CMS, POS, dan penerapan di AWS. |
| R-17 | PASS · Jumlah proyek berasal dari panjang koleksi. Pengalaman berasal dari bio pemilik. |
| R-18 | PASS · Tidak ada testimoni tambahan. |
| R-19 | PASS · Gerak saat menggulir menghubungkan pembuka dan galeri. Arah transisi mengikuti pilihan proyek. Partikel bergerak selama kanvas terlihat sesuai permintaan gerak penuh. Indikator audio bergerak saat suara aktif. Mode pengurangan gerak tersedia. |
| R-20 | PASS · Monogram FR, potongan nama, animasi orbit dan tangkapan aplikasi berasal dari portofolio ini. |
| R-21 | PASS · Latar gelap mempertahankan identitas kosmik yang telah dipilih. |
| R-22 | PASS · Bentuk partikel di profil meneruskan tema orbit. Galeri memakai bukti visual proyek. |
| R-23 | PASS · Penyempurnaan ini memakai monogram, aset dan struktur navigasi yang sudah ada. |
| R-24 | PASS · Seluruh tujuan navigasi ada dan sudah diklik. |
| R-25 | PASS · Rasio teks utama terhadap latar 19,30 banding 1, teks sekunder 9,52 dan tombol oranye 7,16. Pemeriksaan axe pada lebar 390, 1024 dan 1440 tidak melaporkan pelanggaran. Teks di atas gambar juga ditinjau secara visual. |
| R-26 | PASS · Tabel interaksi di atas mencakup tombol, tautan dan menu. |
| R-27 | PASS · Galeri lokal selalu memiliki isi yang diperiksa tes. Pratinjau memiliki status pemuatan, gambar siap, serta kesalahan dengan pilihan mencoba lagi. |
| R-28 | PASS · Halaman tidak memerlukan FAQ. |
| R-29 | PASS · Latar hampir hitam, teks putih hangat, abu-abu dan aksen oranye. Biru atau ungu mengikuti pilihan adegan. |
| R-30 | PASS · Tata letak dibangun dari nama pemilik, orbit, dan koleksi proyek asli. |
| R-31 | PASS · Alasan pemilihan warna, jarak, huruf dan gerak dicatat di atas. |
| R-32 | PASS · Fokus terlihat, pintasan lewati navigasi berfungsi, Escape menutup menu dan tombol arah dapat memilih proyek. |
| R-33 | PASS · Perilaku ditulis di komponen React dan aturan tampilan di CSS proyek. |
| R-34 | PASS · Satu tema gelap diuji dalam mode gerak penuh dan gerak terbatas. |
| R-35 | PASS · `npm run build`, `npm test -- --dir src` dengan 28 tes, dan `git diff --check` berhasil. Uji interaksi tidak menghasilkan pengecualian halaman. |
| R-36 | PASS · Tidak ada klaim keamanan, kepatuhan atau kinerja baru. |
| R-37 | PASS · Arahan pemilik mempertahankan gerak penuh dan meminta tampilan yang lebih personal. |
| R-38 | PASS · Nama, pengalaman, kontak, CV dan proyek bersumber dari data serta aset lokal. |
| C-1 | PASS · Tipografi, warna dan transisi memiliki tujuan yang tercantum di R-01, R-06 dan R-19. |
| C-2 | PASS · Jalur interaksi normal serta pemulihan kesalahan gambar telah dicoba. |
| C-3 | PASS · Setiap bagian mendukung pengenalan pemilik, evaluasi pekerjaan atau kontak. |
| C-4 | PASS · Pemeriksaan mencakup layar sempit dan lebar, sentuhan, keyboard dan pengurangan gerak dalam Chrome. |
| C-5 | PASS · Galeri memuat 13 tangkapan asli. Pratinjau Olsera memperlihatkan layar masuk beserta validasi yang memang ada di gambar sumber. |
