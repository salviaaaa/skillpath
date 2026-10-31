# Initial Vibe Coding Prompt — SkillPath

Salin prompt ini ke AI coding assistant setelah menyiapkan dokumen proyek dan membuka repository SkillPath.

---

Saya ingin mengembangkan proyek akademik **SkillPath — Development of a Web-Based Skill Assessment and Training Enrollment System with Rule-Based Program Recommendation** berdasarkan project proposal dan dokumen Markdown yang tersedia di repository.

## Konteks proyek
- Tujuan: mengintegrasikan skill assessment, rule-based training recommendation, enrollment, dummy payment, training progress, dan certificate.
- Roles: User dan Admin.
- Frontend: React.
- Backend/database: Supabase dan PostgreSQL.
- Authentication: Supabase Auth.
- Payment: dummy/simulation only; tidak ada transaksi nyata.
- Rekomendasi menggunakan aturan IF–THEN/score thresholds, bukan machine learning.
- Figma wireframes sebagian besar sudah tersedia.
- Repository GitHub sudah ada, tetapi React app dan Supabase project belum dibuat pada status awal.

## Dokumen referensi
Baca dokumen berikut sebelum memberi rekomendasi:
- `01_PRD.md`
- `02_USER_FLOWS.md`
- `03_TECHNICAL_SPEC.md`
- `04_DATABASE_AND_DATA_MODEL.md`
- `05_BUSINESS_RULES.md`
- `06_TEST_PLAN.md`
- `07_AI_CODING_RULES.md`
- `09_OPEN_QUESTIONS.md`

## Instruksi untuk tahap pertama — jangan coding dahulu
1. Periksa struktur repository saat ini dan identifikasi file yang sudah ada. Jangan menghapus atau menimpa file.
2. Ringkas requirement utama dan scope MVP berdasarkan dokumen.
3. Identifikasi requirement yang masih ambigu atau bertentangan, khususnya scoring threshold, data model asesmen, enrollment/payment state, training progress, certificate criteria, dan role/RLS.
4. Usulkan arsitektur frontend React dan integrasi Supabase yang sesuai dengan proposal.
5. Usulkan urutan implementasi bertahap beserta dependency antarfitur.
6. Jelaskan file/folder awal yang akan dibuat dan alasannya.
7. Usulkan command setup yang sesuai dengan kondisi repository dan tooling yang tersedia; jangan menjalankannya sebelum saya menyetujui rencana.
8. Berikan risiko teknis dan security checks yang perlu diperhatikan.
9. Buat daftar pertanyaan yang harus saya jawab sebelum implementasi bagian terkait.
10. Jangan mengklaim telah menjalankan command, test, deployment, atau koneksi Supabase jika belum benar-benar dilakukan.

## Batasan wajib
- Jangan mengarang fitur atau keputusan yang tidak ada di proposal/dokumen.
- Jangan membuat pembayaran nyata.
- Jangan mengekspos secret/service-role key.
- Jangan membuat role Admin melalui registrasi publik.
- Jangan menampilkan kunci jawaban asesmen sebelum jawaban dikirim.
- Jangan membangun seluruh aplikasi sekaligus.
- Jangan mulai coding sampai saya menyetujui rencana tahap pertama.

## Format jawaban yang saya inginkan
A. Ringkasan pemahaman proyek
B. Temuan dari repository
C. Ambiguitas/pertanyaan terbuka
D. Arsitektur dan urutan implementasi yang disarankan
E. File awal yang akan dibuat
F. Risiko dan cara verifikasi
G. Keputusan yang membutuhkan persetujuan saya

Mulai dengan analisis dan perencanaan saja.

---

## Prompt lanjutan untuk setiap fitur
Setelah rencana disetujui, gunakan pola ini untuk setiap task:

> Implementasikan hanya fitur **[nama fitur]** berdasarkan requirement dan business rules SkillPath yang sudah disetujui. Sebelum mengubah kode, periksa file terkait dan jelaskan rencana perubahan. Jangan mengubah fitur lain. Setelah implementasi, jalankan pemeriksaan yang tersedia dan laporkan hasil aktual, file yang diubah, test yang dijalankan, error yang tersisa, serta langkah manual yang perlu saya lakukan. Jangan mengklaim fitur selesai jika belum diverifikasi.
