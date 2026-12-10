// mailer.js
const sgMail = require("@sendgrid/mail");
const nodemailer = require("nodemailer");

let sendgridInitialized = false;
function initSendGrid() {
  if (!sendgridInitialized && process.env.SENDGRID_API_KEY) {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    sendgridInitialized = true;
  }
}

function getSmtpTransporter() {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return null;
  }
  const port = Number(process.env.SMTP_PORT || 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

/**
 * Send email using SendGrid if configured, otherwise Nodemailer SMTP fallback.
 * @param {string} to - recipient email
 * @param {string} subject - subject of email
 * @param {string} htmlContent - HTML body
 * @param {string} [fromName="Campora"] - display sender name
 */
const sendMail = async (to, subject, htmlContent, fromName = "Campora") => {
  const fromEmail =
    process.env.EMAIL_FROM || process.env.EMAIL_USER || "teamcampora@gmail.com";

  if (process.env.SENDGRID_API_KEY) {
    try {
      initSendGrid();
      await sgMail.send({
        to,
        from: { email: fromEmail, name: fromName },
        subject,
        html: htmlContent,
      });
      console.log(`✅ Email sent via SendGrid to ${to}`);
      return { success: true };
    } catch (error) {
      console.error("❌ SendGrid email error:", error.message);
      if (error.response) {
        console.error(error.response.body);
      }
      // Fall through to SMTP if available
    }
  }

  const transporter = getSmtpTransporter();
  if (!transporter) {
    return {
      success: false,
      error: "No email provider configured (SENDGRID_API_KEY or EMAIL_USER/EMAIL_PASS missing).",
    };
  }

  try {
    await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to,
      subject,
      html: htmlContent,
    });
    console.log(`✅ Email sent via SMTP to ${to}`);
    return { success: true };
  } catch (error) {
    console.error("❌ SMTP email error:", error.message);
    return { success: false, error: error.message };
  }
};

module.exports = { sendMail };
