import { MailtrapClient } from "mailtrap";

const TOKEN = "a725d1bcd39d1e68b1372da499ed2b19";

const client = new MailtrapClient({
  token: TOKEN,
});

const sender = {
  // email: "hello@exat-cexproject.com",
  email: "admin@exat-cexproject.com",
  name: "Mailtrap Test",
};
const recipients = [
  {
    email: "admin@exat-cexproject.com",
  },
  {
    email: "phakphum@itd.co.th",
  },
];

client
  .send({
    from: sender,
    to: recipients,
    subject: "You are awesome!",
    text: "Congrats for sending test email with Mailtrap!",
    category: "Integration Test",
  })
  .then(console.log, console.error);

  // node backend/mailtrap/testMail_exat.js