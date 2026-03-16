import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.NODEMAILER_EMAIL,
    pass: process.env.NODEMAILER_PASSWORD,
  },
});

export async function sendContactEmail(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<void> {
  const { name, email, subject, message } = data;

  // To site owner
  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.NODEMAILER_EMAIL}>`,
    to: process.env.CONTACT_RECIPIENT || process.env.NODEMAILER_EMAIL,
    subject: `[Portfolio] ${subject}`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #f9f6f0;">
        <div style="background: #0d2240; padding: 24px; border-radius: 4px 4px 0 0;">
          <h1 style="color: #f5f0e8; margin: 0; font-size: 20px; letter-spacing: 0.05em;">New Message via Portfolio</h1>
        </div>
        <div style="background: white; padding: 32px; border-radius: 0 0 4px 4px; border: 1px solid #e8e0d0;">
          <p style="color: #555; margin: 0 0 8px;"><strong>From:</strong> ${name}</p>
          <p style="color: #555; margin: 0 0 8px;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p style="color: #555; margin: 0 0 24px;"><strong>Subject:</strong> ${subject}</p>
          <hr style="border: none; border-top: 1px solid #e8e0d0; margin: 0 0 24px;">
          <p style="color: #333; line-height: 1.7; white-space: pre-wrap;">${message}</p>
        </div>
        <p style="color: #aaa; font-size: 12px; text-align: center; margin-top: 16px;">giftdavies.com portfolio</p>
      </div>
    `,
  });

  // Auto-reply to sender
  await transporter.sendMail({
    from: `"Gift Davies" <${process.env.NODEMAILER_EMAIL}>`,
    to: email,
    subject: `Re: ${subject} — I got your message`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #f9f6f0;">
        <div style="background: #0d2240; padding: 24px; border-radius: 4px 4px 0 0;">
          <h1 style="color: #f5f0e8; margin: 0; font-size: 20px;">Gift Davies</h1>
        </div>
        <div style="background: white; padding: 32px; border-radius: 0 0 4px 4px; border: 1px solid #e8e0d0;">
          <p style="color: #333; line-height: 1.7;">Hi ${name},</p>
          <p style="color: #333; line-height: 1.7;">
            Thank you for reaching out. I've received your message and will get back to you within 48 hours.
          </p>
          <p style="color: #333; line-height: 1.7;">
            In the meantime, feel free to explore more of my work at 
            <a href="https://giftdavies.com" style="color: #0d2240;">giftdavies.com</a>.
          </p>
          <p style="color: #333; line-height: 1.7; margin-top: 32px;">
            Warmly,<br>
            <strong>Gift Davies</strong><br>
            <span style="color: #888; font-size: 14px;">Writer · Content Strategist · Communications Professional</span>
          </p>
        </div>
      </div>
    `,
  });
}
