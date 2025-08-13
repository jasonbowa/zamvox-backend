const express = require('express');
const cors = require('cors');
const twilio = require('twilio');

const app = express();
app.use(cors());

// Twilio credentials provided by user
const accountSid = 'AC8becd2912be1becb0f6b8f1c9a2514d8';
const authToken = '87f07c52125c1e1945a486e83742f732';
const twilioAppSid = 'YOUR_TWILIO_APP_SID';  // <-- Replace this when ready

app.get('/token', (req, res) => {
  const client = twilio(accountSid, authToken);
  const identity = 'user_' + Math.floor(Math.random() * 10000);

  const token = new twilio.jwt.ClientCapability({
    accountSid: accountSid,
    authToken: authToken,
    ttl: 3600,
  });

  token.addScope(
    new twilio.jwt.ClientCapability.OutgoingClientScope({ applicationSid: twilioAppSid })
  );

  token.addScope(new twilio.jwt.ClientCapability.IncomingClientScope(identity));

  res.json({ identity: identity, token: token.toJwt() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`ZamVoX backend running on port ${PORT}`);
});