/**
 * POST /api/enquiry — sends quote requests from the website by email using Resend.
 * Zero dependencies: uses Node's built-in fetch (Node 18+ on Vercel).
 *
 * Environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY    Your Resend API key.
 *   ENQUIRY_TO_EMAIL  Where enquiries should be delivered (e.g. the business inbox).
 *   ENQUIRY_FROM_EMAIL Optional sender, e.g. "Website <quotes@your-verified-domain>".
 *                      Defaults to "Website Enquiries <onboarding@resend.dev>".
 *
 * If RESEND_API_KEY or ENQUIRY_TO_EMAIL is missing, the endpoint runs in demo mode
 * and returns HTTP 200 { ok: true, mode: "demo" } without sending anything.
 */

const DEMO_MESSAGE =
  "Demo preview mode: add RESEND_API_KEY and ENQUIRY_TO_EMAIL in Vercel to receive live email enquiries.";

function esc(v) {
  return String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function clean(v, max) {
  if (v == null) return "";
  return String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max || 500);
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try { return JSON.parse(req.body); } catch (e) { return Object.fromEntries(new URLSearchParams(req.body)); }
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw) return {};
  try { return JSON.parse(raw); } catch (e) {
    try { return Object.fromEntries(new URLSearchParams(raw)); } catch (e2) { return {}; }
  }
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(204).end();
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ ok: false, error: "Method not allowed. Use POST." });
  }

  let body;
  try { body = await readBody(req); } catch (e) { body = {}; }
  if (!body || typeof body !== "object") body = {};

  // Honeypot: bots fill hidden fields. Pretend success, send nothing.
  if (clean(body._hp)) {
    return res.status(200).json({ ok: true, message: "Thanks, your request has been received." });
  }

  const data = {
    name: clean(body.name, 100),
    phone: clean(body.phone, 30),
    email: clean(body.email, 150),
    moveSize: clean(body.moveSize, 60),
    from: clean(body.from, 20),
    to: clean(body.to, 20),
    floorFrom: clean(body.floorFrom, 60),
    floorTo: clean(body.floorTo, 60),
    access: clean(body.access, 80),
    date: clean(body.date, 60),
    flexibility: clean(body.flexibility, 60),
    extras: clean(body.extras, 200),
    notes: clean(body.notes, 1000),
    brand: clean(body.brand, 100),
    page: clean(body.page, 300),
  };

  const errors = [];
  if (data.name.length < 2) errors.push("Please enter your name.");
  const digits = data.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) errors.push("Please enter a valid UK phone number.");
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push("Please enter a valid email address.");
  if (errors.length) return res.status(400).json({ ok: false, error: errors.join(" ") });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!apiKey || !to) {
    return res.status(200).json({ ok: true, mode: "demo", message: DEMO_MESSAGE });
  }

  const rows = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email || "Not given"],
    ["Move size", data.moveSize],
    ["Moving from", [data.from, data.floorFrom].filter(Boolean).join(" · ")],
    ["Moving to", [data.to, data.floorTo].filter(Boolean).join(" · ")],
    ["Access", data.access],
    ["Move date", data.date],
    ["Flexibility", data.flexibility],
    ["Extras", data.extras || "None"],
    ["Notes", data.notes],
  ].filter((r) => r[1]);

  const brand = data.brand || "Website";
  const route = data.from || data.to ? ` (${data.from || "?"} → ${data.to || "?"})` : "";
  const subject = `New quote request: ${data.name}${route}`;

  const html = `<!DOCTYPE html><html lang="en-GB"><body style="margin:0;padding:24px;background:#F8FAFC;font-family:Arial,Helvetica,sans-serif;color:#0F172A">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #E2E8F0">
    <tr><td style="background:#0D1526;color:#ffffff;padding:20px 24px">
      <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#F97316;font-weight:bold">New website enquiry</div>
      <div style="font-size:22px;font-weight:bold;margin-top:4px">${esc(brand)}</div>
    </td></tr>
    <tr><td style="padding:8px 24px 20px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
        ${rows.map(([k, v]) => `<tr>
          <td style="padding:10px 12px 10px 0;border-bottom:1px solid #E2E8F0;color:#475569;font-weight:bold;width:34%;vertical-align:top">${esc(k)}</td>
          <td style="padding:10px 0;border-bottom:1px solid #E2E8F0;vertical-align:top;white-space:pre-wrap">${esc(v)}</td>
        </tr>`).join("")}
      </table>
      <p style="margin:18px 0 0">
        <a href="tel:${esc(data.phone.replace(/[^\d+]/g, ""))}" style="display:inline-block;background:#F97316;color:#0D1526;text-decoration:none;font-weight:bold;padding:10px 16px;border-radius:8px">Call ${esc(data.name)}</a>
        ${data.email ? `&nbsp;<a href="mailto:${esc(data.email)}" style="display:inline-block;border:2px solid #0D1526;color:#0D1526;text-decoration:none;font-weight:bold;padding:8px 14px;border-radius:8px">Reply by email</a>` : ""}
      </p>
    </td></tr>
    <tr><td style="padding:14px 24px;background:#F8FAFC;color:#64748B;font-size:12px">Sent from the quote form${data.page ? ` on ${esc(data.page)}` : ""}.</td></tr>
  </table></body></html>`;

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const payload = {
    from: process.env.ENQUIRY_FROM_EMAIL || "Website Enquiries <onboarding@resend.dev>",
    to: to.split(",").map((s) => s.trim()).filter(Boolean),
    subject,
    html,
    text,
  };
  if (data.email) payload.reply_to = data.email;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!r.ok) {
      const detail = await r.text().catch(() => "");
      console.error("[enquiry] Resend error", r.status, detail.slice(0, 300));
      return res.status(502).json({ ok: false, error: "Sorry, the email could not be sent. Please call or WhatsApp us instead." });
    }
    const out = await r.json().catch(() => ({}));
    return res.status(200).json({ ok: true, mode: "live", id: out.id || null, message: "Thanks, your quote request has been sent." });
  } catch (e) {
    console.error("[enquiry] send failed", e && e.message);
    return res.status(502).json({ ok: false, error: "Sorry, the email could not be sent. Please call or WhatsApp us instead." });
  }
};
