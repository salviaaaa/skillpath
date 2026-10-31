# SkillPath — Vibe Coding Documentation Pack

Dokumentasi awal untuk proyek **Development of a Web-Based Skill Assessment and Training Enrollment System with Rule-Based Program Recommendation**.

## Tujuan paket
Dokumen ini menjadi sumber konteks sebelum implementasi menggunakan AI coding assistant. Isinya diturunkan dari project proposal SkillPath dan tidak menganggap fitur atau keputusan yang belum dijelaskan sebagai fakta final.

## Kondisi proyek saat paket dibuat
- Figma: sebagian besar halaman wireframe/desain sudah tersedia.
- GitHub: repository sudah ada.
- React application: belum dibuat.
- Supabase project: belum dibuat.

Status di atas adalah status kerja yang diinformasikan terpisah dari proposal, bukan isi proposal.

## Dokumen
| File | Kegunaan |
|---|---|
| `01_PRD.md` | Tujuan, pengguna, scope, fitur, dan requirement |
| `02_USER_FLOWS.md` | Alur utama User dan Admin |
| `03_TECHNICAL_SPEC.md` | Tech stack, arsitektur, setup, dan batasan implementasi |
| `04_DATABASE_AND_DATA_MODEL.md` | Entitas, relasi, dan catatan skema database |
| `05_BUSINESS_RULES.md` | Aturan asesmen, rekomendasi, enrollment, pembayaran, progres, sertifikat |
| `06_TEST_PLAN.md` | Strategi dan contoh test case awal |
| `07_AI_CODING_RULES.md` | Instruksi tetap untuk AI coding assistant |
| `08_INITIAL_VIBE_CODING_PROMPT.md` | Prompt awal untuk meminta AI menganalisis sebelum coding |
| `09_OPEN_QUESTIONS.md` | Keputusan yang perlu dikonfirmasi sebelum implementasi |

## Cara menggunakan
1. Baca `01_PRD.md` dan `09_OPEN_QUESTIONS.md`.
2. Cocokkan alur di dokumen dengan desain Figma yang tersedia.
3. Konfirmasi keputusan yang masih terbuka sebelum meminta AI membuat fitur terkait.
4. Mulai dari setup aplikasi dan fondasi teknis; jangan meminta AI membangun seluruh aplikasi sekaligus.
5. Kerjakan satu fitur per iterasi: rencana → implementasi → jalankan → uji → review → commit.

## Prinsip akurasi
- Proposal menyebut React, Supabase, dan PostgreSQL.
- Dummy payment hanya simulasi; jangan mengintegrasikan pembayaran sungguhan.
- Rekomendasi bersifat rule-based, bukan AI/ML recommendation.
- Data dan hasil tes tidak boleh diklaim berhasil sebelum benar-benar diuji.
- Jangan memasukkan credential, API key, atau secret ke repository.
- Dokumen ini mencatat ketidakjelasan proposal sebagai pertanyaan, bukan mengarang jawabannya.
