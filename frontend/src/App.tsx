import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [message, setMessages] = useState(["hi there", "hello"])
  const wsRef = useRef<WebSocket | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);


  useEffect(() => {
  const ws = new WebSocket("ws://localhost:8080");

  ws.onmessage = (event) => {
    setMessages(prev => [...prev, event.data]);
  };
  
  wsRef.current = ws;

  ws.onopen = () => {
    ws.send(JSON.stringify({
      type: "join",
      payload: {
        roomId: "red"
      }
    }));
  };

  return () => {
    ws.close();
  };
}, []);

  return (
    <div className='h-screen bg-black'>
      <br/><br/><br/>
      <div className='h-[80vh]'>
        {message.map((message, index) => (
          <div key={index} className='m-8'>
            <span className='bg-white text-black rounded p-4'>{message}</span>
          </div>
        ))}
      </div>
      <div className='w-full bg-white flex'>
        <input ref={inputRef} className='flex-1 p-4'></input>
        <button onClick={() => {
        const ws = wsRef.current;
        const input = inputRef.current;

        if (!ws || !input) return; // prevent errors if either is null

        const message = input.value.trim();
        if (!message) return; // avoid sending empty messages

        ws.send(JSON.stringify({
          type: "chat",
          payload: {
            message: message
          }
        }));

        input.value = ""; // clear input
      }} className='bg-purple-600 text-white'>Send message</button>
      </div>
    </div>
  )
}

export default App
