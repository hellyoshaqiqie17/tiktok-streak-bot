// TikTok Streak Guard - 24/7 Background Daemon (Node.js native)
// Run this daemon script on a computer or home server to send daily Telegram alerts 24/7.
// No external dependencies required! Just run: node daemon.js

const fs = require('fs');
const path = require('path');
const https = require('https');

const configPath = path.join(__dirname, 'config.json');

// Default config structure
const defaultConfig = {
  partnerUsername: 'username',
  streakMessage: '🔥 Pagi sayang! Jangan lupa nyalain apinya yaa!',
  alertTime: '09:00', // HH:MM (24-hour format)
  telegramBotToken: '',
  telegramChatId: ''
};

// Ensure config.json exists
if (!fs.existsSync(configPath)) {
  fs.writeFileSync(configPath, JSON.stringify(defaultConfig, null, 2));
  console.log('Created config.json. Please open it and fill in your details, then run this script again.');
  process.exit(0);
}

function loadConfig() {
  try {
    return JSON.parse(fs.readFileSync(configPath, 'utf8'));
  } catch (e) {
    console.error('Error reading config.json:', e.message);
    return defaultConfig;
  }
}

async function sendTelegramAlert(config) {
  const token = config.telegramBotToken;
  const chatId = config.telegramChatId;
  const user = config.partnerUsername;
  const message = config.streakMessage;

  if (!token || !chatId) {
    console.log('[ALERT] Time to send streak, but Telegram bot is not configured in config.json!');
    return;
  }

  const payload = JSON.stringify({
    chat_id: chatId,
    text: `🔥 [STREAK GUARD DAILY ALERT]\n\nTime to send streak to @${user}!\n\nYour message:\n"${message}"\n\nTap link below to launch TikTok directly:\nhttps://www.tiktok.com/@${user}`
  });

  const options = {
    hostname: 'api.telegram.org',
    port: 443,
    path: `/bot${token}/sendMessage`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': payload.length
    }
  };

  const req = https.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
      try {
        const json = JSON.parse(data);
        if (json.ok) {
          console.log(`[${new Date().toISOString()}] Success: Alert sent to Telegram.`);
        } else {
          console.error(`[${new Date().toISOString()}] Telegram Error:`, json.description);
        }
      } catch (err) {
        console.error('Error parsing Telegram response:', err.message);
      }
    });
  });

  req.on('error', (e) => {
    console.error(`[${new Date().toISOString()}] Connection Error:`, e.message);
  });

  req.write(payload);
  req.end();
}

console.log('Streak Guard Daemon started...');
console.log('Checking alert times every minute...');

let lastCheckedMinute = -1;

function tick() {
  const config = loadConfig();
  const alertTimeStr = config.alertTime;
  if (!alertTimeStr) return;

  const parts = alertTimeStr.split(':');
  const alertHour = parseInt(parts[0], 10);
  const alertMinute = parseInt(parts[1], 10);

  const now = new Date();
  
  // Get time in local timezone minutes since midnight
  const currentMinute = now.getHours() * 60 + now.getMinutes();
  const targetMinute = alertHour * 60 + alertMinute;

  if (currentMinute === targetMinute && lastCheckedMinute !== currentMinute) {
    lastCheckedMinute = currentMinute;
    console.log(`Daily alert time reached (${alertTimeStr}). Sending notification...`);
    sendTelegramAlert(config);
  }
}

// Tick once immediately and then every 30 seconds
tick();
setInterval(tick, 30000);
