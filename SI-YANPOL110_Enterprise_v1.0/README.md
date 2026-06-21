# SI-YANPOL110 Enterprise v1.0

Sistem Informasi Pelayanan Call Center 110 Polres Metro Bekasi berbasis Google Apps Script + Google Spreadsheet.

## Cara pakai
1. Buat project Google Apps Script.
2. Buat file sesuai nama di ZIP ini.
3. Copy-paste isi setiap file.
4. Pastikan `Config.gs` berisi Spreadsheet ID yang benar.
5. Deploy sebagai Web App.
6. Login default mengikuti sheet `Users`, contoh: `admin / admin110`.

## Catatan
- File `App.html` harus dimuat memakai `loadApp()` di `Code.gs`, bukan `include('App')` langsung dari browser.
- Setelah mengubah kode, gunakan Deploy > Manage deployments > Edit > New version.
