import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static("public"));

let chats = [];
let messages = [];

let chatId = 1;



// criar nova conversa
app.post("/newchat",(req,res)=>{

const id = chatId++;

chats.push({
id:id
});

res.json({id});

});



// listar conversas
app.get("/chats",(req,res)=>{

res.json(chats);

});



// carregar histórico
app.get("/messages/:id",(req,res)=>{

const id = parseInt(req.params.id);

const chatMessages = messages.filter(m => m.chat_id === id);

res.json(chatMessages);

});



// enviar mensagem para IA
app.post("/chat", async (req,res)=>{

let {message, chat_id} = req.body;

chat_id = parseInt(chat_id);

try{

const response = await axios.post(
"https://openrouter.ai/api/v1/chat/completions",
{
model:"openai/gpt-oss-120b:free",

messages:[
{
role:"user",
content:message
}
]

},
{
headers:{
"Authorization":`Bearer ${process.env.OPENROUTER_API_KEY}`,
"Content-Type":"application/json",

// headers recomendados pelo OpenRouter
"HTTP-Referer":"http://localhost:3000",
"X-Title":"Local Chatbot"
}
}
);

// resposta da IA
const reply = response.data.choices?.[0]?.message?.content || "Sem resposta da IA";



// salvar histórico
messages.push({
chat_id:chat_id,
role:"user",
content:message
});

messages.push({
chat_id:chat_id,
role:"bot",
content:reply
});



res.json({
reply:reply
});

}catch(err){

console.error("ERRO DA API:");
console.error(err.response?.data || err.message);

res.json({
reply:"Erro ao falar com a IA"
});

}

});



app.listen(3000,()=>{

console.log("Servidor rodando em http://localhost:3000");

});