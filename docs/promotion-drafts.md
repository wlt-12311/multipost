# V2EX 帖文草稿

**标题：**
[分享] 写了一个开源的多平台内容改写工具，一篇稿子自动适配6个平台

**正文：**

做自媒体的朋友应该都有这个痛点：写一篇内容，要改好几版才能适配不同平台。

公众号要长篇正式文，小红书要种草风带 emoji，Twitter 要短平快，LinkedIn 要专业叙事……内容一样，调性完全不同。

我之前每发一个平台就手动改一次，改了半年实在受不了，自己写了个工具。

项目叫 **MultiPost（多境）**，核心功能就一个：

> ✍️ 写一遍 → AI 自动适配 6+ 平台

支持平台：
- Twitter/X（推文串格式）
- LinkedIn（叙事文章）
- 小红书（种草风格）
- 微信公众号（长文正式调性）
- ProductHunt（发布文案）
- NewsLetter

支持 5 种语气切换：专业 / 随和 / 讲故事 / 教育 / 促销

**两种使用方式：**

1️⃣ **BYOK 模式（免费）** — 用自己的 OpenAI/DeepSeek API Key，纯前端 SPA，数据不出浏览器，源码在这：
https://github.com/wlt-12311/multipost

2️⃣ **云端版（即开即用）** — 不需要 API Key，配置好的模型直接用：
https://multiscene.yzrcloud.cn

技术栈：React 19 + TypeScript + Vite 7，纯前端，无后端无数据库，部署到任何静态托管就能用。

刚上线几天，功能还在迭代中，欢迎 Star、提 Issue、吐槽功能。

有什么问题可以回帖交流 👇

---

## Twitter/X 推文串草稿

**Tweet 1:**
做了一个开源工具，写一遍内容，AI 自动适配 6+ 平台。
Twitter 推文串、小红书种草、公众号长文、LinkedIn 叙事……一键生成。
开源 MIT，可以自己部署。
✨ https://multiscene.yzrcloud.cn

**Tweet 2:**
痛点很简单：你花 1 小时写一篇内容，但要花 2 小时改 6 个版本适配不同平台。
目的是让你的内容一次创作，每个平台都获得最佳的呈现方式。

**Tweet 3:**
5 种语气随意切换：
• 专业 → 给 LinkedIn
• 随和 → 给小红书
• 促销 → 给 ProductHunt
• 讲故事 → 给公众号
• 教育 → 给 NewsLetter

**Tweet 4:**
两种使用方式：
① BYOK：用自己的 API Key，数据不出浏览器
② 云端版：开箱即用，不需要配置
https://multiscene.yzrcloud.cn

**Tweet 5:**
开源地址：github.com/wlt-12311/multipost
欢迎 Star ⭐ 和 PR 🤝
Built with React 19 + TypeScript + Vite 7

---

## ProductHunt 英文文案草稿

**Title:**
MultiPost — Write Once, Publish Everywhere

**Tagline:**
AI-powered content repurposing tool. One source, auto-adapted for Twitter, LinkedIn, Xiaohongshu, WeChat, and more.

**Description:**
MultiPost is a free, open-source, privacy-first content repurposing tool. Write your content once, and AI adapts it for 6+ platforms with the right tone and format for each.

Key features:
• One input → multi-platform output (Twitter/X, LinkedIn, Xiaohongshu, WeChat, Newsletter, ProductHunt)
• 5 tone styles: Professional, Casual, Storytelling, Educational, Promotional
• BYOK (Bring Your Own Key) mode — your data stays in your browser
• Cloud version available — no API key needed
• Built with React 19 + TypeScript + Vite
• Open source (MIT)

**First comment:**
Hi ProductHunt! 👋

I built MultiPost because I was tired of manually rewriting the same content for different platforms. A WeChat article needs a completely different tone from a Twitter thread or a Xiaohongshu post.

MultiPost is:
- 🆓 Free & open source (MIT)
- 🔒 Privacy-first (BYOK mode, data stays in browser)
- ☁️ Cloud version with pre-configured models
- 📦 Zero backend, deploy as static SPA

Would love to hear your feedback and suggestions!
