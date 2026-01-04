**Project A**

**Inti Project:**  
Sebuah web tools untuk trader ritel yang merangkum prospektus IPO jadi skor risiko dan komentar singkat berbasis AI, supaya user bisa cepat tahu apakah IPO ini aman atau berbahaya tanpa baca dokumen panjang.

**Tech Stacks:**  
Next JS, TypeScript, Supabase, Gemini AI, Tailwind, Shadcn, Recharts, Vercel. 

**User flow:**  
Admin menginput data IPO dan teks prospektus lalu menjalankan analisis AI dan menyimpannya ke database, sedangkan user hanya membuka website untuk melihat skor risiko, grafik valuasi, dan komentar AI tanpa bisa menginput atau memanggil AI.

**Fitur utama:**  
Fitur inti terdiri dari skor risiko IPO berbasis valuasi dan penggunaan dana, komentar AI singkat dengan bahasa sederhana dan tajam, serta perbandingan IPO dengan saham sejenis agar user bisa menilai apakah harga IPO masuk akal.

## **USER STORY**

**Admin Stories**

**US-ADMIN-01 — Input Data IPO**  
Sebagai Admin, saya ingin menginput data IPO (harga, PER, PBV, DER, dll), supaya sistem punya data dasar untuk dianalisis.

* **Acceptance Criteria:**  
  * Form input angka tersedia  
  * Validasi angka (tidak boleh string/kosong)  
  * Data tersimpan di database

**US-ADMIN-02 — Input Teks Prospektus**  
Sebagai Admin, saya ingin menempelkan teks “Penggunaan Dana” dan “Faktor Risiko”, supaya AI bisa menganalisis risiko non-angka.

* **Acceptance Criteria:**  
  * Textarea besar tersedia  
  * Bisa paste teks panjang  
  * Data tersimpan

**US-ADMIN-03 — Jalankan Analisis AI**  
Sebagai Admin, saya ingin menjalankan analisis AI sekali klik, supaya sistem menghasilkan skor risiko dan komentar singkat.

* **Acceptance Criteria:**  
  * Tombol “Analisa”  
  * AI hanya bisa dipanggil admin  
  * Hasil AI disimpan ke database  
  * Tidak ada analisa ulang jika data tidak berubah

**US-ADMIN-04 — Publish IPO**  
Sebagai Admin, saya ingin mempublish hasil analisa IPO, supaya bisa dilihat oleh user.

* **Acceptance Criteria:**  
  * Status IPO bisa diubah (draft → published)  
  * IPO published muncul di halaman user

**User Stories (Trader)**

**US-USER-01 — Lihat Daftar IPO**  
Sebagai User, saya ingin melihat daftar IPO yang sedang berjalan, supaya bisa memilih IPO yang ingin dianalisis.

* **Acceptance Criteria:**  
  * Daftar IPO tampil  
  * Ada badge status risiko (Hijau/Kuning/Merah)

**US-USER-02 — Lihat Detail IPO**  
Sebagai User, saya ingin melihat detail IPO, supaya tahu apakah IPO ini aman atau berisiko.

* **Acceptance Criteria:**  
  * Skor risiko tampil jelas  
  * Grafik valuasi tampil  
  * Komentar AI tampil singkat & jelas

**US-USER-03 — Bandingkan dengan Saham Sejenis**  
Sebagai User, saya ingin melihat perbandingan IPO dengan saham sejenis, supaya tahu apakah harga IPO masuk akal.

* **Acceptance Criteria:**  
  * Perbandingan PER/PBV tampil  
  * Ada kesimpulan singkat (lebih mahal / lebih murah)

## 

## **TASK TEKNIS**

**Backend & Database**

**TASK-BE-01 — Setup Supabase**

* Buat project Supabase  
* Setup PostgreSQL  
* Setup Auth (role: admin, user)

**TASK-BE-02 — Desain Tabel IPO**  
Kolom utama:

* id  
* ticker  
* company\_name  
* ipo\_price  
* per\_value  
* pbv\_value  
* der\_value  
* prospektus\_usage  
* prospektus\_risk  
* ai\_analysis\_raw  
* ai\_comment  
* risk\_score  
* status

**TASK-BE-03 — Endpoint Analisa AI (Admin Only)**

* Protected API route (admin)  
* Kirim prompt ke Gemini  
* Terima response JSON  
* Simpan ke database

**TASK-BE-04 — Logika Skor Risiko**

* Hitung skor valuasi  
* Gabungkan hasil AI  
* Normalisasi ke 0–100  
* Tentukan status warna

**Frontend (Admin)**

**TASK-FE-A-01 — Admin Dashboard**

* Halaman login admin  
* Form input data IPO  
* Form input teks prospektus

**TASK-FE-A-02 — Trigger Analisa**

* Tombol “Analisa Bahaya”  
* Loading state  
* Notifikasi sukses/gagal

**TASK-FE-A-03 — Preview Hasil**

* Tampilkan skor risiko  
* Tampilkan komentar AI  
* Tombol publish

**Frontend (User)**

**TASK-FE-U-01 — Landing Page**

* List IPO  
* Badge status risiko  
* Sorting sederhana

**TASK-FE-U-02 — Detail Page IPO**

* Skor risiko (angka \+ warna)  
* Grafik valuasi (Recharts)  
* Komentar AI (highlight)

**TASK-FE-U-03 — Peer Comparison**

* Ambil data saham sejenis  
* Hitung selisih valuasi  
* Tampilkan kesimpulan singkat

 **Security & Cost Control**

**TASK-SEC-01 — Proteksi AI Endpoint**

* Cek role admin  
* Block request dari user biasa

**TASK-SEC-02 — Cache Hasil AI**

* Cek apakah analisa sudah ada  
* Skip AI call jika data sama.