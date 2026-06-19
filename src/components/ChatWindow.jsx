import Msg from "./Msg"
import './ChatWindow.css'
import { useState } from "react"
function ChatWindow () {
    const [message,setMessage]=useState([{text:"How can i help you with",sender:"bot"}])
    const [input,setInput]=useState("")

    const sendMessage=()=>{
        if(input.trim()==="")
    return;
setMessage([...message, {text:input,sender:"user"}])
setInput("")
    };
  return (
    <div className="chat-window">
        <div className="messages">
            {
                message.map((msg,index)=>(
                    <Msg
                     key= {index}
                    text={msg.text}
                    sender={msg.sender}
                 />

                ))
            }
        </div>
      <div className="button-input">
        <input type="text" placeholder="enter here"  value={input} onChange={(e)=>setInput(e.target.value)} />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  )
}

export default ChatWindow
