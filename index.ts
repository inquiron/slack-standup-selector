require('dotenv').config();

const { App } = require('@slack/bolt');
const cron = require('node-cron');

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET
});

cron.schedule('0 9 * * *', async () => {
  const usergroup = 'S12345678'; // engineers group ID

  const userRes = await app.client.usergroups.users.list({
    usergroup
  });

  const users = userRes.users;
  const randomUser = users[Math.floor(Math.random() * users.length)];

  await app.client.chat.postMessage({
    channel: 'C123456789', // target channel
    text: `Today's pick: <@${randomUser}>`
  });
}, {
  timezone: 'Europe/London'
});

(async () => {
  await app.start(process.env.PORT || 3000);
})();
