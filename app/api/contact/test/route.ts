import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST() {
  try {
    // Build transporter the same way as the main contact route
    let transporter;
    if (process.env.SENDGRID_API_KEY) {
      transporter = nodemailer.createTransport({
        host: 'smtp.sendgrid.net',
        port: 587,
        secure: false,
        auth: {
          user: 'apikey',
          pass: process.env.SENDGRID_API_KEY,
        },
      });
    } else if (process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
      transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASSWORD,
        },
      });
    } else {
      return NextResponse.json({ error: 'No email credentials configured (SENDGRID_API_KEY or EMAIL_USER/EMAIL_PASSWORD)' }, { status: 500 });
    }

    // Verify transporter (this will throw if auth is invalid)
    await transporter.verify();

    const to = process.env.EMAIL_USER ?? 'contact@weborbitsolution.com';

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER ?? 'no-reply@weborbitsolution.com',
      to,
      subject: 'Test email from Web Orbit Solutions',
      text: 'This is a test message sent by the contact API test endpoint. If you receive this, nodemailer is working.'
    });

    return NextResponse.json({ success: true, info: info.response });
  } catch (error) {
    console.error('Test send error:', error);
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// Allow GET for quick browser testing as well
export async function GET() {
  return POST();
}
