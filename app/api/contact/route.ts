import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
    const body = await req.json();

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: `Portfolio Contact - ${body.subject}`,
        html: `
      <!DOCTYPE html>
      <html>
      <body style="background-color: #f9fafb; padding: 40px 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol'; margin: 0;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 40px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05); border-top: 4px solid #000000;">
          <div style="border-bottom: 1px solid #e5e7eb; padding-bottom: 20px; margin-bottom: 24px;">
            <h2 style="margin: 0; color: #111827; font-size: 24px; font-weight: 600; letter-spacing: -0.025em;">New Contact Inquiry</h2>
            <p style="margin: 8px 0 0 0; color: #6b7280; font-size: 14px;">Someone reached out from your portfolio website.</p>
          </div>
          
          <div style="margin-bottom: 24px;">
            <span style="font-size: 12px; text-transform: uppercase; color: #6b7280; font-weight: 600; letter-spacing: 0.05em; display: block; margin-bottom: 4px;">Name</span>
            <p style="font-size: 16px; color: #111827; margin: 0;">${body.name}</p>
          </div>

          <div style="margin-bottom: 24px;">
            <span style="font-size: 12px; text-transform: uppercase; color: #6b7280; font-weight: 600; letter-spacing: 0.05em; display: block; margin-bottom: 4px;">Email Address</span>
            <p style="font-size: 16px; margin: 0;"><a href="mailto:${body.email}" style="color: #2563eb; text-decoration: none;">${body.email}</a></p>
          </div>

          <div style="margin-bottom: 24px;">
            <span style="font-size: 12px; text-transform: uppercase; color: #6b7280; font-weight: 600; letter-spacing: 0.05em; display: block; margin-bottom: 4px;">Mobile Number</span>
            <p style="font-size: 16px; color: #111827; margin: 0;"><a href="tel:${body.mobile}" style="color: #2563eb; text-decoration: none;">${body.mobile}</a></p>
          </div>

          <div style="margin-bottom: 24px;">
            <span style="font-size: 12px; text-transform: uppercase; color: #6b7280; font-weight: 600; letter-spacing: 0.05em; display: block; margin-bottom: 4px;">Subject</span>
            <p style="font-size: 16px; color: #111827; margin: 0; font-weight: 500;">${body.subject}</p>
          </div>

          <div style="margin-bottom: 24px;">
            <span style="font-size: 12px; text-transform: uppercase; color: #6b7280; font-weight: 600; letter-spacing: 0.05em; display: block; margin-bottom: 8px;">Message</span>
            <div style="background-color: #f9fafb; padding: 20px; border-radius: 6px; font-size: 15px; color: #374151; line-height: 1.6; white-space: pre-wrap; border: 1px solid #e5e7eb; margin: 0;">${body.message}</div>
          </div>
          
          <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #e5e7eb; text-align: center;">
            <p style="color: #9ca3af; font-size: 12px; margin: 0;">This email was automatically generated from your portfolio contact form.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    });

    return NextResponse.json({
        success: true,
    });
}