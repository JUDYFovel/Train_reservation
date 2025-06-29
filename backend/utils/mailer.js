const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.MAIL_USER, // Ex: trainsystem@gmail.com
    pass: process.env.MAIL_PASS  // Ex: application-specific password
  }
});

async function sendMail({ to, subject, html }) {
  await transporter.sendMail({
    from: `"Train Reservation" <${process.env.MAIL_USER}>`,
    to,
    subject,
    html
  });
}

module.exports = sendMail;
