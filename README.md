# Sophie 👗

**An AI-powered fashion assistant with real-time voice interactions.**

Sophie is a voice-enabled shopping assistant that helps you explore fashion items, get personalized recommendations, and make purchase decisions — all through natural conversation.

> *"Hi, I'm Sophie, your fashion assistant! How can I assist you today?"*

---

## 🎬 Demo

[![Sophie browsing the store and opening a product, driven entirely by voice](docs/demo.gif)](https://x.com/aldrinjenson/status/1797706930372407734)

Every click above is made by the agent in response to voice. ▶ **[Watch the full 2-minute demo with sound on X](https://x.com/aldrinjenson/status/1797706930372407734).**

---

## ✨ Features

- **🎤 Voice-First Shopping** — Browse and shop using natural voice commands
- **👗 Smart Recommendations** — Get personalized fashion suggestions based on category & budget
- **🛒 End-to-End Purchase Flow** — From browsing to checkout, all via conversation
- **⚡ Ultra-low Latency** — Powered by [VAPI](https://vapi.ai/) for instant responses
- **🔊 Natural Voice** — ElevenLabs voice synthesis for human-like interaction

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| [Next.js 14](https://nextjs.org/) | React framework |
| [VAPI](https://vapi.ai/) | Real-time voice AI infrastructure |
| [OpenAI GPT-3.5](https://openai.com/) | Language model & function calling |
| [ElevenLabs](https://elevenlabs.io/) | Voice synthesis |
| [Fuse.js](https://fusejs.io/) | Fuzzy search for product matching |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |

---

## 🚀 Quick Start

```bash
# Clone the repo
git clone https://github.com/aldrinjenson/fashion-agent.git
cd fashion-agent

# Install dependencies
npm install

# Set up environment variables
cp example.env .env.local
# Add your VAPI token to .env.local

# Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and start shopping with Sophie!

---

## 🤖 How It Works

Sophie uses **function calling** to handle the shopping flow:

1. **`suggestFashionItems`** — Recommends items based on category & budget
2. **`confirmDetails`** — Confirms size, color, and quantity selections
3. **`purchaseFashionItem`** — Processes the final purchase with shipping

All interactions happen in real-time through voice, making it feel like talking to a real shopping assistant.

---

## 📁 Project Structure

```
fashion-agent/
├── assistants/       # AI assistant configuration & personality
├── components/       # React UI components
├── config/           # Environment configuration
├── data/             # Product catalog data
├── hooks/            # Custom React hooks
├── lib/              # Utilities & SDK setup
├── pages/            # Next.js pages & API routes
└── styles/           # Global styles
```

---

## 📝 License

MIT License - see [LICENSE](LICENSE) for details.

---

## 👤 Author

**Aldrin Jenson** — [@aldrinjenson](https://twitter.com/aldrinjenson)

[GitHub](https://github.com/aldrinjenson) • [Twitter](https://twitter.com/aldrinjenson) • [LinkedIn](https://linkedin.com/in/aldrinjenson)
