/**
 * Google Apps Script for Ananthanunni & Gayathri — Engagement RSVP Integration
 *
 * Instructions:
 * 1. Create a new Apps Script project at https://script.google.com
 * 2. Paste this entire file into Code.gs and save.
 * 3. Run `setupSpreadsheet()` once from the Apps Script editor and authorize permissions.
 * 4. Open Project Settings -> Script Properties to view your SPREADSHEET_ID and WEBHOOK_SECRET.
 * 5. Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone).
 * 6. Add the Web app URL as `GOOGLE_SHEETS_WEBHOOK_URL` and `WEBHOOK_SECRET` as `RSVP_WEBHOOK_SECRET` in your Next.js `.env.local`.
 */

const SHEET_NAME = "RSVPs";
const SPREADSHEET_TITLE = "Ananthanunni & Gayathri - Engagement RSVPs";

function setupSpreadsheet() {
  const props = PropertiesService.getScriptProperties();
  let spreadsheetId = props.getProperty("SPREADSHEET_ID");
  let ss;

  if (spreadsheetId) {
    try {
      ss = SpreadsheetApp.openById(spreadsheetId);
    } catch (err) {
      ss = null;
    }
  }

  if (!ss) {
    ss = SpreadsheetApp.create(SPREADSHEET_TITLE);
    spreadsheetId = ss.getId();
    props.setProperty("SPREADSHEET_ID", spreadsheetId);
  }

  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.getSheets()[0];
    sheet.setName(SHEET_NAME);
  }

  // Set up headers if row 1 is empty
  const headers = [
    "Guest Name",
    "Phone Number",
    "RSVP Response",
    "Submission Date",
    "Submission Time",
    "Wishes / Message",
  ];
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet
    .getRange(1, 1, 1, headers.length)
    .setFontWeight("bold")
    .setBackground("#F6F0E3")
    .setFontColor("#292720");
  sheet.setFrozenRows(1);

  // Format Phone Number column as plain text to preserve +91 prefix
  sheet.getRange("B:B").setNumberFormat("@");

  // Summary block in columns G & H
  const summaryRows = [
    ["RSVP Summary", "Count"],
    ["Total YES", '=COUNTIF(C2:C,"YES")'],
    ["Total NO", '=COUNTIF(C2:C,"NO")'],
    ["Total Responses", "=COUNTA(C2:C)"],
  ];
  sheet.getRange(1, 7, 4, 2).setValues(summaryRows);
  sheet
    .getRange(1, 7, 1, 2)
    .setFontWeight("bold")
    .setBackground("#EDE4D0")
    .setFontColor("#292720");
  sheet.getRange(2, 7, 3, 1).setFontWeight("bold");

  sheet.autoResizeColumns(1, 8);

  // Generate a webhook secret if one is not yet set
  let secret = props.getProperty("WEBHOOK_SECRET");
  if (!secret) {
    secret = Utilities.getUuid().replace(/-/g, "");
    props.setProperty("WEBHOOK_SECRET", secret);
  }

  Logger.log("Spreadsheet URL: " + ss.getUrl());
  Logger.log("SPREADSHEET_ID: " + spreadsheetId);
  Logger.log("WEBHOOK_SECRET: " + secret);
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    // Wait up to 10 seconds to serialize concurrent RSVP submissions
    lock.waitLock(10000);

    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ status: "ERROR", message: "Empty request body." });
    }

    const payload = JSON.parse(e.postData.contents);
    const props = PropertiesService.getScriptProperties();
    const expectedSecret = props.getProperty("WEBHOOK_SECRET");

    if (expectedSecret && payload.secret !== expectedSecret) {
      return jsonResponse({ status: "ERROR", message: "Unauthorized." });
    }

    const spreadsheetId = props.getProperty("SPREADSHEET_ID");
    if (!spreadsheetId) {
      return jsonResponse({
        status: "ERROR",
        message: "Spreadsheet not initialized. Run setupSpreadsheet() first.",
      });
    }

    const guestName = String(payload.guestName || "").trim();
    const phoneNumber = normalizeIndianPhone(String(payload.phoneNumber || ""));
    const response = String(payload.response || "")
      .trim()
      .toUpperCase();
    const submissionDate = String(payload.submissionDate || "").trim();
    const submissionTime = String(payload.submissionTime || "").trim();
    const message = String(payload.message || "").trim().slice(0, 280);

    if (!guestName || !phoneNumber || (response !== "YES" && response !== "NO")) {
      return jsonResponse({
        status: "ERROR",
        message: "Invalid RSVP payload.",
      });
    }

    const ss = SpreadsheetApp.openById(spreadsheetId);
    const sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      return jsonResponse({
        status: "ERROR",
        message: "RSVPs sheet tab not found.",
      });
    }

    const lastRow = sheet.getLastRow();
    let targetRow = lastRow + 1;
    let isUpdate = false;

    if (lastRow >= 2) {
      const existingPhones = sheet
        .getRange(2, 2, lastRow - 1, 1)
        .getValues()
        .map((row) => normalizeIndianPhone(String(row[0] || "")));

      const existingIndex = existingPhones.indexOf(phoneNumber);
      if (existingIndex !== -1) {
        targetRow = existingIndex + 2;
        isUpdate = true;
      }
    }

    const now = new Date();
    const fallbackDate = Utilities.formatDate(now, "Asia/Kolkata", "dd MMM yyyy");
    const fallbackTime = Utilities.formatDate(now, "Asia/Kolkata", "hh:mm:ss a");

    const range = sheet.getRange(targetRow, 1, 1, 6);
    range.setNumberFormats([["@", "@", "@", "@", "@", "@"]]);
    range.setValues([
      [
        guestName,
        phoneNumber,
        response,
        submissionDate || fallbackDate,
        submissionTime || fallbackTime,
        message,
      ],
    ]);

    SpreadsheetApp.flush();

    return jsonResponse({ status: isUpdate ? "UPDATED" : "SUCCESS", updated: isUpdate });
  } catch (err) {
    return jsonResponse({
      status: "ERROR",
      message: err && err.message ? err.message : "Unexpected server error.",
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (releaseErr) {
      // Lock was not held
    }
  }
}

function normalizeIndianPhone(raw) {
  const cleaned = raw.replace(/[\s\-().]/g, "");
  let digits = cleaned;
  if (digits.indexOf("+91") === 0) {
    digits = digits.slice(3);
  } else if (digits.indexOf("91") === 0 && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.indexOf("0") === 0 && digits.length === 11) {
    digits = digits.slice(1);
  }
  if (!/^[6-9]\d{9}$/.test(digits)) {
    return "";
  }
  return "+91" + digits;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
