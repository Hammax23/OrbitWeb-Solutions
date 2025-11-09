import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
    try {
      // Log that we're starting to process the request
      console.log('Processing contact form submission...');

      const data = await request.json();
      const { firstName, lastName, email, countryCode, phone, companyName, companyDomain, services, projectDetails } = data;

      // Create a nodemailer transporter. Support multiple configs:
      // 1) Generic SMTP via SMTP_HOST/SMTP_PORT/SMTP_USER/SMTP_PASS
      // 2) SendGrid via SENDGRID_API_KEY (smtp.sendgrid.net)
      // 3) Gmail via EMAIL_USER/EMAIL_PASSWORD
      console.log('Creating nodemailer transporter...');

      let transporter;

      // 1) Generic SMTP
      if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
        const port = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 465;
        const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465;
        console.log(`Using generic SMTP host=${process.env.SMTP_HOST} port=${port} secure=${secure}`);
        transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port,
          secure,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });
      }
      // 2) SendGrid
      else if (process.env.SENDGRID_API_KEY) {
        console.log('Using SendGrid SMTP (nodemailer) transport');
        transporter = nodemailer.createTransport({
          host: 'smtp.sendgrid.net',
          port: 587,
          secure: false,
          auth: {
            user: 'apikey',
            pass: process.env.SENDGRID_API_KEY,
          },
        });
      }
      // 3) Gmail fallback
      else if (process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
        console.log('Using Gmail SMTP (nodemailer) transport');
        transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASSWORD,
          },
        });
      } else {
        console.error('Missing email configuration: set SMTP_* or SENDGRID_API_KEY or EMAIL_USER/EMAIL_PASSWORD');
        return NextResponse.json(
          { error: 'Email configuration is missing. Provide SMTP_HOST/SMTP_USER/SMTP_PASS or SENDGRID_API_KEY or EMAIL_USER/EMAIL_PASSWORD' },
          { status: 500 }
        );
      }

      // Verify transporter connection (throws if credentials are invalid)
      await transporter.verify();
      console.log('Transporter verified successfully');
      
      // Format the services array into a readable list
      const servicesList = services.join(", ");

    // Format the email content
    const emailContent = `
      New Contact Form Submission
      
      Name: ${firstName} ${lastName}
      Email: ${email}
      Phone: ${countryCode}${phone}
      Company: ${companyName || 'Not provided'}
      Company Domain: ${companyDomain || 'Not provided'}
      
      Selected Services:
      ${servicesList || 'None selected'}
      
      Project Details:
      ${projectDetails || 'No details provided'}
    `;

    console.log('Attempting to send email...');
    try {
      // Send email
      const mailOptions = {
        from: {
          name: 'Web Orbit Solutions',
          address: process.env.EMAIL_USER as string
        },
        to: "contact@weborbitsolution.com",
        subject: `New Contact Form Submission from ${firstName} ${lastName}`,
        text: emailContent,
        replyTo: email, // Allow replying directly to the person who submitted
      };

      const info = await transporter.sendMail(mailOptions);
      console.log('Email sent successfully:', info.response);
      return NextResponse.json({ 
        success: true,
        message: 'Email sent successfully'
      });
    } catch (error) {
      console.error('Error in sendMail:', error);
      let errorMessage = 'Failed to send email';
      
      if (error instanceof Error) {
        console.error('Detailed error:', {
          message: error.message,
          name: error.name,
          stack: error.stack
        });
        errorMessage = `Email error: ${error.message}`;
      }
      
      return NextResponse.json(
        { error: errorMessage },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error in API route:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Detailed error:', error);
    return NextResponse.json(
      { error: 'Failed to process request: ' + errorMessage },
      { status: 500 }
    );
  }
}