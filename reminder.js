// TikTok Streak Reminder Dispatcher (Run in GitHub Actions)
// Native Node.js script with zero external dependencies!

const https = require('https');

const partner = process.env.PARTNER_USERNAME || 'Partner';
const message = process.env.STREAK_MESSAGE || '🔥 Pagi sayang! Jangan lupa nyalain apinya yaa!';
const channel = (process.env.NOTIFICATION_CHANNEL || 'discord').toLowerCase();

console.log(`TikTok Streak Reminder triggered. Channel: ${channel}, Target Partner: @${partner}`);

const alertText = `🔔 [STREAK GUARD DAILY ALERT]\n\nTime to send streak to @${partner}!\n\nYour message:\n"${message}"\n\nTap link below to launch TikTok directly:\nhttps://www.tiktok.com/@${partner}`;

if (channel === 'discord') {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error('Error: DISCORD_WEBHOOK_URL environment variable is missing!');
    process.exit(1);
  }

  // Parse webhook url
  const urlObj = new URL(webhookUrl);
  const payload = JSON.stringify({
    content: alertText
  });

  const options = {
    hostname: urlObj.hostname,
    port: 443,
    path: urlObj.pathname + urlObj.search,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': payload.length
    }
  };

  const req = https.request(options, (res) => {
    console.log(`Discord API responded with status code: ${res.statusCode}`);
    process.exit(res.statusCode >= 200 && res.statusCode < 300 ? 0 : 1);
  });

  req.on('error', (e) => {
    console.error('Connection error sending Discord webhook:', e.message);
    process.exit(1);
  });

  req.write(payload);
  req.end();

} else if (channel === 'whatsapp') {
  const phone = process.env.WHATSAPP_PHONE;
  const apiKey = process.env.WHATSAPP_API_KEY;

  if (!phone || !apiKey) {
    console.error('Error: WHATSAPP_PHONE or WHATSAPP_API_KEY environment variables are missing!');
    process.exit(1);
  }

  // CallMeBot API format: GET https://api.callmebot.com/whatsapp.php?phone=[phone]&text=[text]&apikey=[apikey]
  const formattedText = encodeURIComponent(alertText);
  const url = `https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${formattedText}&apikey=${apiKey}`;

  https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
      console.log(`CallMeBot responded with status code: ${res.statusCode}`);
      console.log(`Response body: ${data}`);
      process.exit(res.statusCode >= 200 && res.statusCode < 300 ? 0 : 1);
    });
  }).on('error', (e) => {
    console.error('Connection error sending WhatsApp alert:', e.message);
    process.exit(1);
  });

} else {
  console.error(`Error: Unknown notification channel '${channel}'`);
  process.exit(1);
}
