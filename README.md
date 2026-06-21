# TikTok Streak Guard - Cloud Scheduler Hub 🌐🔥

Streak Guard is a premium, open-source dashboard tool designed to prevent you from losing your TikTok streak with your loved ones. Hosted on **Vercel** or your local machine, and powered by **GitHub Actions**, it automates daily reminders directly to your Discord or WhatsApp channel. 

Since TikTok does not offer a personal messaging API, this helper app provides a secure way to schedule daily reminders in the cloud for free, prompting you to send the streak in one click.

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" />
</p>

---

## 🌟 Key Features

* **⏰ Daily Reminder Countdown**: Visual circular progress timer counting down to your daily alert hour.
* **🤖 GitHub Actions Scheduler**: Triggers daily reminder scripts at a customizable cron time, running 24/7 in the cloud.
* **💬 Discord & WhatsApp Notifications**: Direct message integration via Discord Webhooks or CallMeBot WhatsApp API.
* **⚡ One-Click Send**: A massive button that copies your streak message to the clipboard and instantly opens the partner's TikTok chat room.

---

## ⚙️ Setting Up Cloud Notifications (GitHub Actions)

Your repository contains the GitHub Actions workflow in `.github/workflows/streak-reminder.yml`. To configure it:

1. **Create Repository Secrets**:
   Go to your repository settings on GitHub: **Settings -> Secrets and variables -> Actions -> New repository secret**.
   Add the following secrets:
   * `PARTNER_USERNAME`: The TikTok username of your partner (e.g. `jane_doe`).
   * `STREAK_MESSAGE`: Your custom streak text.
   * `NOTIFICATION_CHANNEL`: Set this to `discord` or `whatsapp`.
2. **For Discord Alerts**:
   * Create a Discord webhook on a channel (**Channel Settings -> Integrations -> Webhooks -> Create Webhook**).
   * Copy the webhook URL and add it as a GitHub secret: `DISCORD_WEBHOOK_URL`.
3. **For WhatsApp Alerts**:
   * Text `+34 644 97 50 14` (CallMeBot) on WhatsApp with the text `I allow callmebot to send me messages`.
   * Save the API key and phone number.
   * Add them as GitHub secrets: `WHATSAPP_PHONE` and `WHATSAPP_API_KEY`.

---

## ⚡ Hosting on Vercel

Since this dashboard is a high-performance static web application, you can host it on Vercel for free in 10 seconds:

1. Go to [Vercel](https://vercel.com/) and sign in with your GitHub account.
2. Click **Add New -> Project**.
3. Select your repository `tiktok-streak-bot` and click **Deploy**.
4. That's it! Vercel will give you a public, production-grade URL (e.g. `tiktok-streak-bot.vercel.app`) so you can access your control panel from any device or phone.

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
