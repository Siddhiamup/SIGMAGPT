# 🤖 SigmaGPT – AI Chat Application

SigmaGPT is an AI-powered web application that replicates the core functionality of ChatGPT. It provides a clean conversational interface where users can interact with an AI model in real-time, with support for chat history and thread-based conversations.

---

## 🚀 Features

* 💬 Real-time AI chat interface
* 🧠 AI-powered responses using OpenRouter (GPT models)
* 🗂️ Thread-based conversation management
* 📝 Chat history storage using MongoDB
* ⚡ Fast and responsive UI built with React
* 🔐 Backend API built with Node.js & Express
* 🛡️ Error handling for API failures and invalid responses
* 🎨 Markdown rendering & syntax highlighting

---

## 🛠️ Tech Stack

### Frontend

* React.js
* CSS
* Context API

### Backend

* Node.js
* Express.js

### Database

* MongoDB (Mongoose)

### AI Integration

* OpenRouter API (Free GPT models)

---

## 📂 Project Structure

```
SIGMAGPT/
│
├── frontend/         # React frontend
│   ├── components/
│   ├── context/
│   └── App.jsx
│
├── backend/          # Node.js backend
│   ├── routes/
│   ├── models/
│   ├── utils/
│   └── server.js
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```
git clone https://github.com/Siddhiamup/SIGMAGPT.git
cd SIGMAGPT
```

---

### 2️⃣ Setup Backend

```
cd backend
npm install
```

Create a `.env` file in the backend folder:

```
OPENROUTER_API_KEY=your_api_key_here
MONGODB_URI=your_mongodb_connection_string
```

Run the backend:

```
npm start
```

---

### 3️⃣ Setup Frontend

```
cd frontend
npm install
npm run dev
```

---

## 🌐 API Endpoints

| Method | Endpoint        | Description                 |
| ------ | --------------- | --------------------------- |
| GET    | /api/thread     | Get all chat threads        |
| GET    | /api/thread/:id | Get messages of a thread    |
| POST   | /api/chat       | Send message & get AI reply |
| DELETE | /api/thread/:id | Delete a thread             |

---

## 🧠 How It Works

1. User sends a message from the frontend
2. Backend receives request via `/api/chat`
3. Message is stored in MongoDB
4. AI API (OpenRouter) is called
5. Response is returned and saved in DB
6. Chat UI updates in real-time

---

## ⚠️ Notes

* SigmaGPT may generate incorrect responses. Verify important information.
* Ensure your API key has access to the selected model.

---

## 🚀 Future Enhancements

* 🔄 Context-aware conversations (memory-based AI)
* 🔐 User authentication (JWT)
* 🌍 Deployment (Vercel + Render)
* ⌨️ Typing animation for responses
* 📱 Mobile responsiveness improvements

---

## 👩‍💻 Author

**Siddhi Amup**

* GitHub: https://github.com/Siddhiamup

---

## ⭐ Show Your Support

If you like this project, give it a ⭐ on GitHub!

---
