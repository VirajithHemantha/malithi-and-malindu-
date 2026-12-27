/**
 * Malithi & Malindu wedding: saves RSVPs and wishes to Google Sheets.
 * The "RSVP" and "Wishes" tabs and their headers are created automatically.
 */
const SPREADSHEET_ID = 'PASTE_SPREADSHEET_ID_HERE'; // the long id in the sheet's URL, between /d/ and /edit
const TIME_ZONE = 'Asia/Colombo';

const SHEETS = {
  rsvp: {
    name: 'RSVP',
    headers: ['Submitted At', 'Name', 'Attending', 'Number of Guests', 'Invited As'],
    widths: [170, 220, 110, 150, 220],
  },
  wish: {
    name: 'Wishes',
    headers: ['Submitted At', 'Name', 'Wishes', 'Invited As'],
    widths: [170, 220, 480, 220],
  },
};

/** Run this once from the editor: grants permission and creates both tabs. */
function setup() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  Object.keys(SHEETS).forEach(function (type) {
    getOrCreateSheet_(ss, SHEETS[type]);
  });
}

/** Open the web app URL in a browser to check that it is live. */
function doGet() {
  return json_({ ok: true, message: 'RSVP and wishes service is running' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const data = JSON.parse(e.postData.contents);
    const row = buildRow_(data);

    lock.waitLock(20000); // two guests submitting together must not share a row
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    getOrCreateSheet_(ss, SHEETS[data.type]).appendRow(row);
    SpreadsheetApp.flush();

    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: String((err && err.message) || err) });
  } finally {
    lock.releaseLock();
  }
}

function buildRow_(data) {
  const now = Utilities.formatDate(new Date(), TIME_ZONE, 'yyyy-MM-dd HH:mm:ss');
  const name = clean_(data.name, 100);
  if (!name) throw new Error('Name is required');

  if (data.type === 'rsvp') {
    if (typeof data.attending !== 'boolean') throw new Error('Attendance is required');
    const guests = Math.min(20, Math.max(1, Math.floor(Number(data.guests)) || 1));
    return [now, name, data.attending ? 'Yes' : 'No', data.attending ? guests : 0, clean_(data.invitedAs, 120)];
  }

  if (data.type === 'wish') {
    const message = clean_(data.message, 1000);
    if (!message) throw new Error('Message is required');
    return [now, name, message, clean_(data.invitedAs, 120)];
  }

  throw new Error('Unknown submission type');
}

/** Trims text, and stops anything a guest types from running as a spreadsheet formula. */
function clean_(value, maxLength) {
  const text = String(value == null ? '' : value).trim().slice(0, maxLength);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function getOrCreateSheet_(ss, config) {
  const sheet = ss.getSheetByName(config.name) || ss.insertSheet(config.name);
  if (sheet.getLastRow() === 0) {
    sheet
      .getRange(1, 1, 1, config.headers.length)
      .setValues([config.headers])
      .setFontWeight('bold')
      .setFontColor('#FFFFFF')
      .setBackground('#4A6151');
    sheet.setFrozenRows(1);
    config.widths.forEach(function (width, i) {
      sheet.setColumnWidth(i + 1, width);
    });
    sheet.getRange('A2:A').setNumberFormat('yyyy-mm-dd hh:mm:ss');
    if (config.name === 'Wishes') sheet.getRange('C2:C').setWrap(true);
  }
  return sheet;
}

function json_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
