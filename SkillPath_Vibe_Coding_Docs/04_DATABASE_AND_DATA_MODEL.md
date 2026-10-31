# Database and Data Model — SkillPath

## 1. Entitas yang disebut proposal
Proposal menyebut tujuh tabel inti:
1. `Users`
2. `Courses`
3. `Assessments`
4. `Results`
5. `Enrollments`
6. `Training_Progress`
7. `Certificates`

Proposal menyatakan UUID sebagai primary key untuk setiap tabel dan desain database mengikuti Third Normal Form (3NF).

## 2. Ringkasan relasi
- Satu User dapat memiliki banyak Results.
- Satu Assessment dapat memiliki banyak Results.
- Satu User dapat memiliki banyak Enrollments.
- Satu Course dapat memiliki banyak Enrollments.
- Satu Enrollment dapat memiliki nol atau satu Training_Progress.
- Satu Enrollment dapat memiliki nol atau satu Certificate.

## 3. Data yang disebut dalam data dictionary
### Users
Field proposal: `user_id`, `full_name`, `email`, `password`, `role`, `created_at`.

**Catatan implementasi:** bila memakai Supabase Auth, jangan menyimpan password plaintext atau membuat sistem password sendiri. Gunakan identitas user dari Supabase Auth dan tentukan apakah tabel profil menyimpan `user_id` yang mereferensikan auth user. Rincian skema final harus diselaraskan dengan Supabase Auth.

### Assessments
Field proposal: `assessment_id`, `category`, `question`, `option_a`, `option_b`, `option_c`, `option_d`, `correct_answer`.

### Results
Field proposal: `result_id`, `user_id`, `assessment_id`, `selected_category`, `score`, `skill_level`, `assessment_date`.

**Perlu desain lebih lanjut:** satu hasil asesmen biasanya berkaitan dengan sekumpulan pertanyaan/jawaban; proposal belum merinci bagaimana semua jawaban user disimpan. Jangan menganggap `assessment_id` tunggal sudah mewakili seluruh attempt tanpa memeriksa ERD dan kebutuhan riwayat.

### Courses
Field proposal: `course_id`, `title`, `description`, `price`, `target_level`, `category`.

### Enrollments
Field proposal: `enrollment_id`, `user_id`, `course_id`, `enrollment_date`, `payment_status`, `amount_paid`, `invoice_number`, `payment_date`.

### Training_Progress
Field proposal: `progress_id`, `enrollment_id`, `progress_percentage`, `completion_status`.

### Certificates
Field proposal: `certificate_id`, `enrollment_id`, `certificate_number`, `completion_date`, `issue_date`.

## 4. Catatan konsistensi skema
Data dictionary di proposal perlu direview sebelum migrations dibuat:
- Bagian pengantar data dictionary menyebut Enrollments sebagai fokus, tetapi tabel yang ditampilkan berurutan mencakup beberapa entitas.
- Deskripsi Users menyebut email untuk autentikasi dan password; ini perlu diselaraskan dengan Supabase Auth.
- Tabel Assessments menyimpan satu pertanyaan per record menurut field yang ditampilkan; perlu diputuskan bagaimana kategori, set/versi asesmen, dan urutan soal direpresentasikan.
- Tabel Results mencantumkan `assessment_id` sebagai foreign key ke Assessments, tetapi satu attempt kemungkinan dapat mencakup banyak pertanyaan. Konfirmasikan model yang dimaksud dari ERD.
- Proposal tidak merinci penyimpanan jawaban per soal, lesson/activity training, atau histori perubahan konfigurasi.
- `payment_status` dan `completion_status` perlu menggunakan nilai status yang konsisten dan divalidasi.
- Perlu aturan unik untuk invoice number dan certificate number; proposal menyebut unique untuk keduanya.
- Perlu kebijakan penghapusan course/user yang memiliki data historis.

## 5. Prinsip implementasi
- Buat migration SQL yang bisa diulang/ditinjau, bukan hanya membuat tabel manual tanpa dokumentasi.
- Gunakan foreign key dan constraint untuk menjaga integritas.
- Tentukan `NOT NULL`, default, unique, check constraints, dan indexes berdasarkan requirement.
- Terapkan RLS untuk tabel yang dapat diakses melalui Supabase client.
- Jangan mengekspos kunci jawaban asesmen kepada pengguna sebelum jawaban dikirim. Simpan dan evaluasi kunci jawaban di sisi tepercaya.
- Jangan menyimpan nomor kartu/CVV asli untuk dummy payment.
- Gunakan seed data fiktif yang jelas untuk pengembangan dan pengujian.

## 6. Output yang harus dibuat sebelum implementasi database
- ERD final yang disepakati.
- Data dictionary final.
- Daftar status yang valid.
- Migration SQL.
- Seed data dummy.
- Matriks RLS untuk User/Admin.
- Test untuk foreign key, constraint, dan isolasi data.
