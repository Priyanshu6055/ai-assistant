# 🧠 AI Assistant (Multilingual & Automation-Ready)

A powerful, **local-first AI Personal Assistant** that combines **voice interaction**, **system automation**, and **long-term memory**. It is designed to be a privacy-friendly alternative to cloud-based assistants, running entirely on your local machine using **Ollama** and **Node.js**.

![AI Assistant Banner](https://img.shields.io/badge/Status-Production%20Ready-green) ![License](https://img.shields.io/badge/License-ISC-blue)

---

## 🚀 Why Use This?

Unlike standard chatbots, this Assistant:
- **🗣️ Speaks Your Language**: Full support for **English**, **Hindi**, and **Hinglish** (mixed).
- **🤖 Automates Your PC**: Can open apps, write files, search the web, and run terminal commands.
- **🧠 Remembers You**: Learns your preferences and stores personal knowledge securely.
- **⚡ Real-Time Voice**: Features **Streaming TTS** (speaks as it thinks) and **Always-On** listening.
- **🔒 Privacy First**: All data and LLM inference happen locally. No data leaves your machine.

---

## ✨ Key Features

### 1. 🎤 Advanced Voice Interaction
- **Always-On Listening**: Wake it up naturally or keep it listening in the background.
- **Streaming TTS**: The AI speaks sentences *immediately* as they are generated, zero lag.
- **Indian Accent Support**: Prioritizes Indian English voices for a natural experience.
- **Multilingual**: Auto-detects if you speak Hindi/Hinglish and responds in the same style.

### 2. 🤖 System Automation Mode
- **Switch Modes**: Toggle between "Personal Assistant" (Chat) and "System Automation" (Action).
- **Control Tools**:
  - `OPEN_APP`: Launch applications (Notepad, Calculator, Chrome, etc).
  - `SEARCH_WEB`: Perform Google searches.
  - `CREATE_NOTE`: Write emails or notes directly to text files.
  - `RUN_COMMAND`: Execute safe terminal commands.

### 3. 🧠 Memory & Knowledge
- **Personal Knowledge Base**: Add facts about yourself (e.g., "I like spicy food", "My wifi password is...").
- **Context-Aware**: The AI uses this knowledge *only* when relevant to your question.
- **Persistent Chat**: Remembers past conversations to maintain context.

### 4. 🎨 Modern UI/UX
- **Glassmorphism Design**: Sleek, modern interface with dark/light mode support.
- **Responsive**: Fully functional on mobile and desktop.
- **Secure**: JWT Authentication and Protected Routes.

---

## 🛠️ Technology Stack

| Component | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | React, Vite, TailwindCSS | Fast, responsive UI with modern styling. |
| **Backend** | Node.js, Express | Robust server handling API, Auth, and Automation. |
| **Database** | MongoDB | Stores users, chats, knowledge togs, and preferences. |
| **AI Engine** | Ollama (Mistral/Llama3) | Local LLM for privacy and offline capability. |
| **Speech** | Web Speech API | Native browser support for STT and TTS (no API keys needed). |

---

## 📦 Installation & Setup Guide

### Prerequisites
- **Node.js** (v18+)
- **MongoDB** (Local or Atlas)
- **Ollama** (Installed and running)

### Step 1: Clone the Repository
```bash
git clone https://github.com/your-username/ai-assistant.git
cd ai-assistant
```

### Step 2: Backend Setup
1. Navigate to the server folder:
   ```bash
   cd server
   npm install
   ```
2. Create a `.env` file in `server/`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/ai_assistant
   JWT_SECRET=your_super_secret_key_here
   DATA_SECRET=your_32_char_random_key_here
   OLLAMA_MODEL=mistral
   CLIENT_URL=http://localhost:5173
   ```
3. Start the server:
   ```bash
   npm run dev
   ```

### Step 3: Frontend Setup
1. Navigate to the client folder:
   ```bash
   cd client
   npm install
   ```
2. Create a `.env` file in `client/`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
3. Start the frontend:
   ```bash
   npm run dev
   ```

### Step 4: AI Model Setup
Ensure Ollama is running and you have pulled a model (default is `mistral`):
```bash
ollama pull mistral
ollama serve
```

---

## 📖 Usage Guide

1. **Register/Login**: Create an account to secure your data.
2. **Dashboard**:
   - **Personal Mode**: Chat naturally, ask questions, teach it facts.
   - **Automation Mode**: Say "Open Notepad and write a poem" or "Search for latest news".
3. **Voice Mode**: Click "Start Voice Mode" (mic icon) to talk hands-free.
4. **Knowledge Base**: Go to the "Knowledge" tab to view or edit what the AI knows about you.

---

## 🤝 Contributing
Feel free to fork this project and submit Pull Requests. For major changes, please open an issue first.

## 📄 License
ISC License
