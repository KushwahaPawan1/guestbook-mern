import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001/messages";

function App() {
  const [messages, setMessages] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch((err) => console.error(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, message }),
    });
    const newMsg = await res.json();
    setMessages([newMsg, ...messages]);
    setName("");
    setMessage("");
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Guestbook</h1>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 10 }}>
        <input
          type="text"
          placeholder="Your name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: 8 }}
        />
        <textarea
          placeholder="Write a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          required
          style={{ padding: 8 }}
        />
        <button type="submit" style={{ padding: 10, cursor: "pointer" }}>
          Sign Guestbook
        </button>
      </form>

      <div style={{ marginTop: 30, display: "grid", gap: 12 }}>
        {messages.map((item) => (
          <div
            key={item._id}
            style={{ padding: 12, border: "1px solid #ddd", borderRadius: 8 }}
          >
            <strong>{item.name}</strong>
            <p style={{ margin: "6px 0 0" }}>{item.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;