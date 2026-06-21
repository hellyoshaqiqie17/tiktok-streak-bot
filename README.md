# TikTok Streak Guard - Never Lose Your Flame 🔥

Streak Guard is a premium, open-source dashboard tool designed to prevent you from losing your TikTok streak with your loved ones. Since TikTok does not offer a personal messaging API, this helper app provides a secure, lightweight way to configure daily reminders, send alerts to your phone via Telegram, and instantly open the TikTok DM room with your copied message in one tap.

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" />
</p>

---

## 🌟 Key Features

* **⏰ Daily Reminder Countdown**: Visual circular progress timer counting down to your daily alert hour.
* **📲 Telegram Bot Alerts**: Directly pushes streak reminder alerts to your phone via the official Telegram API.
* **⚡ One-Click Send**: A massive button that copies your streak message to the clipboard and instantly opens the partner's TikTok chat room.
* **🖥️ 24/7 Background Daemon**: Includes a zero-dependency local Node.js daemon script (`daemon.js`) to send alerts 24/7 without keeping a browser tab open.

---

## 🚀 Setting Up Telegram Notifications

To receive alerts on your phone, you need a Telegram Bot (free and takes 1 minute):

1. **Create a Telegram Bot**:
   * Open Telegram and search for the official account **`@BotFather`**.
   * Send the command `/newbot`.
   * Follow the prompts to give your bot a name and a username.
   * BotFather will send you an **HTTP API Token** (e.g. `123456789:ABCdefGhIJK...`). Save this!
2. **Find Your Chat ID**:
   * Search for **`@userinfobot`** or **`@GetIDBot`** in Telegram.
   * Press **Start** or send any message. It will reply with your unique **Id** (a string of numbers like `987654321`).
3. **Save & Test**:
   * Paste both your **Bot Token** and **Chat ID** into the Streak Guard dashboard settings.
   * Click **Send Test Alert** to verify you receive the reminder on your phone!

---

## ⚙️ Running the Background Daemon (24/7 Alerts)

If you don't want to keep your browser tab open, you can run the background daemon on your PC, laptop, or home server:

1. Open your terminal in this repository.
2. Run the daemon once to generate `config.json`:
   ```bash
   node daemon.js
   ```
3. Open the newly created `config.json` and fill in your details:
   ```json
   {
     "partnerUsername": "your_partner_username",
     "streakMessage": "🔥 Pagi sayang! Jangan lupa nyalain apinya yaa!",
     "alertTime": "09:00",
     "telegramBotToken": "YOUR_TELEGRAM_BOT_TOKEN",
     "telegramChatId": "YOUR_TELEGRAM_CHAT_ID"
   }
   ```
4. Start the background service:
   ```bash
   node daemon.js
   ```

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
