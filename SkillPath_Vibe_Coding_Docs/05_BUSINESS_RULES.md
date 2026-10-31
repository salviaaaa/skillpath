# Business Rules — SkillPath

Aturan pada bagian "Proposal baseline" berasal dari proposal. Butir "Perlu konfirmasi" belum boleh diimplementasikan sebagai keputusan final sebelum diputuskan.

## 1. Scoring asesmen
### Proposal baseline
- Sistem menampilkan pertanyaan pilihan ganda berdasarkan kategori.
- Sistem membandingkan jawaban dengan kunci jawaban dan menghitung skor.
- Skor menentukan skill level.
- Tabel keputusan proposal:
  - 0%–40%: Beginner → Fundamental / Basic Course.
  - 41%–75%: Intermediate → Intermediate / Practical Course.
  - 76%–100%: Advanced → Advanced / Expert Certification.

### Perlu konfirmasi
- Rumus skor: apakah jumlah benar dibagi jumlah soal, dikali 100?
- Pembulatan skor: integer atau desimal?
- Batas 40%–41% dan 75%–76% pada nilai desimal; tentukan interval yang menutup semua nilai tanpa overlap.
- Jumlah soal per kategori dan apakah setiap soal memiliki bobot sama.
- Perilaku jika tidak ada course yang cocok dengan category + skill level.
- Apakah user dapat mengulang asesmen dan bagaimana riwayat disimpan.

## 2. Rule-based recommendation
### Proposal baseline
Rekomendasi ditentukan oleh kategori asesmen, skor/skill level, dan aturan yang telah ditentukan. Mesin menggunakan aturan eksplisit, bukan machine learning.

### Perlu konfirmasi
- Jika beberapa course cocok, apakah semua ditampilkan atau satu yang dipilih?
- Apakah rekomendasi harus wajib sebelum enrollment?
- Apakah Admin dapat mengubah threshold kapan saja?
- Apakah hasil lama menyimpan snapshot aturan yang digunakan?

## 3. Enrollment
### Proposal baseline
- User memilih/meninjau program dan harga.
- Sistem mencatat enrollment.
- Enrollment terhubung dengan user dan course.

### Perlu konfirmasi
- Apakah enrollment dibuat sebelum dummy payment atau hanya setelah pembayaran sukses?
- Apakah satu user boleh mendaftar program yang sama lebih dari sekali?
- Apakah harga disalin ke enrollment sebagai snapshot agar perubahan harga course tidak mengubah invoice lama?
- Status enrollment yang diperlukan dan transisi antarstatus.

## 4. Dummy payment dan invoice
### Proposal baseline
- Sistem mensimulasikan pembayaran.
- Setelah pembayaran berhasil, sistem membuat invoice/konfirmasi dan mengaktifkan akses training.
- Proposal mencontohkan field kartu, expiry, dan CVV pada desain dummy payment.

### Aturan keamanan yang disarankan
- Gunakan data dummy dan beri label "simulasi".
- Jangan meminta atau menyimpan data kartu asli, CVV asli, atau melakukan transaksi nyata.
- Buat hasil simulasi yang deterministik untuk pengujian (misalnya tombol "Simulate Success" dan "Simulate Failure"), setelah perilaku tersebut disepakati.
- Invoice hanya dihasilkan setelah status simulasi berhasil.
- Jangan mempercayai nominal dari browser; ambil harga yang berlaku dari data tepercaya.

### Perlu konfirmasi
- Status payment yang valid (contoh proposal: Pending, Completed).
- Apakah perlu Failed/Cancelled.
- Format invoice number dan apakah invoice bisa diunduh/print.
- Definisi "total revenue" dashboard untuk transaksi simulasi.

## 5. Training progress dan completion
### Proposal baseline
- User yang sudah enrolled dan memiliki akses training dapat melihat training.
- Sistem mencatat progress percentage dan completion status.
- Certificate diterbitkan jika kriteria completion terpenuhi.

### Perlu konfirmasi
- Apa unit aktivitas training: lesson, quiz, modul, atau penanda manual?
- Bagaimana progress percentage dihitung?
- Apakah semua lesson wajib diselesaikan?
- Siapa yang dapat menandai aktivitas selesai?
- Apakah progres dapat dibatalkan/reset?

## 6. Certificate
### Proposal baseline
Certificate menyimpan certificate number, enrollment, completion date, dan issue date; halaman desain menampilkan nama user, course title, completion date, dan certificate ID.

### Perlu konfirmasi
- Apakah sertifikat ditampilkan sebagai halaman web, dapat dicetak, atau PDF?
- Apakah certificate number dibuat otomatis?
- Bagaimana mencegah penerbitan sertifikat ganda untuk enrollment yang sama?

## 7. Roles and access
- User hanya boleh mengakses data dan aktivitas miliknya sesuai kebijakan yang ditetapkan.
- Admin dapat mengakses fungsi pengelolaan yang diotorisasi.
- Role harus diverifikasi di backend/database; menyembunyikan tombol di UI saja tidak cukup.
- Cara menetapkan role Admin harus aman dan tidak tersedia sebagai pilihan registrasi publik.
