import { useState, useEffect } from 'react';
import io from 'socket.io-client';

// Conectamos con nuestro servidor Node.js
const socket = io.connect("http://localhost:3001");

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  useEffect(() => {
    // 1. Definimos qué hacer al recibir un mensaje
    const handleMessage = (msg) => {
      setChat((prev) => [...prev, msg]);
    };

    // 2. Escuchamos el evento
    socket.on("receive-message", handleMessage);

    // 3. ESTA ES LA CLAVE: Eliminamos el listener cuando el componente se desmonta
    return () => {
      socket.off("receive-message", handleMessage);
    };
  }, []); // El array vacío asegura que solo se registre una vez

  const sendMessage = () => {
    socket.emit("send-message", message);
    setMessage("");
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Chat en Tiempo Real 💬</h1>
      <div style={{ height: '300px', border: '1px solid #ccc', overflowY: 'scroll', marginBottom: '10px' }}>
        {chat.map((m, index) => <p key={index}>{m}</p>)}
      </div>
      <input 
        value={message} 
        onChange={(e) => setMessage(e.target.value)} 
        placeholder="Escribe un mensaje..."
      />
      <button onClick={sendMessage}>Enviar</button>
    </div>
  );
}

export default App;