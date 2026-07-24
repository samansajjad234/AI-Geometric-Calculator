import { askAI as askAIBackend } from "../services/api";
import { getGeometryData } from "../utils/geogebraHelper";
import { useState } from "react";

function AIChat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]); // { role: "user" | "ai", text: string }
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    const trimmed = question.trim();
    if (!trimmed) {
      alert("Please enter a math question.");
      return;
    }

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setQuestion("");
    setLoading(true);

    const geoData = getGeometryData();

    const fullPrompt = geoData
      ? `The geometry canvas currently contains these objects:\n${geoData}\n\nUser question: ${trimmed}`
      : trimmed;

    const answer = await askAIBackend(fullPrompt);

    setMessages((prev) => [...prev, { role: "ai", text: answer }]);
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAsk();
    }
  };

  return (
    <div className="ai-chat">
      <h2>🤖 AI Math Solver</h2>

      <div className="chat-window">
        {messages.length === 0 && !loading && (
          <div className="chat-empty">Ask any math or geometry question to get started.</div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`chat-bubble ${msg.role === "user" ? "chat-bubble-user" : "chat-bubble-ai"}`}
          >
            <span className="chat-bubble-label">
              {msg.role === "user" ? "You" : "AI"}
            </span>
            <p>{msg.text}</p>
          </div>
        ))}

        {loading && (
          <div className="chat-bubble chat-bubble-ai chat-bubble-loading">
            <span className="chat-bubble-label">AI</span>
            <p>Thinking...</p>
          </div>
        )}
      </div>

      <div className="chat-input-row">
        <textarea
          rows="2"
          placeholder="Ask any Math or Geometry Question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={handleAsk} disabled={loading}>
          {loading ? "..." : "Solve with AI"}
        </button>
      </div>
    </div>
  );
}

export default AIChat;