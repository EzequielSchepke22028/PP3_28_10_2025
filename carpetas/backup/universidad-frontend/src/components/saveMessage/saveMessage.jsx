import axios from 'axios';

const saveMessage = async (sender, message) => {
  try {
    const userId = localStorage.getItem("userId"); // obtengo el userId
    if (!userId) return;

    await axios.post("http://localhost:3000/api/chat/save", {
      userId,
      sender,
      message
    });

    console.log("Mensaje guardado con éxito");
  } catch (err) {
    console.error("Error guardando mensaje:", err);
  }
};

export default saveMessage;



/*import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Chatbot.css";

function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");

  // Función para guardar mensajes en la base de datos
  const saveMessage = async (sender, message) => {
    try {
      const userId = localStorage.getItem("userId");
      if (!userId) return;
      await axios.post("http://localhost:3000/api/chat/save", {
        userId,
        sender,
        message,
      });
    } catch (err) {
      console.error("Error guardando mensaje:", err);
    }
  };

  // Función para obtener respuesta del bot
  const getBotResponse = async (userMessage) => {
    // Aquí va la lógica real de tu bot o llamada a IA
    // Por ejemplo, simulamos respuesta:
    return "Hola, recibí tu mensaje: " + userMessage;
  };

  // Maneja el envío de mensaje
  const handleSendMessage = async () => {
    const userMessage = inputMessage.trim();
    if (!userMessage) return;

    // 1️⃣ Mostrar mensaje del usuario en el chat
    setMessages((prev) => [...prev, { sender: "user", text: userMessage }]);

    // 2️⃣ Guardar mensaje del usuario en DB
    await saveMessage("user", userMessage);

    // 3️⃣ Obtener respuesta del bot
    const botResponse = await getBotResponse(userMessage);

    // 4️⃣ Mostrar mensaje del bot
    setMessages((prev) => [...prev, { sender: "bot", text: botResponse }]);

    // 5️⃣ Guardar mensaje del bot en DB
    await saveMessage("bot", botResponse);

    // 6️⃣ Limpiar input
    setInputMessage("");
  };

  return (
    <div className="chatbot-container">
      <h2>Chatbot</h2>
      <div className="chat-window">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`message ${msg.sender === "bot" ? "bot" : "user"}`}
          >
            {msg.sender === "bot" && <img src="/avatar-bot.png" className="bot-avatar" alt="Bot" />}
            <span>{msg.text}</span>
          </div>
        ))}
      </div>
      <div className="input-container">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Escribe tu mensaje..."
        />
        <button onClick={handleSendMessage}>Enviar</button>
      </div>
    </div>
  );
}

export default Chatbot;*/
