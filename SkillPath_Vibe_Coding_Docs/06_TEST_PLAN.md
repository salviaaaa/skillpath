# Test Plan — SkillPath

## 1. Tujuan
Memverifikasi bahwa implementasi sesuai requirement proposal, business rules yang sudah dikonfirmasi, dan hak akses yang diharapkan.

## 2. Jenis pengujian
- Functional testing.
- Form validation testing.
- Rule/decision table testing.
- API and database integration testing.
- Authorization and RLS testing.
- Responsive UI testing.
- Regression testing.
- Error/empty/loading state testing.

## 3. Contoh test case awal
Status hasil tidak diisi karena belum ada implementasi/pengujian. Isi Actual Result dan Status setelah pengujian benar-benar dijalankan.

| ID | Area | Skenario | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| AUTH-01 | Register | Register dengan data valid | Akun dibuat; tidak ada password plaintext di tabel profil | Belum diuji | Not Run |
| AUTH-02 | Register | Email tidak valid | Form menolak atau menampilkan error yang jelas | Belum diuji | Not Run |
| AUTH-03 | Login | Kredensial valid | User terautentikasi dan diarahkan ke area yang sesuai | Belum diuji | Not Run |
| AUTH-04 | Access | User membuka route Admin tanpa izin | Akses ditolak di UI dan backend/data layer | Belum diuji | Not Run |
| ASM-01 | Assessment | User memilih kategori tersedia | Pertanyaan sesuai kategori tampil | Belum diuji | Not Run |
| ASM-02 | Scoring | Semua jawaban salah | Skor dihitung sesuai rumus yang disepakati | Belum diuji | Not Run |
| ASM-03 | Scoring | Semua jawaban benar | Skor maksimum sesuai rumus yang disepakati | Belum diuji | Not Run |
| ASM-04 | Threshold | Skor pada batas threshold | Level sesuai interval final tanpa celah/overlap | Belum diuji | Not Run |
| REC-01 | Recommendation | Hasil memiliki course yang cocok | Course yang sesuai aturan ditampilkan | Belum diuji | Not Run |
| REC-02 | Recommendation | Tidak ada course yang cocok | Pesan empty state yang jelas; tidak crash | Belum diuji | Not Run |
| ENR-01 | Enrollment | User melanjutkan ke enrollment | Data course, user, dan harga konsisten | Belum diuji | Not Run |
| PAY-01 | Dummy payment | Simulasi sukses | Status sukses, invoice, dan akses training mengikuti aturan final | Belum diuji | Not Run |
| PAY-02 | Dummy payment | Simulasi gagal/batal (jika didukung) | Tidak memberi akses training seolah-olah sukses | Belum diuji | Not Run |
| INV-01 | Invoice | Enrollment yang sama menghasilkan invoice | Invoice number unik dan data transaksi konsisten | Belum diuji | Not Run |
| TRN-01 | Progress | User membuka training miliknya | Training dapat diakses sesuai status enrollment/payment | Belum diuji | Not Run |
| TRN-02 | Progress | Aktivitas diselesaikan | Progress berubah sesuai aturan final | Belum diuji | Not Run |
| CERT-01 | Certificate | Training belum memenuhi completion criteria | Sertifikat tidak diterbitkan | Belum diuji | Not Run |
| CERT-02 | Certificate | Training memenuhi completion criteria | Sertifikat dicatat dan terhubung ke enrollment | Belum diuji | Not Run |
| ADM-01 | Course CRUD | Admin menambah/mengubah course | Data tersimpan dan tampil konsisten | Belum diuji | Not Run |
| ADM-02 | Assessment config | Admin mengubah threshold | Aturan baru digunakan sesuai kebijakan yang disepakati | Belum diuji | Not Run |
| RLS-01 | Data isolation | User mencoba membaca data user lain | Data user lain tidak dapat diakses | Belum diuji | Not Run |

## 4. Data uji yang dibutuhkan
- Akun User dan Admin yang dibuat secara aman untuk development.
- Kategori asesmen dummy.
- Pertanyaan dan kunci jawaban dummy.
- Course pada level Beginner, Intermediate, dan Advanced.
- Enrollment dengan status simulasi berbeda.
- Contoh progres belum selesai dan selesai.
- Contoh sertifikat yang dihasilkan melalui alur aplikasi.

Jangan menggunakan data pribadi nyata atau informasi internal pihak lain.

## 5. Bukti pengujian
Simpan bukti yang relevan tanpa secret:
- Screenshot hasil UI.
- Request/response yang sudah disanitasi jika API diuji.
- Query/record dummy yang menunjukkan perubahan status.
- Log error yang tidak mengandung token/password.
- Catatan environment, tanggal, langkah reproduksi, expected result, actual result, dan status.

## 6. Kriteria exit
Fitur hanya ditandai selesai setelah:
- Acceptance criteria terpenuhi.
- Skenario positif dan negatif relevan dijalankan.
- Hak akses terkait diuji.
- Bug yang ditemukan dicatat dan ditangani atau diberi alasan eksplisit untuk ditunda.
- Hasil pengujian mencerminkan kondisi aktual, bukan asumsi AI.
