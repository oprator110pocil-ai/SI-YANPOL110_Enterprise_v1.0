/** SI-YANPOL110 - Laporan.gs */
function simpanLaporan(data) {
  try {
    var t = now();
    var sumber = data.Sumber || "CC";
    var ticketId = generateTicketId(sumber);
    var row = {
      TicketID: ticketId,
      Tanggal: formatTanggal(t),
      Jam: formatJam(t),
      Sumber: sumber,
      Pelapor: data.Pelapor || "",
      Telepon: data.Telepon || "",
      Alamat: data.Alamat || "",
      Wilayah: data.Wilayah || data.Polsek || "",
      Polsek: data.Polsek || data.Wilayah || "",
      Kecamatan: data.Kecamatan || "",
      DesaKelurahan: data.DesaKelurahan || "",
      Kategori: data.Kategori || "",
      Prioritas: data.Prioritas || "Sedang",
      SLA: data.SLA || "30",
      Kronologi: data.Kronologi || "",
      Unit: data.Unit || data.UnitTujuan || "",
      UnitTujuan: data.UnitTujuan || data.Unit || "",
      Status: data.Status || "Menunggu",
      Petugas: data.Petugas || "",
      Latitude: data.Latitude || "",
      Longitude: data.Longitude || "",
      Foto: data.Foto || "",
      Audio: data.Audio || "",
      Operator: data.Operator || "",
      WaktuInput: formatTanggalJam(t),
      WaktuDelegasi: "",
      WaktuSelesai: "",
      Catatan: data.Catatan || "",
      LastUpdate: formatTanggalJam(t)
    };
    appendData(SHEET.LAPORAN, row);
    addLog(data.Operator || "", "INPUT", "Laporan", "Input laporan " + ticketId);
    return success(row, "Laporan berhasil disimpan.");
  } catch (err) { return failed(err.message); }
}

function getLaporanTerbaru(limit) {
  var data = getAllData(SHEET.LAPORAN);
  return data.slice(-Number(limit || 10)).reverse();
}

function getDashboardStats() {
  var data = getAllData(SHEET.LAPORAN);
  var today = formatTanggal(new Date());
  var todayRows = data.filter(function(r){ return String(r.Tanggal) === today; });
  return success({
    totalToday: todayRows.length,
    menunggu: todayRows.filter(function(r){return String(r.Status).toLowerCase().indexOf('menunggu')>=0;}).length,
    diproses: todayRows.filter(function(r){return String(r.Status).toLowerCase().indexOf('proses')>=0;}).length,
    selesai: todayRows.filter(function(r){return String(r.Status).toLowerCase().indexOf('selesai')>=0;}).length,
    latest: data.slice(-8).reverse()
  });
}
