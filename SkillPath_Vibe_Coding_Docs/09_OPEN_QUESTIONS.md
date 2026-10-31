# Open Questions — SkillPath

Dokumen ini mencegah AI atau programmer mengisi celah proposal dengan asumsi yang tidak disetujui. Tandai pertanyaan sebagai selesai setelah keputusan dibuat.

## A. Assessment and recommendation
- [x] Apa rumus pasti skor: jumlah jawaban benar / total soal × 100? → **Ya, integer: round(correct/total × 100)**
- [x] Apakah skor disimpan sebagai bilangan bulat atau desimal? → **Integer**
- [x] Bagaimana interval threshold untuk skor desimal? → **0–40 Beginner, 41–75 Intermediate, 76–100 Advanced (integer, no gaps)**
- [ ] Berapa banyak soal untuk setiap kategori?
- [x] Apakah semua soal berbobot sama? → **Ya**
- [x] Bagaimana menyimpan satu attempt yang berisi banyak jawaban? → **Tabel assessment_answers**
- [x] Apakah user dapat mengulang asesmen? → **Ya, semua attempt tersimpan, rekomendasi pakai attempt terakhir**
- [ ] Apakah satu hasil dapat menampilkan beberapa course rekomendasi?
- [ ] Apa yang terjadi jika tidak ada course yang cocok?
- [ ] Apakah enrollment harus melalui rekomendasi atau user boleh memilih course lain?

## B. Authentication and roles
- [x] Bagaimana Admin pertama dibuat dengan aman? → **SQL seed**
- [ ] Apakah verifikasi email diperlukan?
- [ ] Apakah fitur reset password masuk scope?
- [ ] Data profil apa yang perlu disimpan selain nama dan email?
- [ ] Matriks akses RLS untuk setiap tabel sudah ditetapkan?

## C. Database
- [ ] Apakah `Users` merupakan tabel profil yang mereferensikan Supabase Auth user ID?
- [x] Bagaimana tabel/set asesmen dibedakan dari pertanyaan individual? → **Tabel kategori terpisah, Admin bisa manage**
- [x] Apakah jawaban user per pertanyaan perlu disimpan? → **Ya, tabel assessment_answers**
- [ ] Apakah perubahan course atau aturan harus mempertahankan snapshot historis?
- [ ] Apa kebijakan delete/soft-delete untuk course yang sudah memiliki enrollment?
- [ ] Status valid apa saja untuk enrollment, payment, training, dan certificate?

## D. Enrollment and dummy payment
- [x] Kapan enrollment record dibuat: sebelum atau setelah pembayaran simulasi sukses? → **Saat checkout, status pending → completed setelah payment**
- [ ] Bagaimana simulasi sukses, gagal, dan batal ditangani?
- [ ] Apakah data kartu pada wireframe diganti menjadi input dummy yang jelas?
- [ ] Apakah invoice ditampilkan saja, dapat dicetak, atau diunduh?
- [ ] Apa definisi "total revenue" pada dashboard jika pembayaran hanya simulasi?
- [ ] Apakah course yang sama dapat didaftarkan lebih dari sekali oleh user yang sama?

## E. Training and certificate
- [ ] Apa bentuk training activity/lesson yang termasuk scope?
- [ ] Bagaimana persentase progres dihitung?
- [ ] Apakah aktivitas dapat ditandai selesai manual?
- [ ] Apa completion criteria yang tepat?
- [ ] Apakah sertifikat perlu berupa PDF atau halaman yang dapat dicetak?
- [ ] Bagaimana mencegah sertifikat ganda untuk satu enrollment?

## F. UI and delivery
- [ ] Apakah desain Figma final dan seluruh layar sudah tersedia?
- [ ] Apakah nama halaman dan navigasi mengikuti Figma persis?
- [ ] Apakah aplikasi harus dideploy untuk evaluasi akademik?
- [ ] Browser/perangkat apa yang wajib didukung?
- [ ] Bagaimana target availability 99.9% pada proposal akan dinilai untuk proyek akademik?

## G. Rekomendasi prioritas
Selesaikan terlebih dahulu pertanyaan yang memengaruhi schema database, security, dan business logic: A, B, C, lalu D dan E. Detail kosmetik UI bisa dikonfirmasi ketika mengimplementasikan halaman terkait.
