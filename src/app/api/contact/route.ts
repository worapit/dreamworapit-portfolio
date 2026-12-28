import { NextResponse } from 'next/server';

/** Escapes a value before it goes into the HTML email body. */
const esc = (s: unknown) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

type ContactPayload = {
  name?: string;
  email?: string;
  timeline?: string;
  budget?: string;
  scope?: string;
};

export async function POST(req: Request) {
  try {
    const { name, email, timeline, budget, scope } =
      (await req.json()) as ContactPayload;

    if (!name?.trim() || !email?.trim() || !scope?.trim()) {
      return NextResponse.json(
        { error: 'Please fill in all required fields.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      // Add RESEND_API_KEY to .env.local — see .env.local.example
      return NextResponse.json(
        { error: 'Email service is not configured.' },
        { status: 500 }
      );
    }

    const { Resend } = await import('resend');
    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      // TODO(launch): swap for a verified sender once the domain is set up,
      // e.g. 'Portfolio <noreply@yourdomain.com>'
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: ['worapit.m@gmail.com'],
      replyTo: email,
      subject: `New Portfolio Contact — ${name}`,
      html: `
        <h2 style="font-family:sans-serif;margin-bottom:16px">New contact from portfolio</h2>
        <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
          <tr><td style="padding:4px 12px 4px 0;color:#666;font-weight:600">Name</td><td>${esc(name)}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;color:#666;font-weight:600">Email</td><td>${esc(email)}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;color:#666;font-weight:600">Timeline</td><td>${esc(timeline) || '—'}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;color:#666;font-weight:600">Budget</td><td>${esc(budget) || '—'}</td></tr>
        </table>
        <hr style="margin:16px 0;border:none;border-top:1px solid #eee"/>
        <h3 style="font-family:sans-serif;font-size:14px;font-weight:600;margin-bottom:8px">Scope</h3>
        <p style="font-family:sans-serif;font-size:14px;line-height:1.6;white-space:pre-wrap;color:#333">${esc(scope)}</p>
      `,
    });

    if (error) throw new Error(error.message);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[/api/contact]', err);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again or email me directly.' },
      { status: 500 }
    );
  }
}
