import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, company, email, opportunity, message, website } = body ?? {};

    // Honeypot check
    if (website) {
      return NextResponse.json({ ok: true, delivered: true });
    }

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json({ error: "Please provide a valid name." }, { status: 400 });
    }
    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }
    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json({ error: "Message must be at least 10 characters." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "vnavaneethkrishna33@gmail.com";
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "VNK Portfolio <onboarding@resend.dev>";

    if (!apiKey) {
      return NextResponse.json(
        {
          delivered: false,
          message:
            "Direct form delivery requires RESEND_API_KEY to be configured in your deployment environment (.env.local / Vercel). Please use the mail app fallback below to send your enquiry directly.",
        },
        { status: 503 }
      );
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[VNK Portfolio] ${opportunity || "Enquiry"} — ${name.trim()}`,
        text: [
          `Name: ${name.trim()}`,
          `Company / Studio: ${company?.trim() || "—"}`,
          `Email: ${email.trim()}`,
          `Opportunity Type: ${opportunity || "General Enquiry"}`,
          "",
          message.trim(),
        ].join("\n"),
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Resend delivery error:", errText);
      return NextResponse.json(
        { error: "Email delivery service returned an error. Please use the email fallback." },
        { status: 502 }
      );
    }

    return NextResponse.json({ delivered: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
