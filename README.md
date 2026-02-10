# SentinelDAO: AI-Powered Governance Simulation

![SentinelDAO Banner](https://img.shields.io/badge/Status-Simulation%20Ready-green)

**SentinelDAO** adalah platform **Governance (Tata Kelola) Cerdas** yang dirancang untuk membantu orang awam berpartisipasi dalam organisasi digital (DAO) dengan aman dan percaya diri.

Sistem ini bertindak sebagai **"Asisten Pribadi & Satpam Digital"** Anda saat menghadapi proposal teknis yang rumit.

![Landing Page Preview](public/screenshots/landing.png)

---

## 🚀 Fitur Utama

### 1. 🤖 Analisis AI Instan
Tidak perlu pusing membaca kode program atau dokumen hukum yang tebal.
*   **Peringkas**: AI menerjemahkan bahasa teknis menjadi bahasa manusia yang sederhana.
*   **Deteksi Resiko**: AI memberi peringatan MERAH jika ada potensi penipuan atau bahaya dalam proposal.
*   **Rekomendasi**: AI memberi saran (Setuju/Tolak) berdasarkan analisis keamanan.

### 2. ⚡ Dashboard "Pusat Komando"
![Dashboard Preview](public/screenshots/dashboard.png)
Tampilan bersih yang memisahkan hal penting dan tidak penting.
*   **Smart Filter**: Hanya menampilkan proposal **AKTIF** yang butuh tindakan Anda segera.
*   **Statistik**: Melihat saldo kas organisasi dan kekuatan voting Anda secara real-time.

### 3. 🗳️ Simulasi Voting (Tanpa Resiko)
Belajar menjadi pengelola organisasi tanpa takut salah pencet atau kehilangan uang.
*   **Tanpa Gas Fee**: Voting gratis dalam mode simulasi.
*   **Real-time Feedback**: Lihat persentase dukungan berubah sesaat setelah Anda voting.

### 4. 📝 Pembuatan Proposal Mandiri
Siapapun bisa menjadi inisiator perubahan.
*   Buat usulan baru melalui formulir yang mudah.
*   Sistem otomatis menyimpan proposal Anda (lokal) dan AI langsung menganalisisnya.

---

## 🛠️ Cara Menjalankan Sistem

Pastikan Anda sudah menginstal **Node.js** di komputer Anda.

1.  **Install dependencies** (hanya perlu sekali):
    ```bash
    npm install
    ```

2.  **Jalankan Aplikasi**:
    ```bash
    npm run dev
    ```

3.  **Buka di Browser**:
    Kunjungi `http://localhost:3000`

---

## 🎮 Panduan Penggunaan (Walkthrough)

1.  **Masuk ke Sistem**:
    *   Klik tombol **"Connect Wallet"** di pojok kanan atas.
    *   (Tidak perlu punya MetaMask, ini mode simulasi).

2.  **Membaca & Voting**:
    *   Pilih salah satu proposal di **Dashboard**.
    *   Baca **"AI Analysis"** di sebelah kanan layar.
    *   Klik **Vote YES** atau **NO**. Lihat hasilnya berubah!

3.  **Membuat Proposal**:
    *   Klik tombol **"New Proposal"** di Dashboard.
    *   Isi Judul (misal: "Makan Siang Gratis untuk DAO").
    *   Isi Deskripsi.
    *   Klik **Submit**.
    *   Cek Dashboard, proposal Anda sudah muncul!

---

## ⚙️ Teknologi

*   **Framework**: Next.js 16 (App Router)
*   **Bahasa**: TypeScript
*   **Styling**: Tailwind CSS / Shadcn
*   **Animasi**: Framer Motion
*   **Mode**: Full Simulation (Local storage persistence)

---

**© 2026 SentinelDAO Team**
_Making Decentralization Accessible for Everyone._
