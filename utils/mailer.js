const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function sendPasswordResetEmail(toEmail, resetLink) {
  await transporter.sendMail({
    from: `"Calvary Christian College" <${process.env.SMTP_USER}>`,
    to: toEmail,
    subject: 'Password Reset Request',
    html: `
      <p>You requested a password reset for your Calvary Christian College account.</p>
      <p>Click the link below to reset your password. This link expires in <strong>1 hour</strong>.</p>
      <p><a href="${resetLink}">${resetLink}</a></p>
      <p>If you did not request this, you can safely ignore this email.</p>
    `,
  });
}

// Names and program titles come from user input, so escape them before
// putting them into HTML
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

async function sendApplicationApprovedEmail(toEmail, { name, program, semester }) {
  await transporter.sendMail({
    from: `"Calvary Christian College" <${process.env.SMTP_USER}>`,
    to: toEmail,
    subject: 'Your application has been approved',
    html: `
      <p>Dear ${escapeHtml(name)},</p>
      <p>Congratulations! Your application to Calvary Christian College has been <strong>approved</strong>.</p>
      <p><strong>Program:</strong> ${escapeHtml(program)}<br>
         <strong>Intake:</strong> ${escapeHtml(semester)}</p>
      <p>You will be contacted with further instructions.</p>
      <p>Calvary Christian College</p>
    `,
  });
}

module.exports = { sendPasswordResetEmail, sendApplicationApprovedEmail, escapeHtml };
