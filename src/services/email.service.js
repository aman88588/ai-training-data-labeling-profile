const nodemailer = require("nodemailer");

exports.sendBackupMail = async (zipPath) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,
      pass: process.env.EMAIL_PASS
    }
  });

  await transporter.sendMail({
    to: process.env.EMAIL,
    subject: `Daily DB Backup - ${new Date().toDateString()}`,
    text: "Attached is today's database backup.",
    attachments: [{ path: zipPath }]
  });
};
