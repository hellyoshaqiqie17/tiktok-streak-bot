// TikTok Streak Guard - Logic & Integrations

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const formConfig = document.getElementById('streak-config-form');
  const partnerUsername = document.getElementById('partner-username');
  const streakMessage = document.getElementById('streak-message');
  const reminderTime = document.getElementById('reminder-time');
  const streakCount = document.getElementById('streak-count');
  const saveConfigBtn = document.getElementById('save-config-btn');
  const streakDaysDisplay = document.getElementById('streak-days-display');

  const countdownText = document.getElementById('countdown-text');
  const timerProgressRing = document.getElementById('timer-progress-ring');
  const launchDmBtn = document.getElementById('launch-dm-btn');

  const tgConfigForm = document.getElementById('tg-config-form');
  const tgBotToken = document.getElementById('tg-bot-token');
  const tgChatId = document.getElementById('tg-chat-id');
  const saveTgBtn = document.getElementById('save-tg-btn');
  const testTgBtn = document.getElementById('test-tg-btn');
  const tgStatus = document.getElementById('tg-status');

  const logsTerminal = document.getElementById('logs-terminal');
  const clearLogsBtn = document.getElementById('clear-logs-btn');

  // Logs Terminal Helper
  function logToTerminal(message, type = 'info') {
    const time = new Date().toTimeString().split(' ')[0];
    const logLine = document.createElement('div');
    logLine.className = 'log-line';
    
    if (type === 'success') {
      logLine.classList.add('log-success');
      logLine.textContent = `[${time}] SUCCESS: ${message}`;
    } else if (type === 'danger') {
      logLine.classList.add('log-danger');
      logLine.textContent = `[${time}] ALERT: ${message}`;
    } else {
      logLine.textContent = `[${time}] INFO: ${message}`;
    }
    
    logsTerminal.appendChild(logLine);
    logsTerminal.scrollTop = logsTerminal.scrollHeight;
  }

  // Clear Logs
  clearLogsBtn.addEventListener('click', () => {
    logsTerminal.innerHTML = '';
    logToTerminal('System activity log cleared.');
  });

  // Load Saved Configurations
  function loadSettings() {
    const savedUser = localStorage.getItem('streak_partner_user');
    const savedMsg = localStorage.getItem('streak_message');
    const savedTime = localStorage.getItem('streak_alert_time');
    const savedCount = localStorage.getItem('streak_count');

    const savedToken = localStorage.getItem('streak_tg_token');
    const savedChatId = localStorage.getItem('streak_tg_chat_id');

    if (savedUser) partnerUsername.value = savedUser;
    if (savedMsg) streakMessage.value = savedMsg;
    if (savedTime) reminderTime.value = savedTime;
    if (savedCount) {
      streakCount.value = savedCount;
      streakDaysDisplay.textContent = `${savedCount} Days`;
    }

    if (savedToken) tgBotToken.value = savedToken;
    if (savedChatId) tgChatId.value = savedChatId;

    if (savedUser && savedTime) {
      logToTerminal(`Configurations loaded. Target: @${savedUser}, Daily Alert: ${savedTime}.`);
    }
  }

  // Save Settings
  saveConfigBtn.addEventListener('click', () => {
    if (!formConfig.checkValidity()) {
      formConfig.reportValidity();
      return;
    }

    localStorage.setItem('streak_partner_user', partnerUsername.value.trim());
    localStorage.setItem('streak_message', streakMessage.value.trim());
    localStorage.setItem('streak_alert_time', reminderTime.value);
    localStorage.setItem('streak_count', streakCount.value);

    streakDaysDisplay.textContent = `${streakCount.value} Days`;

    logToTerminal(`Streak settings updated successfully! Target set to @${partnerUsername.value.trim()}`, 'success');
  });

  // Save Telegram Settings
  saveTgBtn.addEventListener('click', () => {
    localStorage.setItem('streak_tg_token', tgBotToken.value.trim());
    localStorage.setItem('streak_tg_chat_id', tgChatId.value.trim());

    if (tgBotToken.value && tgChatId.value) {
      tgStatus.textContent = "CONNECTED";
      tgStatus.className = "status-indicator-badge text-emerald";
      logToTerminal("Telegram credentials saved.", "success");
    } else {
      tgStatus.textContent = "STANDBY";
      tgStatus.className = "status-indicator-badge text-cyan";
    }
  });

  // Send Test Notification
  testTgBtn.addEventListener('click', async () => {
    const token = tgBotToken.value.trim();
    const chatId = tgChatId.value.trim();
    const message = streakMessage.value.trim();

    if (!token || !chatId) {
      logToTerminal("Telegram Bot Token or Chat ID is missing!", "danger");
      return;
    }

    logToTerminal("Sending test notification via Telegram...");
    
    // Webhook details: https://api.telegram.org/bot<token>/sendMessage
    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    const payload = {
      chat_id: chatId,
      text: `🔔 [Streak Guard Test Alert]\n\nTarget: @${partnerUsername.value || 'Partner'}\nMessage:\n"${message}"\n\nLink to chat:\nhttps://www.tiktok.com/@${partnerUsername.value || ''}`
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const resData = await response.json();
      if (resData.ok) {
        logToTerminal("Test notification sent successfully to Telegram!", "success");
      } else {
        logToTerminal(`Failed to send Telegram: ${resData.description}`, "danger");
      }
    } catch (error) {
      logToTerminal(`Network error sending Telegram: ${error.message}`, "danger");
    }
  });

  // Quick launch button: Copy message & Open TikTok DM
  launchDmBtn.addEventListener('click', () => {
    const user = partnerUsername.value.trim();
    const msg = streakMessage.value.trim();

    if (!user) {
      logToTerminal("Please configure your partner's username first!", "danger");
      return;
    }

    // 1. Copy to clipboard
    navigator.clipboard.writeText(msg)
      .then(() => {
        logToTerminal(`Copied streak message to clipboard: "${msg}"`, "success");
      })
      .catch(err => {
        logToTerminal(`Clipboard copy failed: ${err.message}`, "danger");
      });

    // 2. Open TikTok URL
    // Direct URL for mobile/web app: https://www.tiktok.com/@username
    const tiktokUrl = `https://www.tiktok.com/@${user}`;
    window.open(tiktokUrl, '_blank');
    logToTerminal(`Opening TikTok profile for @${user} in a new tab...`);
  });

  // Trigger real notification
  async function triggerReminderNotification() {
    const token = localStorage.getItem('streak_tg_token');
    const chatId = localStorage.getItem('streak_tg_chat_id');
    const user = localStorage.getItem('streak_partner_user') || 'Partner';
    const message = localStorage.getItem('streak_message') || '🔥 Nyalain apinya sayang!';

    if (!token || !chatId) {
      logToTerminal("Reminder triggered but Telegram Bot is not configured!", "danger");
      return;
    }

    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    const payload = {
      chat_id: chatId,
      text: `🔥 [STREAK GUARD DAILY ALERT]\n\nTime to send streak to @${user}!\n\nYour message:\n"${message}"\n\nTap link below to launch TikTok directly:\nhttps://www.tiktok.com/@${user}`
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (data.ok) {
        logToTerminal(`Daily reminder sent to Telegram!`, "success");
      } else {
        logToTerminal(`Failed to send daily Telegram reminder: ${data.description}`, "danger");
      }
    } catch (e) {
      logToTerminal(`Network error sending daily Telegram reminder: ${e.message}`, "danger");
    }
  }

  // Schedule Reminder Tick
  let lastCheckedMinute = -1;

  function updateTimer() {
    const alertTimeStr = reminderTime.value; // e.g. "09:00"
    if (!alertTimeStr) return;

    const parts = alertTimeStr.split(':');
    const alertHour = parseInt(parts[0], 10);
    const alertMinute = parseInt(parts[1], 10);

    const now = new Date();
    
    // Set alert date
    let target = new Date();
    target.setHours(alertHour, alertMinute, 0, 0);

    // If target has passed today, set to tomorrow
    if (now >= target) {
      target.setDate(target.getDate() + 1);
    }

    const diff = target.getTime() - now.getTime(); // diff in ms
    
    // Format Countdown HH:MM:SS
    const totalSeconds = Math.floor(diff / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    countdownText.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    // Update conic-gradient ring percentage (percentage of 24 hours left)
    const maxSeconds = 24 * 3600;
    const percentage = (totalSeconds / maxSeconds) * 100;
    timerProgressRing.style.background = `conic-gradient(var(--clr-tiktok-cyan) ${percentage}%, rgba(255, 255, 255, 0.05) 0)`;

    // Check if current time matches reminder time (tick once per minute)
    const currentMinute = now.getHours() * 60 + now.getMinutes();
    const targetMinute = alertHour * 60 + alertMinute;

    if (currentMinute === targetMinute && lastCheckedMinute !== currentMinute) {
      lastCheckedMinute = currentMinute;
      logToTerminal("Daily Alert Time reached! Triggering notifications...", "success");
      triggerReminderNotification();
    }
  }

  // Initialize
  loadSettings();
  
  if (tgBotToken.value && tgChatId.value) {
    tgStatus.textContent = "CONNECTED";
    tgStatus.className = "status-indicator-badge text-emerald";
  }

  // Run timer every second
  setInterval(updateTimer, 1000);
  updateTimer();
});
