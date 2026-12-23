# Preview lokal sebelum publish

Situs dibangun dengan Jekyll 4. Ada dua cara preview: Docker (tanpa memasang Ruby) atau Ruby/Bundler langsung.

## Opsi A — Docker (disarankan jika Ruby belum terpasang)

Jalankan dari root repositori:

```bash
# 1. Build sekali untuk memastikan tidak ada error
docker run --rm -v "$PWD":/srv/jekyll -w /srv/jekyll jekyll/jekyll:4 \
  sh -c "bundle install && bundle exec jekyll build"

# 2. Jalankan server preview di http://localhost:4000
docker run --rm -it -p 4000:4000 -v "$PWD":/srv/jekyll -w /srv/jekyll jekyll/jekyll:4 \
  sh -c "bundle install && bundle exec jekyll serve --host 0.0.0.0 --port 4000"
```

Buka `http://localhost:4000/` (EN) dan `http://localhost:4000/id/` (ID).

Catatan: `jekyll/jekyll:4` mengunduh gem saat pertama kali `bundle install`, jadi butuh koneksi internet. Jika ingin lebih cepat, pasang Ruby 3.3 + Bundler lalu pakai Opsi B.

## Opsi B — Ruby langsung

Butuh Ruby 3.x dan Bundler:

```bash
bundle install
bundle exec jekyll serve
```

Build saja (tanpa server):

```bash
bundle exec jekyll build
```

Hasil build ada di `_site/` (tidak di-commit; sudah masuk `.gitignore`).

## Yang perlu dicek sebelum publish

1. `_site/projects/<slug>/index.html` dan `_site/id/projects/<slug>/index.html` muncul untuk proyek baru.
2. Proyek dengan `status` selain `published` (atau `visibility` bukan `public`, atau `published: false`) **tidak** ada di `_site/`.
3. `_site/sitemap.xml` memuat URL proyek dan kategori baru.
4. Halaman Projects menampilkan kartu dan tombol filter kategori yang benar.
5. Teks Indonesia tampil benar di URL `/id/...` (cek pemisah `<!-- lang:id -->`).

## Deploy ke GitHub Pages

Workflow ada di `.github/workflows/pages.yml` dan berjalan setiap push ke `master`.

Sekali saja, di repositori GitHub:

1. Buka **Settings → Pages**.
2. Pada **Build and deployment → Source**, pilih **GitHub Actions**.

Setelah itu setiap push ke `master` otomatis membangun Jekyll (termasuk plugin di `_plugins/`) dan men-deploy ke GitHub Pages. Tidak perlu database atau server backend.

## Preview dengan VS Code Live Server (port 5500)

Live Server tidak bisa menjalankan Jekyll, jadi jangan arahkan ke root repositori: yang tampil hanya front matter mentah (`layout: home ...`).

Repositori ini sudah berisi `.vscode/settings.json` dengan `"liveServer.settings.root": "/_site"`. Langkahnya:

1. Build dulu: `docker run --rm -v "$PWD":/srv/jekyll -w /srv/jekyll jekyll/jekyll:4 sh -c "bundle install && bundle exec jekyll build"`.
2. Di VS Code, hentikan lalu jalankan lagi Live Server (**Go Live**). Jika muncul prompt untuk reload setting, pilih reload.
3. Buka `http://127.0.0.1:5500/`.

Live Server hanya menyajikan hasil build dan tidak otomatis build ulang. Setelah mengubah `_projects/`, `_docs`, layout, atau data, jalankan build lagi lalu refresh. Untuk auto-rebuild, pakai Opsi A/B di atas (`http://localhost:4000`).

## Troubleshooting

- **Proyek tidak muncul**: pastikan ketiga syarat terpenuhi (`status: published`, `visibility: public`, `published: true`) dan slug file sama dengan field `slug`.
- **Error YAML**: periksa indentasi dan tanda kutip pada front matter. Teks yang mengandung `:` atau `#` harus dikutip.
- **Halaman ID masih berbahasa Inggris**: tambahkan `<!-- lang:id -->` lalu tulis isi versi Indonesia setelahnya.
- **Perubahan plugin tidak terbaca**: hentikan dan jalankan ulang `jekyll serve`.
