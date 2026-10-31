# AI Coding Rules — SkillPath

Gunakan dokumen ini sebagai konteks tetap untuk AI coding assistant.

## Project context
SkillPath adalah web-based skill assessment and training enrollment system with rule-based program recommendation. Dua role utama: User dan Admin.

## Confirmed project choices
- Frontend: React.
- Backend platform/database: Supabase dan PostgreSQL.
- Authentication: Supabase Auth, sesuai proposal.
- Recommendation: rule-based.
- Payment: dummy/simulation only.
- GitHub repository sudah tersedia.
- Figma wireframes/design sebagian besar sudah tersedia.
- React application dan Supabase project belum dibuat pada status awal dokumentasi ini.

## Required behavior for the AI
1. Baca dokumen requirement yang relevan sebelum mengubah kode.
2. Jangan mengarang requirement, fitur, data, hasil tes, atau keputusan desain.
3. Jika ada ambiguitas yang memengaruhi data model, security, business logic, atau alur utama, tanyakan dulu atau catat asumsi yang perlu disetujui.
4. Sebelum coding untuk task besar, berikan rencana singkat: file yang akan dibuat/diubah, pendekatan, risiko, dan cara verifikasi.
5. Implementasikan satu fitur atau satu tahap kecil pada satu waktu.
6. Jangan menulis ulang seluruh proyek jika perubahan kecil cukup.
7. Jangan menghapus kode atau file yang sudah ada tanpa memeriksa kegunaannya.
8. Gunakan komponen React yang modular dan dapat dipelihara.
9. Pisahkan UI, akses data, validasi, dan business logic dengan jelas.
10. Gunakan loading, empty, success, dan error states yang sesuai.
11. Jangan mengklaim build, test, atau integrasi berhasil kecuali benar-benar menjalankannya dan melihat hasilnya.
12. Setelah coding, rangkum perubahan, file yang disentuh, command yang dijalankan, hasil tes aktual, dan pekerjaan yang belum selesai.

## Security rules
- Jangan menaruh Supabase service-role key, password, token, atau secret di frontend atau Git.
- Jangan membuat role Admin dapat dipilih pada registrasi publik.
- Jangan mengandalkan proteksi route frontend saja untuk authorization.
- Gunakan RLS dan validasi backend/database untuk akses data.
- Jangan mengirim atau menyimpan nomor kartu/CVV asli. Dummy payment harus simulasi.
- Jangan mengirim kunci jawaban asesmen ke frontend sebelum jawaban disubmit, jika itu memungkinkan user melihat jawaban benar sebelum tes.

## Coding workflow
For each task:
1. Inspect existing files and package scripts.
2. Explain the planned change.
3. Implement only the agreed scope.
4. Run relevant checks/tests if available.
5. Report actual results and remaining risks.
6. Wait for confirmation before proceeding to a materially different feature.

## Avoid
- Generating the whole app in one response.
- Inventing APIs or environment variables without explaining them.
- Using fake success states as if data had been persisted.
- Hardcoding course, user, or payment records into production logic.
- Adding dependencies without explaining why they are needed.
- Using real payment processing for this academic project.
