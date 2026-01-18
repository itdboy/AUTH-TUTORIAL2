import { MailtrapClient } from "mailtrap";  



const TOKEN = "658969b425448b58944114e98c3d7a65";

const client = new MailtrapClient({
  token: TOKEN,
});

const sender = {
  email: "hello@demomailtrap.co",
  name: "Mailtrap Test",
};
const recipients = [
  {
    email: "phakphum@itd.co.th",
  },
];

client
  .send({
    from: sender,
    to: recipients,
    subject: "You are awesome!",
    text: "Congrats ...!",
    category: "Integration Test",
  })
  .then(console.log, console.error);
