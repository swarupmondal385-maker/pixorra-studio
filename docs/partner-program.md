# Pixorra Partner Program: Google Sheet setup

The /partner forms send every application and referral to a Google Sheet. Until this is
set up, the forms still work and visitors are offered a WhatsApp button, but nothing is saved.

## 1. Make the sheet

Create a Google Sheet called **Pixorra Partners** with two tabs:

- **Partners** with headers:
  `Submitted | Code | Name | WhatsApp | Email | City | Role | College | Business types | Social | Video | Status | UPI ID | PAN | Total earned | Notes`
- **Referrals** with headers:
  `Submitted | Partner code | Business | Owner | Owner phone | City | Type | Need | Status | Package | Client paid | Reward due | Date paid | UPI ref | Notes`

Status values: Partners `Applied / Approved / Paused`.
Referrals `Registered / Called / Demo shown / Won / Client paid / Reward paid / Not interested / Duplicate / Refunded`.

## 2. Add the script

In the sheet: Extensions > Apps Script, paste this, and set `SECRET` to any long random word.
The script gives every new partner the next running number: P-RIYA-001, P-AMIT-002, and so on.

```js
const SECRET = "change-me";

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.secret !== SECRET) return out({ ok: false });
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (d.kind === "application") {
      const sh = ss.getSheetByName("Partners");
      const n = sh.getLastRow(); // row 1 is the header, so this is the next number
      const code = "P-" + d.codeName + "-" + String(n).padStart(3, "0");
      sh.appendRow([
        d.submittedAt, code, d.name, "'" + d.whatsapp, d.email, d.city, d.role, d.college,
        (d.businessTypes || []).join(", "), d.social, d.video, "Applied",
      ]);
      return out({ ok: true, code: code });
    }
    if (d.kind === "referral") {
      ss.getSheetByName("Referrals").appendRow([
        d.submittedAt, d.partnerCode, d.businessName, d.ownerName, "'" + d.ownerPhone, d.city,
        d.businessType, d.need, "Registered",
      ]);
      return out({ ok: true });
    }
    return out({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
```

Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Copy the web app URL.

Until this is connected, the site still gives a code, but its number is the last 3 digits of the
applicant's phone instead of the running number.

## 3. Connect it to the site

In Vercel > pixorra-studio > Settings > Environment Variables, add:

- `PARTNER_SHEET_WEBHOOK_URL` = the web app URL
- `PARTNER_SHEET_SECRET` = the same word as `SECRET`

Redeploy. Send a test application from /partner and check the row appears.

## How an application reaches you

1. The applicant fills the form and presses "Apply and get my code".
2. The site asks the sheet for the next number, writes their row, and shows them their code
   (for example P-RIYA-001) with their personal link `https://pixorra.studio/?ref=P-RIYA-001`.
3. They press "Send my application on WhatsApp". WhatsApp opens to Pixorra's number with their
   code and every detail typed in, and they press send.
4. You approve them on WhatsApp and set their Status to Approved in the sheet.

Anyone who opens a partner's link and then taps a WhatsApp button on the site sends
"(Ref: P-RIYA-001)" in their message. Before accepting a referral, search the calling lead sheets
for the owner's phone number.

## Rewards

Growth Rs 6,000 · Growth Max Rs 10,000 · content plan: none. Paid by UPI within 7 days of the
client's full payment; EMI clients: half after the down payment, half after the 6th EMI.
