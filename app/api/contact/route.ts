import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = clean(body.name, 100);
    const email = clean(body.email, 254);
    const subject = clean(body.subject, 150);
    const message = clean(body.message, 5000);

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        subject.length < 3 || message.length < 10) {
      return NextResponse.json({ error: "Please complete all fields with valid information." }, { status: 400 });
    }

    const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD, MAIL_FROM, CONTACT_TO } = process.env;
    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD || !MAIL_FROM) {
      console.error("Contact email is not configured: missing SMTP environment variables.");
      return NextResponse.json({ error: "The email service is not configured yet. Please contact us directly by email or phone." }, { status: 503 });
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: SMTP_SECURE === "true",
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    });

    const recipient = CONTACT_TO || "admin@visiontechinternational.co.za";
    const safeSubject = subject.replace(/[\r\n]+/g, " ");
    const escaped = (value: string) => value.replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[character]!));
    const safeMessage = escaped(message).replace(/\r?\n/g, "<br>");
    const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://visiontechinternational.co.za").replace(/\/+$/, "");
    const logoUrl = `${siteUrl}/assets/images/logo.png`;
    const emailShell = (heading: string, content: string) => `
      <div style="margin:0;padding:32px 14px;background:#f3f6fa;font-family:Arial,Helvetica,sans-serif;color:#24364b">
        <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e4eaf1;border-radius:12px;overflow:hidden">
          <div style="padding:28px 32px;text-align:center;background:#071b35">
            <img src="${logoUrl}" alt="Vision Tech International" width="170" style="display:block;width:170px;max-width:70%;height:auto;margin:0 auto 15px">
            <div style="font-size:11px;letter-spacing:2px;font-weight:bold;color:#d8e6f4">VISION TECH INTERNATIONAL</div>
          </div>
          <div style="padding:32px">
            <h1 style="font-size:22px;line-height:1.3;color:#071b35;margin:0 0 20px">${heading}</h1>
            ${content}
          </div>
          <div style="padding:18px 32px;background:#f7f9fc;border-top:1px solid #e8edf3;color:#748397;font-size:12px;line-height:1.6">
            Vision Tech International · <a href="mailto:admin@visiontechinternational.co.za" style="color:#1768b3;text-decoration:none">admin@visiontechinternational.co.za</a><br>
            Engineering a connected, intelligent and sustainable digital future.
          </div>
        </div>
      </div>`;

    const detailRow = (label: string, value: string) => `
      <tr>
        <td style="width:125px;padding:12px 14px;border-bottom:1px solid #e8edf3;color:#718096;font-size:13px;font-weight:bold;vertical-align:top">${label}</td>
        <td style="padding:12px 14px;border-bottom:1px solid #e8edf3;color:#24364b;font-size:14px;line-height:1.6;vertical-align:top">${value}</td>
      </tr>`;

    const enquiryTable = `
      <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;border:1px solid #e8edf3">
        ${detailRow("Full name", escaped(name))}
        ${detailRow("Email address", escaped(email))}
        ${detailRow("Subject", escaped(subject))}
        ${detailRow("Message", safeMessage)}
      </table>`;

    const teamHtml = emailShell("New website enquiry", `
      <p style="margin:0 0 20px;color:#53657a;font-size:14px;line-height:1.7">A new enquiry has been submitted through the Vision Tech International website contact form. The customer's details are below.</p>
      ${enquiryTable}
      <p style="margin:22px 0 0;font-size:13px;color:#718096">You can reply directly to this email to respond to ${escaped(name)}.</p>`);

    const customerHtml = emailShell(`Thank you, ${escaped(name)}`, `
      <p style="margin:0 0 14px;color:#53657a;font-size:14px;line-height:1.7">Thank you for contacting Vision Tech International. This is to confirm that we have received your enquiry. A member of our team will review it and get back to you as soon as possible.</p>
      <h2 style="font-size:16px;color:#071b35;margin:24px 0 12px">A copy of your enquiry</h2>
      ${enquiryTable}
      <p style="margin:22px 0 0;color:#53657a;font-size:14px;line-height:1.7">If you need to add anything, simply reply to this email.</p>`);

    const textBody = `New website enquiry\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`;
    const customerText = `Dear ${name},\n\nThank you for contacting Vision Tech International. We have received your enquiry and our team will get back to you as soon as possible.\n\nA copy of your enquiry:\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage:\n${message}\n\nKind regards,\nVision Tech International\nadmin@visiontechinternational.co.za`;

    // Send both the full team notification and the customer's branded acknowledgement.
    await Promise.all([
      transporter.sendMail({
        from: MAIL_FROM,
        to: recipient,
        replyTo: { name, address: email },
        subject: `Website enquiry: ${safeSubject}`,
        text: textBody,
        html: teamHtml,
      }),
      transporter.sendMail({
        from: MAIL_FROM,
        to: email,
        subject: "We received your enquiry — Vision Tech International",
        text: customerText,
        html: customerHtml,
      }),
    ]);

    return NextResponse.json({ ok: true, message: "Your enquiry has been sent and a confirmation email has been sent." });
  } catch (error) {
    console.error("Contact form submission failed:", error);
    return NextResponse.json({ error: "We could not send your enquiry right now. Please try again later or contact us directly." }, { status: 500 });
  }
}
