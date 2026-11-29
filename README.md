# 🎧 iField Music Lab

**Your Music. Your Universe.**

iField Music Lab is an independent AI music creation studio built around creativity, freedom and creator-first principles.

Our mission is to give creators tools to transform ideas into original musical experiences.

## ✦ Vision

* Original music creation
* AI-assisted creative workflows
* Unique musical identities
* Male and female vocal experiences
* Ukrainian music and global sound exploration
* Creator-first rights and transparent attribution

## 🚀 Features

* **Music DNA** prompt builder (genre, mood, BPM, vocals, language, instruments, lyrics)
* **AI enhancement** of your idea (Google Gemini): improved concept, instruments, style tags
* **AI music generation** (Google Lyria 3): a 30-second track delivered to your Telegram chat
* **Telegram Mini App** with bot, native haptics and sign-in via Telegram
* **Telegram Stars** payments for AI credits (digital goods, XTR)
* **Languages:** Ukrainian, English, Russian: auto-detected, with a switcher
* Light and dark themes, responsive, iPhone safe-area ready
* Project saving and loading (stays in your browser)
* Project passport export (TXT) and native share

## 🛠 Technology

| Layer | Stack |
|---|---|
| Frontend | HTML · CSS · vanilla JavaScript (GitHub Pages) |
| Backend | Cloudflare Workers |
| Database | Cloudflare D1 (users, credits, payments, limits) |
| AI | Google Gemini API |
| Bot & payments | Telegram Bot API, Mini Apps, Telegram Stars |

Secrets (`BOT_TOKEN`, `GEMINI_API_KEY`, `WEBHOOK_SECRET`) live only in Cloudflare. Nothing secret is stored in this repository.

## 🔒 Security & Privacy

* Telegram `initData` is verified with HMAC on the server; users cannot be spoofed
* Webhook is protected with Telegram's `secret_token`
* Payments are idempotent (one charge ID can never credit twice) and refundable
* Per-user and global rate limits; credits are returned if the AI fails
* Content-Security-Policy on the site; AI output is rendered as plain text
* Bot commands: `/terms`, `/privacy`, `/paysupport`, `/deletedata`

Note: on Google's free Gemini tier, submitted text may be used to improve Google's products. Users are told not to send personal data.

## 🌌 Creator First

Your music. Your creative identity.

iField Music Lab provides creative tools and studio attribution. It does not claim ownership of a user's music merely because its tools were used.

Rights and commercial permissions depend on applicable law and the terms of the selected AI model or provider.

## 📍 Status

Beta — concepts, prompts, AI-assisted ideas and AI music generation (enabled once the paid Gemini key is set up).

## 📂 Repository layout

```
index.html · app.js · styles.css   → website (GitHub Pages)
worker.js · wrangler.toml          → Cloudflare Worker (auto-deployed from GitHub)
schema.sql                         → D1 database tables
```

© iField Music Lab

Independent creative technology by iField.

Your Music. Your Rights. Our Creative Technology.
