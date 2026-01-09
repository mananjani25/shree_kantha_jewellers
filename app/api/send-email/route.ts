import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, date, message, formType = 'contact' } = body;

    // Validate required fields
    if (!name || !email || !phone || !date || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Get Gmail credentials from environment variables
    const EMAIL_USER = process.env.GMAIL_USER;
    const EMAIL_PASS = process.env.GMAIL_APP_PASSWORD;

    if (!EMAIL_USER || !EMAIL_PASS) {
      console.error('Email credentials are not configured');
      console.error('EMAIL_USER:', process.env.EMAIL_USER ? 'set' : 'not set');
      console.error('GMAIL_USER:', process.env.GMAIL_USER ? 'set' : 'not set');
      console.error('EMAIL_PASS:', process.env.EMAIL_PASS ? 'set' : 'not set');
      console.error('GMAIL_APP_PASSWORD:', process.env.GMAIL_APP_PASSWORD ? 'set' : 'not set');
      return NextResponse.json(
        { error: 'Email service is not configured. Please contact the administrator.' },
        { status: 500 }
      );
    }

    // Create transporter with Gmail SMTP
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    });

    // Email subject based on form type
    const subject = formType === 'popup' 
      ? `New Inquiry from Popup Form - ${name}`
      : `New Contact Inquiry - ${name}`;

    // Email HTML content
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: #ffffff; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <h2 style="color: #333; margin-top: 0; border-bottom: 2px solid #e0e0e0; padding-bottom: 10px;">
            ${formType === 'popup' ? 'New Inquiry from Popup Form' : 'New Contact Form Inquiry'}
          </h2>
          
          <div style="margin-top: 20px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #555; width: 150px;">Name:</td>
                <td style="padding: 10px 0; color: #333;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #555;">Email:</td>
                <td style="padding: 10px 0; color: #333;">
                  <a href="mailto:${email}" style="color: #0066cc; text-decoration: none;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #555;">Phone:</td>
                <td style="padding: 10px 0; color: #333;">
                  <a href="tel:${phone}" style="color: #0066cc; text-decoration: none;">${phone}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #555;">Date:</td>
                <td style="padding: 10px 0; color: #333;">${date}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #555; vertical-align: top;">Message:</td>
                <td style="padding: 10px 0; color: #333; white-space: pre-wrap;">${message}</td>
              </tr>
            </table>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0; font-size: 12px; color: #888;">
            <p style="margin: 0;">This email was sent from the ${formType === 'popup' ? 'popup form' : 'contact form'} on your website.</p>
            <p style="margin: 5px 0 0 0;">Submitted on: ${new Date().toLocaleString()}</p>
          </div>
        </div>
      </div>
    `;

    // Plain text version
    const textContent = `
${formType === 'popup' ? 'New Inquiry from Popup Form' : 'New Contact Inquiry'}

Name: ${name}
Email: ${email}
Phone: ${phone}
Date: ${date}

Message:
${message}

---
This email was sent from the ${formType === 'popup' ? 'popup form' : 'contact form'} on your website.
Submitted on: ${new Date().toLocaleString()}
    `;

    // Send email
    const mailOptions = {
      from: `"${EMAIL_USER}" <${EMAIL_USER}>`,
      to: email,
      replyTo: email,
      subject: subject,
      text: textContent,
      html: htmlContent,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email. Please try again later.' },
      { status: 500 }
    );
  }
}
