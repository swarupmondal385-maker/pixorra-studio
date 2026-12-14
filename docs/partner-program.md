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

```js
const SECRET = "change-me";
const NOTIFY = "pixorrastudio@gmail.com";

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.secret !== SECRET) return out({ ok: false });
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (d.kind === "application") {
    ss.getSheetByName("Partners").appendRow([
      d.submittedAt, "", d.name, "'" + d.whatsapp, d.email, d.city, d.role, d.college,
      (d.businessTypes || []).join(", "), d.social, d.video, "Applied",
    ]);
    MailApp.sendEmail(NOTIFY, "New Pixorra partner: " + d.name, JSON.stringify(d, null, 2));
  } else if (d.kind === "referral") {
    ss.getSheetByName("Referrals").appendRow([
      d.submittedAt, d.partnerCode, d.businessName, d.ownerName, "'" + d.ownerPhone, d.city,
      d.businessType, d.need, "Registered",
    ]);
    MailApp.sendEmail(NOTIFY, "New referral from " + d.partnerCode + ": " + d.businessName,
      JSON.stringify(d, null, 2));
  }
  return out({ ok: true });
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
```

Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Copy the web app URL.

## 3. Connect it to the site

In Vercel > pixorra-studio > Settings > Environment Variables, add:

- `PARTNER_SHEET_WEBHOOK_URL` = the web app URL
- `PARTNER_SHEET_SECRET` = the same word as `SECRET`

Redeploy. Send a test application from /partner and check the row appears.

## Approving a partner

1. Call or WhatsApp them.
2. Give them a code: `PX-` + first name + 2 digits, e.g. `PX-RIYA21`. Put it in the Code column.
3. Send them their link: `https://pixorra.studio/?ref=PX-RIYA21`. Anyone who opens it and
   then taps a WhatsApp button sends "(Ref: PX-RIYA21)" in their message.
4. Before accepting a referral, search the calling lead sheets for the owner's phone number.

## Rewards

Growth Rs 6,000 · Growth Max Rs 10,000 · content plan: none. Paid by UPI within 7 days of the
client's full payment; EMI clients: half after the down payment, half after the 6th EMI.
