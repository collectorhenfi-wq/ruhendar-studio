# Tutorial lengkap RuHendar Studio
Versi modifikasi RuForma Studio karya @imnotnathan99, lisensi GNU GPL v3.
App selalu terbuka dalam posisi landscape (bisa dibalik kiri atau kanan).

## A. Siapkan
- Akun GitHub, app Termux (dari F-Droid), dan RuHendar-Studio-full.zip di folder Download HP.

## B. Upload ke GitHub
1. Di github.com buat repo PUBLIC kosong bernama `ruhendar-studio` (jangan centang README).
2. Di Termux, jalankan satu per satu:

       pkg update && pkg install git gh unzip
       termux-setup-storage
       unzip -o ~/storage/downloads/RuHendar-Studio-full.zip -d ~
       cd ~/ruhendar-studio
       gh auth login
       gh auth setup-git
       git config --global user.name "Hendar"
       git config --global user.email "EMAIL-KAMU"
       git init -b main
       git add .
       git commit -m "RuHendar Studio"
       git remote add origin https://github.com/USERNAME/ruhendar-studio.git
       git push -u origin main

Ganti USERNAME dan EMAIL-KAMU. Saat `gh auth login` pilih GitHub.com > HTTPS > web browser.

## C. Build APK
1. Repo > Actions > Build RuHendar APK. Build jalan sendiri setelah push.
2. Tunggu centang hijau (build pertama bisa lama).
3. Buka hasil build > Artifacts > RuHendar-Studio.
4. Ekstrak, pasang RuHendar-Studio.apk, izinkan sumber tidak dikenal.

## D. Pakai aplikasi
1. Pilih Empty scene (kosong) atau Dummy scene (latihan karakter).
2. Pilih bagian di Explorer, ubah di Properties.
3. Texturix untuk tekstur, Animate untuk animasi.
4. Simpan proyek. Download untuk ekspor: GLB (detail) atau RBXM (Roblox Studio).

## E. Server MCP sendiri (untuk 185 tools)
Server bawaan milik pembuat asli dan hanya punya tool bawaan.
1. cloudflare.com > My Profile > API Tokens > Create Token > "Edit Cloudflare Workers". Salin tokennya.
2. Di Cloudflare buka Workers & Pages: buat subdomain workers.dev (sekali saja) dan salin Account ID.
   Lalu Repo > Settings > Secrets and variables > Actions > buat dua secret: CLOUDFLARE_API_TOKEN dan CLOUDFLARE_ACCOUNT_ID.
3. Actions > Deploy server MCP > Run workflow.
4. Buka log, salin alamat yang berakhiran workers.dev.
5. Di app: AI > Server > isi alamat itu > Connect > Copy link.
6. Tempel link di pengaturan MCP asisten AI, lalu tekan Approve di app.

Link itu rahasia. Kalau bocor, tekan New link.

Contoh perintah: "Pakai prefab_house, prefab_tree, dan paint_brick untuk bikin desa, lalu view_corner."

## F. Kalau error
Update repo yang sudah ada dengan zip baru:

    unzip -o ~/storage/downloads/RuHendar-Studio-full.zip -d ~
    cd ~/ruhendar-studio
    git add -A && git commit -m "perbaikan" && git push

- Push ditolak "workflow scope": `gh auth refresh -h github.com -s workflow`, lalu push lagi.
- `rejected (fetch first)`: `git pull --rebase`, lalu push lagi.
- Workflow tidak muncul di Actions: folder .github harus ada di akar repo, bukan di dalam folder lain.
- Actions merah: buka hasil build, gulir ke bagian Summary "Error build" / "Error deploy", screenshot, kirim.
- "workers.dev subdomain": buat dulu di Cloudflare > Workers & Pages.
- "Authentication error": buat ulang token dengan template Edit Cloudflare Workers, cek Account ID.
- "App not installed": ekspor proyek, hapus RuHendar lama, pasang lagi.
- AI tidak konek: cek alamat server, biarkan app terbuka, tekan New link lalu tempel ulang.

## G. Kalau APK dibagikan
Source code tetap terbuka, lisensi tetap GPL v3, kredit pembuat asli jangan dihapus.
Model "Crash Dummy" berlisensi CC BY-NC: tidak untuk komersial.
