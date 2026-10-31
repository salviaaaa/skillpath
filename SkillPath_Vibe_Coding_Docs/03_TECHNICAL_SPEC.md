# Technical Specification — SkillPath

## 1. Stack yang dinyatakan proposal
- Frontend: React.js.
- Runtime pengembangan frontend: Node.js environment.
- Backend platform: Supabase.
- Database: PostgreSQL di Supabase.
- Authentication: Supabase Auth.
- Backend business logic: Supabase Edge Functions dan/atau PostgreSQL stored procedures, sebagaimana disebut dalam proposal.
- Komunikasi frontend/backend: RESTful API.

## 2. Arsitektur tingkat tinggi
### Presentation layer
React menangani halaman, komponen UI, input pengguna, loading/error state, dan navigasi.

### Application / logic layer
Supabase Edge Functions atau PostgreSQL stored procedures menjalankan aturan bisnis yang tidak boleh hanya dipercaya dari browser, seperti kalkulasi skor final, penentuan rekomendasi, validasi enrollment/payment simulation, dan penerbitan sertifikat jika sesuai.

### Data layer
PostgreSQL menyimpan user-related records, courses, assessment questions, results, enrollments, progress, dan certificates.

> Implementasi final per fungsi (frontend, Edge Function, atau SQL function) perlu diputuskan sebelum coding. Jangan menaruh secret/service-role key di frontend.

## 3. Usulan struktur frontend awal
Struktur ini merupakan usulan implementasi, bukan struktur yang diwajibkan proposal. Sesuaikan dengan versi React tooling yang dipilih.

```text
src/
  app/
    routes/
    providers/
  components/
    common/
    forms/
    layout/
  features/
    auth/
    assessment/
    recommendations/
    courses/
    enrollment/
    payment/
    training/
    certificates/
    admin/
  lib/
    supabase/
    validators/
  hooks/
  types/
  utils/
  styles/
  main.jsx
```

Hindari membuat semua halaman dalam satu file besar. Pisahkan komponen, akses data, validasi, dan business logic sesuai kebutuhan.

## 4. Konfigurasi environment
Buat `.env.example` yang hanya berisi nama variabel, bukan credential asli. Contoh untuk aplikasi Vite jika tool tersebut dipilih:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Catatan:
- Pastikan nama variabel sesuai tool yang benar-benar dipilih.
- Jangan pernah memasukkan Supabase service-role key ke kode frontend atau repository.
- File `.env` lokal harus masuk `.gitignore`.
- Jangan memasukkan password atau data pembayaran asli.

## 5. Authentication dan authorization
- Gunakan Supabase Auth untuk autentikasi.
- Role User/Admin harus divalidasi pada backend/database, bukan hanya dengan menyembunyikan menu pada UI.
- Terapkan Row Level Security (RLS) pada tabel yang menyimpan data pengguna.
- User hanya boleh membaca/mengubah data miliknya sesuai aturan.
- Akses Admin harus memiliki kebijakan tersendiri dan diuji secara eksplisit.
- Jangan mengizinkan user menetapkan role Admin sendiri melalui form registrasi.

## 6. Data/API conventions
- Gunakan loading, empty, success, dan error state yang jelas.
- Validasi data di client untuk UX dan di backend/database untuk integritas.
- Tangani error jaringan dan kegagalan query.
- Jangan mengasumsikan operasi berhasil sebelum respons terverifikasi.
- Hindari duplikasi business rules di beberapa tempat; tentukan sumber aturan yang otoritatif.

## 7. Quality gates
Sebelum fitur dinyatakan selesai:
1. Aplikasi dapat dijalankan dengan instruksi README.
2. Tidak ada error build/lint yang belum dijelaskan.
3. Skenario positif dan negatif diuji.
4. Hak akses User/Admin diuji.
5. Data tersimpan sesuai relasi dan status yang diharapkan.
6. Tidak ada credential atau informasi sensitif di Git.
7. Perubahan di-review dan dicatat melalui Git.

## 8. Urutan implementasi yang disarankan
1. Konfirmasi requirement dan open questions.
2. Inisialisasi React project di repository yang sudah ada.
3. Siapkan konfigurasi Supabase dan environment.
4. Siapkan schema, migrations, seed data dummy, dan RLS.
5. Implementasi autentikasi dan role access.
6. Implementasi course/admin data management.
7. Implementasi assessment dan scoring.
8. Implementasi rule-based recommendation.
9. Implementasi enrollment, dummy payment, dan invoice.
10. Implementasi training progress dan certificate.
11. Admin monitoring, integrasi menyeluruh, testing, dan deployment.

Urutan ini usulan teknis. Sesuaikan dependensi setelah keputusan database dan business rules dikonfirmasi.
