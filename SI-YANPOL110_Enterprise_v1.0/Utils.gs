/** SI-YANPOL110 - Utils.gs */
function formatTanggal(date) { return Utilities.formatDate(new Date(date), CONFIG.TIMEZONE, "dd MMMM yyyy"); }
function formatTanggalKey(date) { return Utilities.formatDate(new Date(date), CONFIG.TIMEZONE, "yyyyMMdd"); }
function formatJam(date) { return Utilities.formatDate(new Date(date), CONFIG.TIMEZONE, "HH:mm:ss"); }
function formatTanggalJam(date) { return Utilities.formatDate(new Date(date), CONFIG.TIMEZONE, "dd MMMM yyyy HH:mm:ss"); }
function padNumber(number, length) { return String(number).padStart(length || 6, "0"); }
function now() { return new Date(); }
function success(data, message) { return { success: true, message: message || "Berhasil", data: data || null }; }
function failed(message) { return { success: false, message: message || "Terjadi kesalahan", data: null }; }
