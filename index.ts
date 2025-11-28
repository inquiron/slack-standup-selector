require('dotenv').config();

const { App } = require('@slack/bolt');
const cron = require('node-cron');

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET
});

cron.schedule('0 9 * * *', async () => {
    // todo: get IDs
  const engineers = 'S12345678'; 
  const product = 'S12345678'; 

  const userRes = await app.client.usergroups.users.list({
    engineers, product
  });

  const users = userRes.users;
  const randomUser = users[Math.floor(Math.random() * users.length)];

  await app.client.chat.postMessage({
    channel: 'C123456789', // todo: get channel
    text: `Today's pick: <@${randomUser}>`
  });
}, {
  timezone: 'Europe/London'
});

(async () => {
  await app.start(process.env.PORT || 3000);
})();
