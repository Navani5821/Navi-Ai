# Grok Chat - Glassmorphism UI

A beautiful Grok-like chatbot interface built with React, Tailwind CSS, Framer Motion, and FastAPI.

![Glassmorphism UI](https://img.shields.io/badge/UI-Glassmorphism-blue)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-Python-009688?logo=fastapi)

## Features

- **Glassmorphism Design** - Translucent panels with backdrop blur and subtle borders
- **Framer Motion Animations** - Smooth message entry, typing indicators, sidebar transitions
- **FastAPI Backend** - Secure proxy to xAI Grok API
- **Responsive Layout** - Works on desktop and mobile devices
- **Conversation Management** - Multiple chat sessions with sidebar navigation

## Project Structure

```
g:/Chat Bot/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── requirements.txt     # Python dependencies
│   └── .env                 # API keys (create from .env.example)
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── MessageBubble.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── InputArea.jsx
│   │   │   └── TypingIndicator.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
└── README.md
```

## Setup Instructions

### Prerequisites

- Python 3.8+
- Node.js 18+
- Grok API key from [xAI Console](https://console.x.ai/)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
```bash
# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Create `.env` file:
```bash
cp .env.example .env
```

6. Add your Grok API key to `.env`:
```env
GROK_API_KEY=your_actual_api_key_here
```

7. Start the FastAPI server:
```bash
python main.py
```

The backend will run at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run at `http://localhost:5173`

## Usage

1. Open your browser and navigate to `http://localhost:5173`
2. Start typing in the input area and press Enter or click the send button
3. The message will be sent to the FastAPI backend, which forwards it to the Grok API
4. The response will stream back and display in the chat window

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Health check |
| `/chat` | POST | Send messages to Grok API |

### Example Request

```json
POST http://localhost:8000/chat
Content-Type: application/json

{
  "messages": [
    {"role": "user", "content": "Hello, Grok!"}
  ],
  "model": "grok-beta",
  "stream": false
}
```

## Customization

### Colors
Edit `frontend/tailwind.config.js` to customize the color scheme:

```js
colors: {
  glass: {
    100: 'rgba(255, 255, 255, 0.1)',
    200: 'rgba(255, 255, 255, 0.2)',
  },
}
```

### Animations
Edit animation parameters in component files using Framer Motion:

```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4 }}
>
```

## Troubleshooting

### CORS Errors
If you encounter CORS errors, ensure the backend is running and the `allow_origins` in `main.py` includes your frontend URL.

### API Key Issues
Verify your `.env` file is in the `backend/` directory and contains a valid `GROK_API_KEY`.

### Port Conflicts
- Backend runs on port `8000`
- Frontend runs on port `5173`

If these ports are in use, you can change them in the respective configuration files.

## Technologies Used

- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, Lucide Icons
- **Backend**: FastAPI, HTTPX, Python-dotenv
- **API**: xAI Grok API

## License

MIT License

