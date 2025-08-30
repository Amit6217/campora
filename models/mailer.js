// mailer.js
const nodemailer = require("nodemailer");

// You can use Gmail, Outlook, or custom SMTP
const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: process.env.EMAIL_USER, // your email
    pass: process.env.EMAIL_PASS, // app password or real password
  },
});

// Send OTP or any email
const sendMail = async (to, subject, htmlContent) => {
  try {
    const mailOptions = {
      from: `"MNIT Hub" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html: htmlContent,
    };

    await transporter.sendMail(mailOptions);
    // console.log("✅ Email sent to", to);
    return { success: true };
  } catch (error) {
    console.error("❌ Error sending email:", error.message);
    return { success: false, error: error.message };
  }
};

module.exports = { sendMail };
