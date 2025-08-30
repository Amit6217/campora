const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST, // e.g., 'smtp.gmail.com'
  port: Number(process.env.SMTP_PORT), // 465 or 587
  secure: process.env.SMTP_PORT == 465, // true for 465, false for 587
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  // Optional: add this if you have TLS issues
  tls: {
    rejectUnauthorized: false
  }
});

// 1. Send "Thank You for Applying" to User
const sendThanksEmail = async (to, name) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject: "Thanks for Applying as a Freelancer",
    html: `<p>Hi <strong>${name}</strong>,</p>
    <p>Thanks for applying to join the Campus Freelance platform. We’ve received your details and will review them shortly.</p>
    <p>You’ll receive an email once your application is approved.</p>
    <p>— Campus Freelance Team</p>`,
  };

  await transporter.sendMail(mailOptions);
};

// 2. Send Notification to Admin (with Approve/Reject)
const sendNewFreelancerEmail = async (freelancer) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: "New Freelancer Application Pending Approval",
    html: `<p><strong>${freelancer.name}</strong> has applied as a freelancer.</p>
    <ul>
      <li>Category: ${freelancer.category}</li>
      <li>Name: ${freelancer.name}</li>
      <li>Email: ${freelancer.email}</li>
      <li>Tagline: ${freelancer.tagline}</li>
      <li>Experience: ${freelancer.experience}+ Months</li>
      <li>Phone: ${freelancer.phone}</li>
      <li>Instagram: ${freelancer.instagram}</li>
    </ul>
    `,
  };

  await transporter.sendMail(mailOptions);
};

// 3. Send Approval Email to User
const sendApprovalEmail = async (to, name) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject: "Your Freelancer Profile is Approved!",
    html: `<p>Hi <strong>${name}</strong>,</p>
    <p>Your Campus Freelance application has been approved. You are now visible on the platform.</p>
    <p>Thanks for joining us!</p>`,
  };

  await transporter.sendMail(mailOptions);
};

// 4. Send Rejection Email to User
const sendRejectionEmail = async (to, name) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject: "Your Freelancer Application was Rejected",
    html: `<p>Hi <strong>${name}</strong>,</p>
    <p>Unfortunately, your application for Campus Freelance was not approved at this time.</p>
    <p>You may try again later. Best wishes!</p>`,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = {
  sendThanksEmail,
  sendNewFreelancerEmail,
  sendApprovalEmail,
  sendRejectionEmail,
};
