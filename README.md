# 🧠 AI Assistant (Voice + Chat + Memory)

A **local-first, privacy-friendly AI Assistant** built with **Node.js, MongoDB, React, and Ollama**, featuring:

- 🎧 Always-on voice assistant (Alexa-like in browser limits)
- 💬 Chat + Voice unified interaction
- 🧠 Long-term memory & preference learning
- 📚 Personal knowledge storage
- 🔐 Secure authentication (JWT)
- 🏠 Fully local LLM using **Ollama** (no cloud dependency)

---

## 🚀 What This Project Does

This project is **not just a chatbot**.

It is a **personal AI assistant system** that:

- Understands **user intent**
- Uses **personal knowledge only when relevant**
- Remembers **conversation history intelligently**
- Learns **user preferences over time**
- Works via **text or natural voice**
- Runs **entirely on your local machine**

Unlike typical chat apps, this assistant:
- Does **context selection**
- Does **memory gating**
- Avoids hallucinating personal data
- Evolves with usage

---

## 🧩 Core Features

### 🎤 Voice Assistant
- Always-on listening (browser-safe simulation)
- Auto-submit on natural silence
- Stops speaking if user interrupts
- Natural speech (chunked, pauses, fillers)

### 💬 Chat Assistant
- Clean chat UI
- Unified text + voice pipeline
- Context-aware responses

### 🧠 Memory System
- Saves relevant chats only
- Uses chat history **only when needed**
- Prevents context pollution

### 📚 Personal Knowledge
- User-defined knowledge entries
- Scored and updated by satisfaction signals
- Used only for personal queries

### ⚙️ Preference Learning
- Auto-tunes tone, verbosity, emoji usage
- Based on conversation signals
- Happens asynchronously (non-blocking)

---


## 📦 Installation & Setup

Follow these steps to run the AI Assistant locally on your machine.

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/ai-assistant.git
cd ai-assistant


2️⃣ Install Dependencies
Backend
cd server
npm install


Frontend
cd client
npm install


3️⃣ Setup Environment Variables

Create a .env file in server/:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ai_assistant
JWT_SECRET=super_secret_key
DATA_SECRET=12345678901234567890123456789012

4️⃣ Setup Ollama (Local LLM)

Install Ollama:
👉 https://ollama.com

Pull a model (example):

ollama pull llama3

Make sure Ollama is running:

ollama serve

Your backend will automatically connect to it.

5️⃣ Run the Project
Backend
cd server
npm run dev

Frontend
cd client
npm run dev


Open:

http://localhost:5173

