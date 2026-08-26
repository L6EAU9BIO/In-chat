import { useState } from 'react'
import './App.css'

function App() {

  const [pseudo, setPseudo] = useState("")
  const [message, setMessage] = useState("")

  async  function send_message()  {
      await fetch("http://localhost:3000/messages", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify({ pseudo, message }),
  });
  }

  async function receive_message() {
    await fetch("http://localhost:3000/messages", {
    method: "GET", 
    headers: {
        "Content-Type": "application/json",
    }
    });  
  }
 
  return (
    <>
      <header>
        <h1>☞ In-Chat</h1> 
            <h2>★ Messagerie instantanée locale ★</h2>
      </header>
    
      <p className="message_acceuil">
        Notre messagerie est encore en état de test
        
      </p>
    
    <section className="zone_chat">
      
      <label htmlFor="" className="user" >Pseudo</label>
        <input onChange={e => setPseudo(e.target.value)} type="text" className="user"></input>


      <label  htmlFor="" className="message" >Message</label>  
        <input onChange={e => setMessage(e.target.value)} type="text" className="message"></input>
      
      <button onClick={send_message}>ENVOYER</button>
      
      <section className="affichage_chat">
      
        <h2 className="star">★★★★★★★★★★★★★★★★★★★★★★★</h2>
        <input type="text" className="chat" />
        <h2 className="star">★★★★★★★★★★★★★★★★★★★★★★★</h2>
      
      </section>

    </section>


    </>
  )
}

export default App
