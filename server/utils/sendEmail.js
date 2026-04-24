const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  // If email credentials are missing, just mock it to the console
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('\n--- MOCK EMAIL ---');
    console.log(`To: ${options.email}`);
    console.log(`Subject: ${options.subject}`);
    console.log(`Message: \n${options.message}`);
    console.log('------------------\n');
    console.log('⚠️ Please add EMAIL_USER and EMAIL_PASS to the .env file to send real emails.');
    return;
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: options.email,
    subject: options.subject,
    html: options.message,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
