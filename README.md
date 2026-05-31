# MultiPost — Write Once, Publish Everywhere

<div align="center">

![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)
![React](https://img.shields.io/badge/React-19-61DAFB)
![Vite](https://img.shields.io/badge/Vite-7-646CFF)
[![GitHub stars](https://img.shields.io/github/stars/wlt-12311/multipost?style=social)](https://github.com/wlt-12311/multipost)
[![GitHub forks](https://img.shields.io/github/forks/wlt-12311/multipost?style=social)](https://github.com/wlt-12311/multipost)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![中文文档](https://img.shields.io/badge/README-中文-red)](README-zh.md)
[![☁️ Try Cloud Version](https://img.shields.io/badge/☁️-Free_Trial-667eea)](https://multiscene.yzrcloud.cn)

### AI-powered content repurposing tool for creators and indie makers.
### Write once, adapt for Twitter, LinkedIn, Xiaohongshu, WeChat, and more.

</div>

<p align="center">
  <img src="assets/demo.png" alt="MultiPost Demo" width="700" />
</p>

---

## ✨ Features

- **One input, multiple outputs** — Write source content once, AI adapts it for 6+ platforms
- **5 tone styles** — Professional, Casual, Storytelling, Educational, Promotional
- **Multi-language** — Generate in Chinese or English (more coming)
- **BYOK** — Use your own OpenAI / DeepSeek / compatible API key. Data stays in your browser.
- **Voiceover** — Text-to-speech for scene dubbing (requires API key with TTS support)
- **Standalone** — No backend, no database, no account needed
- **☁️ Cloud version** — [Try with pre-configured AI models](https://multiscene.yzrcloud.cn), no API key needed

## 🚀 Quick Start

```bash
git clone https://github.com/wlt-12311/multipost.git
cd multipost
npm install
npm run dev      # http://localhost:1420
```

Or try the **zero-config cloud version**: [multiscene.yzrcloud.cn](https://multiscene.yzrcloud.cn)

## 🛠️ Configuration

| Mode | Description |
|------|-------------|
| **BYOK (free)** | Enter your own API key in the app. Supports OpenAI, DeepSeek, or any OpenAI-compatible API. |
| **☁️ Cloud** | [Try instantly](https://multiscene.yzrcloud.cn) — pre-configured AI models, no setup needed. |

## 📦 Supported Platforms

| Platform | Output Format | Icon |
|----------|--------------|------|
| Twitter / X | Thread (numbered posts) | 🐦 |
| LinkedIn | Narrative article | 💼 |
| Xiaohongshu | Casual post with emojis | 📕 |
| WeChat (公众号) | Long-form article | 💬 |
| ProductHunt | Launch title + description | 🚀 |
| README | Full markdown | 📝 |
| Newsletter | Complete article with subject | 📧 |

## 🏗️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | UI framework |
| TypeScript | Type safety |
| Vite 7 | Build tool |
| CSS | Custom styling |

## 🌐 Deployment

MultiPost is a static SPA — deploy anywhere:

```bash
npm run build
# Upload dist/ to any static host (GitHub Pages, Vercel, Netlify, Nginx, etc.)
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/wlt-12311/multipost/issues).

## ⭐ Support

If you find this project useful, please consider:
- Giving a ⭐ star on GitHub
- [Trying the cloud version](https://multiscene.yzrcloud.cn)
- Sharing with friends and fellow creators

## 📄 License

MIT © 2026 Yuzhiran Tech. See [LICENSE](LICENSE) for details.

---

<p align="center">
  <a href="https://multiscene.yzrcloud.cn">☁️ Try Cloud Version</a>
  ·
  <a href="https://github.com/wlt-12311/multipost/issues">🐛 Report Bug</a>
  ·
  <a href="https://github.com/wlt-12311/multipost">⭐ Star on GitHub</a>
</p>
