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

async function sendApplicationApprovedEmail(toEmail, { name, program, semester, portalUrl, contactUrl }) {
  const n = escapeHtml(name);
  const prog = escapeHtml(program);
  const sem = escapeHtml(semester);

  await transporter.sendMail({
    from: `"Calvary Christian College" <${process.env.SMTP_USER}>`,
    to: toEmail,
    subject: 'Your application has been approved',
    html: `
      <p>Dear ${n},</p>
      <p>Congratulations! Your application to Calvary Christian College has been <strong>approved</strong>.</p>
      <p><strong>Program:</strong> ${prog}<br>
         <strong>Intake:</strong> ${sem}</p>
      <h3>Next steps</h3>
      <ol>
        <li>Log in to your <a href="${portalUrl}">Student Portal</a> with the email and password you used to apply. Your account is now a student account.</li>
        <li>The college will contact you with registration details, fees and the orientation date for the ${sem} intake.</li>
        <li>If you have any questions, reply to this email or use our <a href="${contactUrl}">contact page</a>.</li>
      </ol>
      <p>We look forward to welcoming you.</p>
      <p>Calvary Christian College</p>
    `,
  });
}

module.exports = { sendPasswordResetEmail, sendApplicationApprovedEmail, escapeHtml };
