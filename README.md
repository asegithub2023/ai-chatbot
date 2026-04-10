# AI Chatbot Web Application

A simple web-based AI chatbot that provides real-time streaming responses using OpenAI's API. Built with a React frontend and FastAPI backend for a clean, interactive user experience.

## Features

- **Real-time Streaming Responses**: Get instant AI replies as they generate.
- **Chat History**: Maintains conversation context for coherent interactions.
- **Clean UI**: Simple and intuitive interface for easy chatting.

## Tech Stack

- **Frontend**: React with Vite for fast development and building.
- **Backend**: FastAPI (Python) for high-performance API endpoints.
- **AI Integration**: OpenAI API for generating responses.

## Project Structure

```
AI Chatbot/
├── main.py                 # FastAPI backend server
├── requirements.txt        # Python dependencies
└── Frontend/
    ├── index.html          # Main HTML file
    ├── package.json        # Node.js dependencies and scripts
    ├── vite.config.js      # Vite configuration
    └── src/
        ├── App.jsx         # Main React app component
        ├── Chat.jsx        # Chat interface component
        ├── main.jsx        # React entry point
        └── styles.css      # CSS styles
```

## How to Run the Project

### Prerequisites

- Python 3.8+ installed
- Node.js 16+ installed
- OpenAI API key (get one from [OpenAI](https://platform.openai.com/))

### Backend Setup

1. Create a virtual environment:
   ```
   python -m venv .venv
   ```
2. Activate the virtual environment:
   - Windows: `.venv\Scripts\activate`
   - macOS/Linux: `source .venv/bin/activate`
3. Install dependencies:
   ```
   pip install -r requirements.txt
   ```
4. Set up environment variables (see below).
5. Run the server:
   ```
   uvicorn main:app --reload
   ```

   - Backend will run on `http://localhost:8000`

### Frontend Setup

1. Navigate to the Frontend directory:
   ```
   cd Frontend
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm run dev
   ```

   - Frontend will run on `http://localhost:5173`

### Access the App

- Open `http://localhost:5173` in your browser.
- The frontend will connect to the backend automatically.

## Environment Variables

Create a `.env` file in the root directory (next to `main.py`) with the following:

```
OPENAI_API_KEY=your_openai_api_key_here
MODEL_NAME=gpt-3.5-turbo
```

- Replace `your_openai_api_key_here` with your actual OpenAI API key.
- `MODEL_NAME` can be changed to other OpenAI models like `gpt-4` if available.

## API Endpoint

### POST /chat

Sends a message to the AI and receives a streaming response.

**Request Body Example:**

```json
{
  "message": "Hello, how are you?",
  "history": [
    { "role": "user", "content": "Previous message" },
    { "role": "assistant", "content": "Previous response" }
  ]
}
```

- `message`: The user's current message.
- `history`: Array of previous messages for context (optional but recommended).
- Response is streamed in real-time using Server-Sent Events (SSE).

## Current Status

- ✅ Streaming responses work correctly.
- ✅ Chat history maintains context.
- ✅ Basic prompt engineering implemented for better responses.

## Future Improvements

- Add RAG (Retrieval-Augmented Generation) for chatting with documents.
- Implement user authentication.
- Enhance UI/UX with typing animations and better design.
- Add persistent memory using a database.
- Support agent-based workflows.
- Deploy to cloud platforms like Render or Vercel.

## Notes for Developers

- Always start the backend server before the frontend to avoid connection issues.
- If you encounter CORS errors, ensure the backend is running and configured correctly.
- For development, use `--reload` with uvicorn to auto-restart on code changes.
- Keep the project structure simple; add new features in logical places.
