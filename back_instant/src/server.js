import express from "express"
import { Message } from "./message.js";

const app = express();
const chat = []

app.use(express.json());

app.get("/", (req, res) => {
    res.json(
        {'status' : 'All clear'}
    )
})
app.post("/messages", (req, res) => {
    const {pseudo, message} = req.body;
    chat.push(new Message(pseudo, message))
    res.status(201).json (
        {'status' : 'Message envoyé'}
    )
})
app.get("/message", (req, res) => {
    
    res.json(
        {'status' : 'Message reçu'}
    )
})


app.listen(3000, () => {console.log("Serveur lancé");
})