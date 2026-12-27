import { invitation as inv } from "../data";

type Entry =
  | { type: "rsvp"; name: string; attending: boolean; guests: number; invitedAs: string }
  | { type: "wish"; name: string; message: string; invitedAs: string };

/** Saves an RSVP or wish to the Google Sheet. Throws unless the sheet confirms it was saved. */
export async function saveToSheet(entry: Entry) {
  if (!inv.sheetUrl) throw new Error("sheetUrl is not set in app/data.ts");
  // no JSON content-type header: Apps Script cannot answer the CORS preflight it would trigger
  const res = await fetch(inv.sheetUrl, { method: "POST", credentials: "omit", body: JSON.stringify(entry) });
  const out = await res.json();
  if (!out.ok) throw new Error(out.error || "Could not save");
}

export const SAVE_ERROR = "Sorry, we couldn't send that. Please check your connection and try again.";
