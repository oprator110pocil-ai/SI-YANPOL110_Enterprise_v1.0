/** SI-YANPOL110 - Code.gs */
function doGet(e) {
  return HtmlService.createTemplateFromFile("Index")
    .evaluate()
    .setTitle(CONFIG.APP_NAME)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

function loadApp() {
  return HtmlService.createTemplateFromFile("App").evaluate().getContent();
}

function testConnection() {
  try {
    var ss = getSpreadsheet();
    return success({
      app: CONFIG.APP_NAME,
      spreadsheet: ss.getName(),
      timezone: ss.getSpreadsheetTimeZone(),
      status: "CONNECTED"
    }, "Koneksi database berhasil.");
  } catch (err) {
    return failed(err.message);
  }
}
