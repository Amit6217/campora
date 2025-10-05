// mailer.js
const sgMail = require("@sendgrid/mail");

// Set API key from environment
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// Your verified sender domain email
const FROM_EMAIL = "no-reply@yourdomain.com"; // 🔁 Replace with your verified domain email
const FROM_NAME = "Campus Freelance";


// 1. Send "Thank You for Applying" to User
const sendThanksEmail = async (to, name) => {
  const msg = {
    to,
    from: { email: FROM_EMAIL, name: FROM_NAME },
    subject: "Thanks for Applying as a Freelancer",
    html: `
      <p>Hi <strong>${name}</strong>,</p>
      <p>Thanks for applying to join the Campus Freelance platform. We’ve received your details and will review them shortly.</p>
      <p>You’ll receive an email once your application is approved.</p>
      <p>— Campus Freelance Team</p>
    `,
  };
  await sgMail.send(msg);
};


// 2. Send Notification to Admin (with Approve/Reject)
const sendNewFreelancerEmail = async (freelancer) => {
  const msg = {
    to: process.env.ADMIN_EMAIL || FROM_EMAIL, // fallback to your domain email
    from: { email: FROM_EMAIL, name: FROM_NAME },
    subject: "New Freelancer Application Pending Approval",
    html: `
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
  };
  await sgMail.send(msg);
};


// 3. Send Approval Email to User
const sendApprovalEmail = async (to, name) => {
  const msg = {
    to,
    from: { email: FROM_EMAIL, name: FROM_NAME },
    subject: "Your Freelancer Profile is Approved!",
    html: `
      <p>Hi <strong>${name}</strong>,</p>
      <p>Your Campus Freelance application has been approved. You are now visible on the platform.</p>
      <p>Thanks for joining us!</p>
    `,
  };
  await sgMail.send(msg);
};


// 4. Send Rejection Email to User
const sendRejectionEmail = async (to, name) => {
  const msg = {
    to,
    from: { email: FROM_EMAIL, name: FROM_NAME },
    subject: "Your Freelancer Application was Rejected",
    html: `
      <p>Hi <strong>${name}</strong>,</p>
      <p>Unfortunately, your application for Campus Freelance was not approved at this time.</p>
      <p>You may try again later. Best wishes!</p>
    `,
  };
  await sgMail.send(msg);
};


module.exports = {
  sendThanksEmail,
  sendNewFreelancerEmail,
  sendApprovalEmail,
  sendRejectionEmail,
};
