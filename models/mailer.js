// mailer.js
const sgMail = require("@sendgrid/mail");

// Set SendGrid API key from environment variable
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

/**
 * Send email using SendGrid
 * @param {string} to - recipient email
 * @param {string} subject - subject of email
 * @param {string} htmlContent - HTML body
 */
const sendMail = async (to, subject, htmlContent) => {
  try {
    const msg = {
      to,
      from: {
        email: "teamcampora@gmail.com", // Use your verified sender
        name: "MNIT Hub",
      },
      subject,
      html: htmlContent,
    };

    await sgMail.send(msg);
    console.log(`✅ Email sent to ${to}`);
    return { success: true };
  } catch (error) {
    console.error("❌ Error sending email:", error.message);
    if (error.response) {
      console.error(error.response.body);
    }
    return { success: false, error: error.message };
  }
};

module.exports = { sendMail };
