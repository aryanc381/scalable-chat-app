'use client'

import { useState } from "react"
import { useSocket } from "../context/SocketProvider";

export default function Page() {
  const [message, setMessage] = useState('');
  const { sendMessage, messages } = useSocket();
  return(
    <div>
      <h1>All Messages will appear here</h1>
      <div className="">
        <input type="text" onChange={(e) => {setMessage(e.target.value)}} />
        <button onClick={(e) => {sendMessage(message)}}>Send</button>
      </div>
      <div className="">
        {messages.map((e) => <li>{e}</li>)}
      </div>
    </div>
  )
}