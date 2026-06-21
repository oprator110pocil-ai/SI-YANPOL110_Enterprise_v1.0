/** SI-YANPOL110 - Delegasi.gs */
function simpanDelegasi(data) {
  try {
    appendData(SHEET.DELEGASI, {
      DelegasiID: "DLG-" + formatTanggalKey(new Date()) + "-" + new Date().getTime(),
      TicketID: data.TicketID || "",
      UnitTujuan: data.UnitTujuan || "",
      TanggalDelegasi: formatTanggal(new Date()),
      JamDelegasi: formatJam(new Date()),
      Petugas: data.Petugas || "",
      Status: data.Status || "Didelegasikan",
      Keterangan: data.Keterangan || ""
    });
    return success(null, "Delegasi berhasil disimpan.");
  } catch (err) { return failed(err.message); }
}
