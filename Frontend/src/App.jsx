import { useEffect, useRef, useState } from "react";
import Chat from "./Chat";

const API_URL = "https://ai-chatbot-backend-085f.onrender.com/chat";

function App() {
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello! Send a message and I will reply in real time.",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  async function handleSend(messageText) {
    const trimmedMessage = messageText.trim();
    if (!trimmedMessage || isLoading) {
      return;
    }

    setError("");
    setIsLoading(true);

    const nextUserMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmedMessage,
    };

    const assistantPlaceholder = {
      id: `assistant-${Date.now()}`,
      role: "assistant",
      content: "",
    };

    setMessages((current) => [
      ...current,
      nextUserMessage,
      assistantPlaceholder,
    ]);
    setInputValue("");

    const chatHistory = [
      ...messages.map(({ role, content }) => ({ role, content })),
      { role: "user", content: trimmedMessage },
    ];

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmedMessage,
          chat_history: chatHistory,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      if (!response.body) {
        throw new Error("Streaming response body is unavailable.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        const chunk = decoder.decode(value, { stream: true });
        if (!chunk) {
          continue;
        }

        setMessages((current) => {
          const lastMessage = current[current.length - 1];
          if (!lastMessage || lastMessage.role !== "assistant") {
            return current;
          }
          const updatedAssistant = {
            ...lastMessage,
            content: lastMessage.content + chunk,
          };
          return [...current.slice(0, -1), updatedAssistant];
        });
      }
    } catch (err) {
      setError("Unable to fetch response. Please try again.");
      setMessages((current) => {
        const lastMessage = current[current.length - 1];
        if (lastMessage?.role === "assistant") {
          return [
            ...current.slice(0, -1),
            {
              ...lastMessage,
              content: `${lastMessage.content} (response interrupted due to error)`,
            },
          ];
        }
        return current;
      });
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <div className="app-card">
        <header className="app-header">
          <div>
            <h1>AI Chatbot</h1>
            <p>FastAPI streaming chat with real-time assistant typing.</p>
          </div>
        </header>

        <Chat
          messages={messages}
          value={inputValue}
          onInputChange={setInputValue}
          onSend={handleSend}
          isLoading={isLoading}
          error={error}
          chatEndRef={chatEndRef}
        />
      </div>
    </div>
  );
}

export default App;
