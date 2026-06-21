/** SI-YANPOL110 - Database.gs */
function getSpreadsheet() {
  return SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
}

function getSheet(sheetName) {
  var ss = getSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) throw new Error("Sheet tidak ditemukan: " + sheetName);
  return sheet;
}

function getAllData(sheetName) {
  var sheet = getSheet(sheetName);
  var values = sheet.getDataRange().getValues();
  if (values.length <= 1) return [];
  var headers = values[0];
  return values.slice(1).filter(function(r){return r.join("") !== "";}).map(function(row){
    var obj = {};
    headers.forEach(function(h, i){ obj[String(h).trim()] = row[i]; });
    return obj;
  });
}

function appendData(sheetName, dataObject) {
  var sheet = getSheet(sheetName);
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var row = headers.map(function(header){ return dataObject[String(header).trim()] || ""; });
  sheet.appendRow(row);
  return true;
}

function getSetting(key) {
  var rows = getSheet(SHEET.SETTING).getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === key) return rows[i][1];
  }
  return null;
}

function updateSetting(key, value) {
  var sheet = getSheet(SHEET.SETTING);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === key) {
      sheet.getRange(i + 1, 2).setValue(value);
      return true;
    }
  }
  sheet.appendRow([key, value, "Auto generated"]);
  return true;
}

function addLog(username, aksi, modul, keterangan) {
  try {
    appendData(SHEET.LOG, {
      Timestamp: formatTanggalJam(new Date()),
      Username: username || "",
      Aksi: aksi || "",
      Modul: modul || "",
      Keterangan: keterangan || ""
    });
  } catch(e) {}
}
