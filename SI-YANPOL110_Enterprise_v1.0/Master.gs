/** SI-YANPOL110 - Master.gs */
function getMasterData() {
  return success({
    sumber: safeGet(SHEET.MASTER_SUMBER),
    kategori: safeGet(SHEET.MASTER_KATEGORI),
    unit: safeGet(SHEET.MASTER_UNIT)
  });
}
function safeGet(sheetName) { try { return getAllData(sheetName); } catch(e) { return []; } }
