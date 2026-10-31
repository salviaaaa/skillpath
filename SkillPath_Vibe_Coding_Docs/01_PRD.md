# Product Requirements Document (PRD) — SkillPath

## 1. Ringkasan produk
SkillPath adalah sistem web untuk membantu pengguna menilai keterampilan, menerima rekomendasi program pelatihan berdasarkan aturan yang telah ditentukan, mendaftar ke program, melakukan simulasi pembayaran, memantau progres, dan menerima sertifikat setelah memenuhi kriteria penyelesaian.

## 2. Masalah yang ingin diselesaikan
Berdasarkan proposal:
- Pengguna kesulitan mengevaluasi tingkat keterampilannya secara objektif.
- Menemukan program yang sesuai dapat memakan waktu.
- Asesmen, rekomendasi, enrollment, dan administrasi sering tidak terintegrasi dalam satu alur.

## 3. Tujuan proyek
1. Mengembangkan sistem web untuk registrasi, autentikasi, dan profil pengguna.
2. Menyediakan asesmen keterampilan interaktif.
3. Memberikan rekomendasi program pelatihan menggunakan aturan yang transparan.
4. Menyediakan enrollment dan dummy payment sampai invoice/konfirmasi.
5. Menyediakan panel Admin untuk mengelola kursus, asesmen, aturan rekomendasi, dan enrollment.

## 4. Pengguna dan peran
### User / Learner / Job Seeker
Dapat mengelola profil, memilih kategori asesmen, menjawab pertanyaan, melihat hasil dan rekomendasi, mendaftar program, menyimulasikan pembayaran, melihat pelatihan/progres, serta melihat sertifikat jika memenuhi syarat.

### Admin
Dapat masuk ke panel admin, mengelola program pelatihan, mengatur kategori/pertanyaan/kunci jawaban/threshold rekomendasi, serta memantau enrollment, status pembayaran, progres, penyelesaian, dan sertifikat.

## 5. Scope fungsional

### User
- Registrasi dan login.
- Profil pengguna dan riwayat yang relevan.
- Memilih kategori asesmen (contoh proposal: Web Development atau Data Analysis).
- Menjawab soal pilihan ganda kategori tertentu.
- Menghitung skor dan skill level.
- Melihat rekomendasi program yang sesuai.
- Melihat detail program.
- Meninjau enrollment.
- Melakukan dummy payment.
- Mendapat invoice/konfirmasi.
- Melihat program pada My Training.
- Melihat aktivitas/pelajaran dan progres.
- Menyelesaikan training berdasarkan kriteria yang ditentukan.
- Mendapat/melihat certificate of completion jika memenuhi syarat.

### Admin
- Admin login.
- Dashboard ringkasan: total users, total enrollments, total revenue, dan aktivitas enrollment terbaru (nilai "revenue" pada sistem akademik perlu didefinisikan sebagai nilai simulasi).
- CRUD program pelatihan.
- Mengelola kategori asesmen, pertanyaan, kunci jawaban, dan threshold.
- Memantau enrollment, status pembayaran, progres, completion, dan sertifikat.

## 6. Non-functional requirements yang disebut proposal
- **Security:** password di-hash; autentikasi dan session dikelola melalui Supabase Auth.
- **Usability:** prinsip desain "one section one screen".
- **Reliability/availability:** proposal menyebut target availability 99.9%; cara mengukur dan apakah target ini realistis untuk prototipe akademik perlu dikonfirmasi.
- **Maintainability:** frontend modular berbasis komponen React.
- **Responsive UI:** UI responsif untuk perangkat umum.

## 7. Batasan
- Pembayaran hanya dummy/simulasi, bukan transaksi keuangan nyata.
- Rekomendasi memakai aturan IF–THEN/threshold, bukan machine learning.
- Tech stack yang dinyatakan proposal: React, Supabase, PostgreSQL.
- Sistem mempunyai dua role utama: User dan Admin.

## 8. Kriteria keberhasilan tingkat produk
- User dapat menyelesaikan alur utama dari login → asesmen → rekomendasi → enrollment → dummy payment → akses training.
- Admin dapat mengelola data program dan konfigurasi asesmen/rekomendasi.
- Skor dan level asesmen konsisten dengan aturan yang telah dikonfirmasi.
- Enrollment, invoice, status pembayaran simulasi, progres, dan sertifikat saling terhubung secara konsisten.
- Akses User dan Admin dipisahkan dan diuji.

Kriteria ini adalah target pengujian, bukan klaim bahwa implementasi sudah berhasil.

## 9. Di luar scope yang dinyatakan
- Pembayaran nyata.
- Mesin rekomendasi machine learning.
- Integrasi pihak ketiga yang tidak disebutkan proposal.
- Fitur sosial, chat, atau marketplace yang tidak tercantum di proposal.

## 10. Referensi desain
Gunakan file Figma SkillPath yang telah disediakan oleh pemilik proyek sebagai referensi visual. Cocokkan setiap layar dengan scope di dokumen ini; jangan menganggap elemen visual yang belum dikonfirmasi sebagai requirement fungsional.
