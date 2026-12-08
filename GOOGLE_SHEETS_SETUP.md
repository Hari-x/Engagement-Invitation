# Google Sheets RSVP Integration Setup

This website uses a **Google Apps Script** Web App backed by `LockService` and a server-side Next.js API route (`/api/rsvp`) to securely record RSVPs into a private Google Sheet while preventing duplicate phone numbers and race conditions.

> **Status:** The Google Apps Script and Next.js API endpoint are ready, but **not yet connected** to a live Google Sheet until you complete the authorization steps below.

---

## Step 1: Create the Google Apps Script Project

1. Sign in to the Google account that should own the private RSVP spreadsheet.
2. Open [https://script.google.com](https://script.google.com) and click **New project**.
3. Rename the project (e.g., `Ananthanunni & Gayathri RSVP`).
4. Replace the contents of `Code.gs` with the full script from [`google-apps-script/Code.gs`](google-apps-script/Code.gs).
5. Click **Save** (`Ctrl + S`).

---

## Step 2: Create & Authorize the Event Spreadsheet

1. In the Apps Script editor toolbar, select `setupSpreadsheet` from the function dropdown.
2. Click **Run**.
3. When prompted for authorization, click **Review permissions**, choose your Google account, and allow access to Google Sheets.
4. Once execution completes, open **Execution log** (or **Project Settings → Script Properties**) to find:
   - `SPREADSHEET_ID` — the ID of the newly created **"Ananthanunni & Gayathri - Engagement RSVPs"** spreadsheet.
   - `WEBHOOK_SECRET` — the auto-generated secret token used to authenticate requests from your Next.js server.

The spreadsheet is private to your Google account and includes:
- Columns: `Guest Name`, `Phone Number`, `RSVP Response`, `Submission Date`, `Submission Time`
- Summary table (Columns `G:H`): `Total YES`, `Total NO`, and `Total Responses`

---

## Step 3: Deploy the Script as a Web App

1. In the Apps Script editor, click **Deploy → New deployment**.
2. Click the gear icon next to **Select type** and choose **Web app**.
3. Configure:
   - **Description:** `Engagement RSVP Webhook v1`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone` *(requests are still verified using `WEBHOOK_SECRET`)*
4. Click **Deploy** and copy the **Web app URL** (ends with `/exec`).

---

## Step 4: Connect to the Next.js Application

1. Copy `.env.example` to `.env.local` in the project root:
   ```bash
   cp .env.example .env.local
   ```
2. Fill in both variables in `.env.local`:
   ```env
   GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   RSVP_WEBHOOK_SECRET=your_webhook_secret_from_script_properties
   ```
3. If deploying to Vercel or another host, add `GOOGLE_SHEETS_WEBHOOK_URL` and `RSVP_WEBHOOK_SECRET` to your hosting provider's environment variables.
4. Restart your Next.js server (`npm run dev` or redeploy).

---

## Step 5: Test an RSVP Submission

1. Open the website, open the envelope, and scroll to the **RSVP** section.
2. Select **Yes, I'll be there** (or **Sorry, I can't make it**).
3. Enter a guest name and a 10-digit Indian mobile number (e.g., `9876543210`), then click **Confirm RSVP**.
4. Verify:
   - The confirmation message appears on the website.
   - A new row appears in your Google Sheet with `+919876543210`, the IST submission date/time, and updated summary counts.
   - Submitting the same phone number a second time is rejected with: *"This phone number has already been used to submit an RSVP."*

---

## Replacing Couple Photographs

1. Place your photographs inside `public/images/` (e.g., `public/images/hero.jpg`, `public/images/couple-1.jpg`, etc.).
2. Update `HERO_PHOTO.src` and `COUPLE_GALLERY_PHOTOS` in [`src/config/invitation.ts`](src/config/invitation.ts).
