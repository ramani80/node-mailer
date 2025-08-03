// send_email.js
require("dotenv").config();
const fs = require("fs");
const nodemailer = require("nodemailer");

const content = fs.readFileSync("outdated.txt", "utf8");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const mailOptions = {
  from: process.env.SMTP_USER,
  to: process.env.RECIPIENT,
  subject: "LangChain Package Update Report",
  text: content,
};

transporter.sendMail(mailOptions, function (error, info) {
  if (error) {
    console.log("❌ Email Error:", error);
  } else {
    console.log("✅ Email sent:", info.response);
  }
});
