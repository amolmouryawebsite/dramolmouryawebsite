// @ts-nocheck
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

declare const Deno: {
  env: {
    get(key: string): string | undefined;
  };
};

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const MAIL_FROM = Deno.env.get("MAIL_FROM");
const MAIL_TO = Deno.env.get("MAIL_TO");

// Simple HTML sanitizer to prevent XSS in emails
const escapeHtml = (unsafe: string | null | undefined) => {
  if (!unsafe) return '';
  return String(unsafe)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
};

serve(async (req: Request) => {
  try {
    // 1. Validate Environment Variables
    if (!RESEND_API_KEY || !MAIL_FROM || !MAIL_TO) {
      console.error("Missing required environment variables.");
      return new Response(JSON.stringify({ error: "Server Configuration Error" }), { status: 500 });
    }

    // 2. Parse Payload
    let payload;
    try {
      payload = await req.json();
    } catch (_e) {
      return new Response(JSON.stringify({ error: "Invalid JSON payload" }), { status: 400 });
    }

    const { type, table, record } = payload;

    // 3. Validate Event
    if (type !== 'INSERT' || !record?.id) {
      return new Response(JSON.stringify({ message: "Ignored: Not an INSERT event or missing record ID" }), { status: 200 });
    }

    // 4. Route and Format
    let subject = '';
    let html = '';
    const replyTo = record.email ? record.email : MAIL_FROM;
    
    // Construct stable idempotency key using table name and record ID
    const idempotencyKey = `${table}-${record.id}`;

    if (table === 'contact_submissions') {
      const formSource = record.source || 'Website Contact Form';
      subject = `New Enquiry [${formSource}]${record.course_name ? ': ' + record.course_name : ''}`;
      html = `
        <div style="font-family: sans-serif; color: #333; line-height: 1.5;">
          <h2 style="color: #2563eb;">New Contact Submission (${escapeHtml(formSource)})</h2>
          ${record.course_name ? `<p><strong>Program / Course:</strong> ${escapeHtml(record.course_name)}</p>` : ''}
          <p><strong>Name:</strong> ${escapeHtml(record.name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(record.email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(record.phone)}</p>
          ${record.role ? `<p><strong>Role:</strong> ${escapeHtml(record.role)}</p>` : ''}
          ${record.message ? `<p><strong>Message:</strong><br/>${escapeHtml(record.message).replaceAll('\n', '<br/>')}</p>` : ''}
          ${record.submission_date ? `<p><strong>Date:</strong> ${escapeHtml(record.submission_date)}</p>` : ''}
          ${record.submission_time ? `<p><strong>Time:</strong> ${escapeHtml(record.submission_time)}</p>` : `<p><strong>Submitted At:</strong> ${escapeHtml(record.created_at)}</p>`}
        </div>
      `;
    } else if (table === 'course_enquiries') {
      subject = `New Course Enquiry: ${escapeHtml(record.course_name)}`;
      html = `
        <div style="font-family: sans-serif; color: #333; line-height: 1.5;">
          <h2 style="color: #2563eb;">New Course Enquiry</h2>
          <p><strong>Course:</strong> ${escapeHtml(record.course_name)}</p>
          <p><strong>Name:</strong> ${escapeHtml(record.name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(record.email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(record.phone)}</p>
          <p><strong>Message:</strong><br/>${escapeHtml(record.message).replaceAll('\n', '<br/>')}</p>
          <p><strong>Time:</strong> ${escapeHtml(record.created_at)}</p>
        </div>
      `;
    } else {
      return new Response(JSON.stringify({ message: "Ignored: Unsupported table" }), { status: 200 });
    }

    // 5. Send via Resend API
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Idempotency-Key": idempotencyKey
      },
      body: JSON.stringify({
        from: MAIL_FROM,
        to: MAIL_TO.split(','),
        reply_to: replyTo,
        subject: subject,
        html: html
      })
    });

    const resData = await res.json();
    
    // 6. Handle Resend API Failure
    if (!res.ok) {
      // Return 500 so Supabase webhook can retry this request
      console.error("Resend API rejected the request:", resData);
      return new Response(JSON.stringify({ error: "Email delivery failed" }), { status: 500 });
    }

    // 7. Success
    return new Response(JSON.stringify({ success: true, id: resData.id }), { status: 200 });

  } catch (error) {
    console.error("Unhandled Edge Function Error:", error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), { status: 500 });
  }
});

