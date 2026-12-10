const { sendMail } = require("../models/mailer");

const FROM_NAME = "Campus Freelance";

// 1. Send "Thank You for Applying" to User
const sendThanksEmail = async (to, name) => {
  return sendMail(
    to,
    "Thanks for Applying as a Freelancer",
    `
      <p>Hi <strong>${name}</strong>,</p>
      <p>Thanks for applying to join the Campus Freelance platform. We’ve received your details and will review them shortly.</p>
      <p>You’ll receive an email once your application is approved.</p>
      <p>— Campus Freelance Team</p>
    `,
    FROM_NAME
  );
};

// 2. Send Notification to Admin (with Approve/Reject)
const sendNewFreelancerEmail = async (freelancer) => {
  const adminEmail =
    process.env.ADMIN_EMAIL || process.env.EMAIL_USER || "teamcampora@gmail.com";
  return sendMail(
    adminEmail,
    "New Freelancer Application Pending Approval",
    `
      <p><strong>${freelancer.name}</strong> has applied as a freelancer.</p>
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
    FROM_NAME
  );
};

// 3. Send Approval Email to User
const sendApprovalEmail = async (to, name) => {
  return sendMail(
    to,
    "Your Freelancer Profile is Approved!",
    `
      <p>Hi <strong>${name}</strong>,</p>
      <p>Your Campus Freelance application has been approved. You are now visible on the platform.</p>
      <p>Thanks for joining us!</p>
    `,
    FROM_NAME
  );
};

// 4. Send Rejection Email to User
const sendRejectionEmail = async (to, name) => {
  return sendMail(
    to,
    "Your Freelancer Application was Rejected",
    `
      <p>Hi <strong>${name}</strong>,</p>
      <p>Unfortunately, your application for Campus Freelance was not approved at this time.</p>
      <p>You may try again later. Best wishes!</p>
    `,
    FROM_NAME
  );
};

module.exports = {
  sendThanksEmail,
  sendNewFreelancerEmail,
  sendApprovalEmail,
  sendRejectionEmail,
};
