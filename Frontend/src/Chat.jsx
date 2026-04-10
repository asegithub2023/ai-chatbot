function Chat({
  messages,
  value,
  onInputChange,
  onSend,
  isLoading,
  error,
  chatEndRef,
}) {
  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSend(value);
    }
  };

  return (
    <section className="chat-panel">
      <div className="message-list" role="log" aria-live="polite">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`message-bubble ${message.role === "user" ? "message-user" : "message-assistant"}`}
          >
            <span>{message.content}</span>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {error && <div className="error-banner">{error}</div>}

      <form
        className="input-panel"
        onSubmit={(event) => {
          event.preventDefault();
          onSend(value);
        }}
      >
        <textarea
          className="message-input"
          placeholder="Type your message..."
          aria-label="Type your message"
          rows={2}
          value={value}
          onChange={(event) => onInputChange(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
        />
        <button
          type="submit"
          className="send-button"
          disabled={isLoading || !value.trim()}
        >
          {isLoading ? "Typing…" : "Send"}
        </button>
      </form>
    </section>
  );
}

export default Chat;
