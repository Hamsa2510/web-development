/**
 * Lead form -> Google Sheets (v2)
 *
 * Writes to the tab "Responses" in the spreadsheet this script is attached to.
 * Columns: Timestamp | Name | Email | Phone
 *
 * DEPLOY (important - this setting causes the 401 / sign-in error if wrong):
 *   Deploy > Manage deployments > Edit (pencil) > Version: New version
 *   > Execute as: Me
 *   > Who has access: Anyone   <-- must be "Anyone", NOT "Only myself"
 *   > Deploy
 * Keep the same /exec URL after editing so index.html keeps working.
 */

const SHEET_NAME = 'Responses';
const HEADERS = ['Timestamp', 'Name', 'Email', 'Phone'];

function doGet(e) {
  return handleRequest(e);
}

function doPost(e) {
  return handleRequest(e);
}

function handleRequest(e) {
  try {
    const params = getParams(e);

    // Health check: opening the /exec URL in a browser with no data returns this.
    if (!params.name && !params.email && !params.phone) {
      return jsonResponse({ success: true, status: 'Web app is running' });
    }

    const name = clean(params.name);
    const email = clean(params.email);
    const phone = clean(params.phone);

    if (!name || !email || !phone) {
      return jsonResponse({ success: false, error: 'name, email and phone are required' });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = getOrCreateSheet();
      sheet.appendRow([new Date(), name, email, phone]);
    } finally {
      lock.releaseLock();
    }

    return jsonResponse({ success: true });
  } catch (err) {
    return jsonResponse({ success: false, error: String(err) });
  }
}

/**
 * Reads query-string params (GET) and form or JSON body params (POST).
 */
function getParams(e) {
  const params = {};

  if (e && e.parameter) {
    Object.keys(e.parameter).forEach(function (key) {
      params[key] = e.parameter[key];
    });
  }

  if (e && e.postData && e.postData.contents && e.postData.type === 'application/json') {
    try {
      const body = JSON.parse(e.postData.contents);
      Object.keys(body).forEach(function (key) {
        params[key] = body[key];
      });
    } catch (err) {
      // Malformed JSON is ignored; the required-field check catches missing data.
    }
  }

  return params;
}

function clean(value) {
  return String(value || '').trim();
}

/**
 * Returns the "Responses" sheet, creating it with bold headers if missing.
 */
function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setValues([HEADERS]);
    headerRange.setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
