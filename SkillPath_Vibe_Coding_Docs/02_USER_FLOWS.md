# User Flows — SkillPath

Dokumen ini merangkum alur dari proposal. Detail yang belum dijelaskan ditandai sebagai hal yang perlu dikonfirmasi.

## 1. User — registrasi dan login
1. User membuka halaman registrasi.
2. User mengisi nama lengkap, email, password, dan konfirmasi password.
3. Sistem memvalidasi input dan membuat akun melalui Supabase Auth.
4. User dapat menuju halaman login.
5. User login dengan email dan password.
6. Sistem mengarahkan user ke area User setelah autentikasi berhasil.

**Perlu dikonfirmasi:** alur verifikasi email, reset password, dan halaman pertama setelah login.

## 2. User — asesmen dan rekomendasi
1. User memilih kategori asesmen yang tersedia.
2. Sistem menampilkan pertanyaan pilihan ganda untuk kategori tersebut.
3. User menjawab pertanyaan dan melihat indikator progres.
4. User mengirim jawaban.
5. Sistem menghitung skor dari jawaban yang benar.
6. Sistem menentukan skill level berdasarkan threshold yang berlaku.
7. Sistem mencari program pelatihan yang sesuai dengan kategori dan level.
8. Sistem menampilkan skor, skill level, dan program rekomendasi.

**Aturan skor pada proposal:** 0–40% Beginner; 41–75% Intermediate; 76–100% Advanced. Batas rentang ini perlu diperjelas untuk nilai desimal (misalnya 40.5%) agar tidak ada nilai yang tidak terklasifikasi.

## 3. User — detail program, enrollment, dan dummy payment
1. User membuka detail program rekomendasi.
2. User memilih untuk melanjutkan enrollment.
3. Sistem menampilkan ringkasan program dan harga.
4. User membuka halaman dummy payment.
5. User menjalankan simulasi pembayaran.
6. Jika simulasi berhasil, sistem menyimpan status pembayaran dan data invoice.
7. Sistem mengonfirmasi enrollment dan memberi akses ke training.

**Keamanan:** jangan menyimpan nomor kartu/CVV asli. Gunakan data dummy dan jelaskan dengan jelas bahwa pembayaran hanya simulasi.

**Perlu dikonfirmasi:** apakah user boleh mendaftar langsung ke program lain tanpa rekomendasi; skenario simulasi pembayaran gagal/batal; kebijakan enrollment duplikat.

## 4. User — training, progres, dan sertifikat
1. User membuka My Training.
2. Sistem menampilkan training yang sudah di-enroll dan dibayar secara simulasi.
3. User membuka detail training.
4. User mengakses aktivitas/pelajaran.
5. Sistem menyimpan progres.
6. Setelah semua kriteria selesai terpenuhi, status training menjadi Completed.
7. Sistem membuat catatan sertifikat.
8. User dapat melihat sertifikat di halaman sertifikat.

**Perlu dikonfirmasi:** struktur lesson/activity, apa yang dianggap selesai, apakah progres otomatis atau harus ditandai user, serta format sertifikat (HTML/PDF/print).

## 5. Admin — pengelolaan program
1. Admin login melalui akses Admin.
2. Admin membuka Course Management.
3. Admin melihat daftar program.
4. Admin dapat menambah, melihat, mengubah, atau menghapus program.
5. Sistem memvalidasi input dan menyimpan perubahan.

**Perlu dikonfirmasi:** apakah penghapusan bersifat permanen atau soft delete, dan bagaimana jika program sudah memiliki enrollment.

## 6. Admin — konfigurasi asesmen dan aturan
1. Admin membuka Assessment Configuration.
2. Admin mengelola kategori, pertanyaan, opsi jawaban, dan kunci jawaban.
3. Admin mengatur threshold level/rekomendasi.
4. Sistem menyimpan konfigurasi yang akan digunakan pada asesmen berikutnya.

**Perlu dikonfirmasi:** apakah perubahan konfigurasi memengaruhi hasil asesmen lama atau hanya asesmen baru.

## 7. Admin — monitoring
1. Admin membuka Enrollment Monitoring.
2. Sistem menampilkan enrollment beserta status pembayaran, progres, completion, dan data sertifikat terkait.
3. Admin menggunakan filter yang tersedia.
4. Admin membuka detail enrollment untuk melihat data terkait.

**Perlu dikonfirmasi:** filter apa yang diperlukan dan definisi nilai dashboard seperti "total revenue" dalam konteks dummy payment.
