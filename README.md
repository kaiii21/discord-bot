# Panduan Setting Bot Discord Auto-Reply

Bot ini berfungsi untuk membalas pesan secara otomatis ketika Anda sedang offline atau sibuk. Balasan akan terkirim jika:
1. Seseorang mengirimi bot ini pesan pribadi (Direct Message/DM).
2. Seseorang me-mention/men-tag akun Anda di server (grup) tempat bot ini berada.

## Langkah-Langkah Penggunaan

### 1. Dapatkan Discord Bot Token
- Buka [Discord Developer Portal](https://discord.com/developers/applications).
- Klik tombol **"New Application"** di kanan atas dan beri nama aplikasi Anda (misalnya: "Asisten Pribadi").
- Setelah aplikasi dibuat, masuk ke menu **"Bot"** di sebelah kiri.
- **PENTING**: Scroll ke bawah dan cari bagian **"Privileged Gateway Intents"**.
  - Nyalakan **"Message Content Intent"**. (Tanpa ini bot tidak bisa membaca pesan).
  - Simpan perubahan.
- Scroll kembali ke atas dan klik tombol **"Reset Token"** atau **"Copy"** di bawah tulisan *Token*. (Ini adalah `DISCORD_TOKEN` Anda).

### 2. Dapatkan User ID Anda Sendiri
- Di aplikasi Discord Anda, masuk ke **Settings (Pengaturan)** > **Advanced (Lanjutan)**.
- Nyalakan **"Developer Mode"**.
- Tutup pengaturan. Cari profil Anda sendiri di chat manapun (atau di daftar member di sebelah kanan).
- Klik kanan nama Anda dan pilih **"Copy User ID"** (Salin ID Pengguna). (Ini adalah `USER_ID` Anda).

### 3. Konfigurasi Bot
- Buka folder `c:\projek kecil\discord-bot`.
- Ubah nama file `.env.example` menjadi `.env`.
- Buka file `.env` dan masukkan Token serta User ID yang baru saja Anda dapatkan.
  ```env
  DISCORD_TOKEN=MTE2NjA...
  USER_ID=123456789012345678
  ```

### 4. Masukkan Bot ke Server Anda
- Kembali ke [Discord Developer Portal](https://discord.com/developers/applications).
- Pilih aplikasi bot Anda.
- Masuk ke menu **"OAuth2"** > **"URL Generator"**.
- Di bagian *Scopes*, centang **`bot`**.
- Di bagian *Bot Permissions*, centang **`Read Messages/View Channels`**, **`Send Messages`**, dan **`Read Message History`**.
- Copy URL yang muncul di bagian paling bawah.
- Buka URL tersebut di browser untuk mengundang bot ke server Discord Anda.

### 5. Jalankan Bot
- Di terminal (atau Command Prompt) pada folder `discord-bot`, jalankan:
  ```bash
  node index.js
  ```
- Jika berhasil, akan muncul pesan di terminal:
  `🤖 Bot telah online sebagai: NamaBot#1234`
  `✅ Siap membalas pesan untuk user dengan ID: ...`
