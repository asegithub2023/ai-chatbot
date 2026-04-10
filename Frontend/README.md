# AI Chatbot Frontend

React + Vite frontend for a FastAPI streaming chatbot.

## Features

- Streaming response support using `fetch` + `ReadableStream`
- Chat history state
- Left/right user/AI message layout
- Auto-scroll to newest messages
- Disabled input while AI is replying
- Enter-to-send support
- Simple responsive styling

## Run locally

```bash
npm install
npm run dev
```

Open the app at `http://localhost:5173` and make sure your backend is running at `http://localhost:8000/chat`.

## Build

```bash
npm run build
```

## Notes

- Backend request body format:

```json
{
  "message": "...",
  "chat_history": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ]
}
```

- The frontend expects a streaming response body from the FastAPI backend.
