let conversationId = null;



async function newChat(){

const res = await fetch("/newchat",{method:"POST"});
const data = await res.json();

conversationId = data.id;

document.getElementById("messages").innerHTML="";

loadConversations();

}



async function send(){

const input = document.getElementById("input");
const messages = document.getElementById("messages");

const text = input.value;

if(!text || !conversationId) return;

messages.innerHTML += `
<div class="message user">
${text}
</div>
`;

input.value="";

messages.scrollTop = messages.scrollHeight;

const res = await fetch("/chat",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
message:text,
chat_id:conversationId
})
});

const data = await res.json();

messages.innerHTML += `
<div class="message bot">
${data.reply}
</div>
`;

messages.scrollTop = messages.scrollHeight;

}



async function loadConversations(){

const res = await fetch("/chats");
const data = await res.json();

const list = document.getElementById("conversations");

list.innerHTML="";

data.forEach(c=>{

list.innerHTML += `
<div class="chat-item" onclick="openChat(${c.id})">
Conversa ${c.id}
</div>
`;

});

}



async function openChat(id){

conversationId = id;

const res = await fetch("/messages/"+id);
const data = await res.json();

const messages = document.getElementById("messages");

messages.innerHTML="";

data.forEach(m=>{

messages.innerHTML += `
<div class="message ${m.role}">
${m.content}
</div>
`;

});

messages.scrollTop = messages.scrollHeight;

}



loadConversations();



document.getElementById("input").addEventListener("keypress", function(e){

if(e.key === "Enter"){

e.preventDefault();
send();

}

});