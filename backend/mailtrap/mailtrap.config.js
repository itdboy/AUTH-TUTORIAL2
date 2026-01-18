// node .\backend\mailtrap\mailtrap.config.js

import { MailtrapClient } from "mailtrap";  

// Create client lazily to ensure environment variables are loaded
export const mailtrapClient = () => {
  console.log("Creating MailtrapClient with token:", process.env.MAILTRAP_TOKEN ? "FOUND" : "MISSING");
  return new MailtrapClient({
    token: process.env.MAILTRAP_TOKEN,
  });
};

export const sender = {
  //email: "hello@demomailtrap.co",
  email: "admin@exat-cexproject.com",
  name: "admin",
};
 

 