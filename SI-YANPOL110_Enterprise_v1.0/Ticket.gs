/** SI-YANPOL110 - Ticket.gs */
function normalizeSourceCode(sumber) {
  var kode = String(sumber || "CC").toUpperCase();
  var map = { DATANG: "DTG", PATROLI: "PAT", RADIO: "RAD", APLIKASI: "APP", INSTANSI: "INS" };
  return map[kode] || kode;
}

function generateTicketId(sumber) {
  var kode = normalizeSourceCode(sumber);
  var dateKey = formatTanggalKey(new Date());
  var key = "LAST_TICKET_" + kode;
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var lastNumber = Number(getSetting(key) || 0);
    var nextNumber = lastNumber + 1;
    updateSetting(key, nextNumber);
    return CONFIG.TICKET_PREFIX + "-" + kode + "-" + dateKey + "-" + padNumber(nextNumber, 6);
  } finally {
    lock.releaseLock();
  }
}
