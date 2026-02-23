import React, { useState } from "react";
import axios from "axios";

function Chatbot() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const chat = async () => {
    const res = await axios.post("http://127.0.0.1:8000/chat", {
      message,
    });
    setReply(res.data.response);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Chatbot</h2>
      <input placeholder="Say hi..." onChange={(e) => setMessage(e.target.value)} />
      <button onClick={chat}>Send</button>
      <h3>Bot: {reply}</h3>
    </div>
  );
}

export default Chatbot;