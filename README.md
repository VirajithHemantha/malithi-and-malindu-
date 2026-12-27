# Wedding Invitation — Malithi & Malindu

Next.js 15 + Tailwind CSS v4 + Framer Motion digital wedding invitation.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit the content

All names, dates, events, venue, dress code, contacts and photos are in `app/data.ts`.
Images live in `public/photos` and `public/eucalyptus-seal`.

## Guest links

Open `/admin` to create a personalised link and WhatsApp message for each guest.

## RSVPs and wishes (Google Sheets)

1. In the Google Sheet: Extensions > Apps Script. Paste in `google-apps-script/Code.gs`, set `SPREADSHEET_ID`, and save.
2. Run `setup` once and allow access. This creates the RSVP and Wishes tabs.
3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
4. Paste the web app URL (ending in `/exec`) into `sheetUrl` in `app/data.ts`.
