const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS },
});

exports.sendVerificationMail = async (to, token) => {
  const link = `${process.env.SERVER_URL}/auth/verify/${token}`;
  await transporter.sendMail({
    from: process.env.MAIL_USER,
    to,
    subject: "Verificá tu cuenta",
    html: `<p>Hacé clic para activar tu cuenta:</p><a href="${link}">${link}</a>`,
  });
};