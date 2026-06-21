// TikTok Streak Guard - Logic & Integrations v2

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const formConfig = document.getElementById('streak-config-form');
  const partnerUsername = document.getElementById('partner-username');
  const streakMessage = document.getElementById('streak-message');
  const reminderTime = document.getElementById('reminder-time');
  const timezoneOffset = document.getElementById('timezone-offset');
  const streakCount = document.getElementById('streak-count');
  const saveConfigBtn = document.getElementById('save-config-btn');
  const streakDaysDisplay = document.getElementById('streak-days-display');

  const countdownText = document.getElementById('countdown-text');
  const timerProgressRing = document.getElementById('timer-progress-ring');
  const launchDmBtn = document.getElementById('launch-dm-btn');

  // Notifications selector
  const notifChannel = document.getElementById('notification-channel-select');
  const discordConfigArea = document.getElementById('discord-config-area');
  const whatsappConfigArea = document.getElementById('whatsapp-config-area');
  
  const discordWebhookUrl = document.getElementById('discord-webhook-url');
  const waPhone = document.getElementById('wa-phone');
  const waApikey = document.getElementById('wa-apikey');
  const saveNotifBtn = document.getElementById('save-notif-btn');
  const testNotifBtn = document.getElementById('test-notif-btn');

  // Cron elements
  const generatedCronText = document.getElementById('generated-cron-text');
  const targetTimeInfo = document.getElementById('target-time-info');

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

  // Calculate and display GitHub Action Cron schedule
  function recalculateCronSchedule() {
    const timeVal = reminderTime.value; // e.g. "09:30"
    if (!timeVal) return;

    const parts = timeVal.split(':');
    const localHour = parseInt(parts[0], 10);
    const localMinute = parseInt(parts[1], 10);
    const offset = parseInt(timezoneOffset.value, 10); // e.g. 7

    // Convert to UTC: hour = (localHour - offset + 24) % 24
    const utcHour = (localHour - offset + 24) % 24;
    const cronStr = `${localMinute} ${utcHour} * * *`;

    generatedCronText.textContent = cronStr;

    // Display human-readable local target time info
    let period = 'AM';
    let displayHour = localHour;
    if (localHour >= 12) {
      period = 'PM';
      displayHour = localHour === 12 ? 12 : localHour - 12;
    } else if (localHour === 0) {
      displayHour = 12;
    }

    const formattedLocalTime = `${displayHour.toString().padStart(2, '0')}:${localMinute.toString().padStart(2, '0')} ${period}`;
    let tzName = 'WIB (GMT+7)';
    if (offset === 8) tzName = 'WITA (GMT+8)';
    if (offset === 9) tzName = 'WIT (GMT+9)';
    if (offset === 0) tzName = 'UTC (GMT+0)';

    targetTimeInfo.textContent = `${formattedLocalTime} ${tzName}`;
  }

  // Handle Channel swap
  notifChannel.addEventListener('change', () => {
    const channel = notifChannel.value;
    if (channel === 'discord') {
      discordConfigArea.style.display = 'block';
      whatsappConfigArea.style.display = 'none';
      logToTerminal('Notification channel set to Discord Webhook.');
    } else {
      discordConfigArea.style.display = 'none';
      whatsappConfigArea.style.display = 'block';
      logToTerminal('Notification channel set to WhatsApp (CallMeBot).');
    }
  });

  // Load Saved Configurations
  function loadSettings() {
    const savedUser = localStorage.getItem('streak_partner_user');
    const savedMsg = localStorage.getItem('streak_message');
    const savedTime = localStorage.getItem('streak_alert_time');
    const savedOffset = localStorage.getItem('streak_tz_offset');
    const savedCount = localStorage.getItem('streak_count');

    const savedChannel = localStorage.getItem('streak_notif_channel');
    const savedDiscordUrl = localStorage.getItem('streak_discord_url');
    const savedWaPhone = localStorage.getItem('streak_wa_phone');
    const savedWaApiKey = localStorage.getItem('streak_wa_apikey');

    if (savedUser) partnerUsername.value = savedUser;
    if (savedMsg) streakMessage.value = savedMsg;
    if (savedTime) reminderTime.value = savedTime;
    if (savedOffset) timezoneOffset.value = savedOffset;
    if (savedCount) {
      streakCount.value = savedCount;
      streakDaysDisplay.textContent = `${savedCount} Days`;
    }

    if (savedChannel) {
      notifChannel.value = savedChannel;
      notifChannel.dispatchEvent(new Event('change'));
    }
    if (savedDiscordUrl) discordWebhookUrl.value = savedDiscordUrl;
    if (savedWaPhone) waPhone.value = savedWaPhone;
    if (savedWaApiKey) waApikey.value = savedWaApiKey;

    recalculateCronSchedule();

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
    localStorage.setItem('streak_tz_offset', timezoneOffset.value);
    localStorage.setItem('streak_count', streakCount.value);

    streakDaysDisplay.textContent = `${streakCount.value} Days`;

    recalculateCronSchedule();
    logToTerminal(`Streak settings updated successfully! Target set to @${partnerUsername.value.trim()}`, 'success');
  });

  // Save Notification Settings
  saveNotifBtn.addEventListener('click', () => {
    localStorage.setItem('streak_notif_channel', notifChannel.value);
    localStorage.setItem('streak_discord_url', discordWebhookUrl.value.trim());
    localStorage.setItem('streak_wa_phone', waPhone.value.trim());
    localStorage.setItem('streak_wa_apikey', waApikey.value.trim());

    logToTerminal("Notification settings saved successfully.", "success");
  });

  // Send Test Notification
  testNotifBtn.addEventListener('click', async () => {
    const channel = notifChannel.value;
    const user = partnerUsername.value.trim() || 'Partner';
    const message = streakMessage.value.trim();

    const alertText = `🔔 [STREAK GUARD TEST ALERT]\n\nTime to send streak to @${user}!\n\nYour message:\n"${message}"\n\nTap link below to launch TikTok directly:\nhttps://www.tiktok.com/@${user}`;

    if (channel === 'discord') {
      const webhookUrl = discordWebhookUrl.value.trim();
      if (!webhookUrl) {
        logToTerminal("Discord Webhook URL is missing!", "danger");
        return;
      }

      logToTerminal("Sending test notification to Discord Webhook...");
      try {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ content: alertText })
        });

        if (response.ok) {
          logToTerminal("Test notification sent successfully to Discord!", "success");
        } else {
          logToTerminal(`Failed to send Discord notification: Status ${response.status}`, "danger");
        }
      } catch (error) {
        logToTerminal(`Network error sending Discord Webhook: ${error.message}`, "danger");
      }

    } else if (channel === 'whatsapp') {
      const phone = waPhone.value.trim();
      const apiKey = waApikey.value.trim();

      if (!phone || !apiKey) {
        logToTerminal("WhatsApp Phone Number or CallMeBot API Key is missing!", "danger");
        return;
      }

      logToTerminal("Sending test notification to WhatsApp via CallMeBot...");
      
      const formattedText = encodeURIComponent(alertText);
      // We will perform a fetch, but CallMeBot sometimes fails fetch due to CORS.
      // If it fails CORS, we will also open a background window to trigger it!
      const url = `https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${formattedText}&apikey=${apiKey}`;

      try {
        // Run fetch in mode 'no-cors' so it executes even if CORS is blocked
        await fetch(url, { mode: 'no-cors' });
        logToTerminal("WhatsApp request dispatched. Check your phone shortly!", "success");
      } catch (error) {
        logToTerminal("Failed to dispatch WhatsApp directly. Trying redirect browser trigger...", "warn");
        window.open(url, '_blank');
      }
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
    const tiktokUrl = `https://www.tiktok.com/@${user}`;
    window.open(tiktokUrl, '_blank');
    logToTerminal(`Opening TikTok profile for @${user} in a new tab...`);
  });

  // Schedule Reminder Tick (Checks local machine time)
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
  }

  // Initialize
  loadSettings();
  
  // Run timer every second
  setInterval(updateTimer, 1000);
  updateTimer();

  // Listen to time and timezone changes to update cron
  reminderTime.addEventListener('change', recalculateCronSchedule);
  timezoneOffset.addEventListener('change', recalculateCronSchedule);
});
