let currentChat = [];
let editingMessageId = null;

function getChatKey(){
    const userEmail =
    localStorage.getItem("userEmail") || "guest";

    return `smartAI_chats_${userEmail}`;
}

function saveCurrentChat(){
    if(currentChat.length === 0) return;

    const chatKey = getChatKey();

    let allChats =
    JSON.parse(localStorage.getItem(chatKey)) || [];

    allChats.push({
        title: currentChat[0].message.slice(0, 30),
        messages: currentChat,
        date: new Date().toLocaleString()
    });

    localStorage.setItem(
        chatKey,
        JSON.stringify(allChats)
    );
}

function newChat(){
    saveCurrentChat();

    currentChat = [];

    currentChat = [];
    uploadedPDFText = "";
    uploadedImageText = "";
    pdfText = "";
    selectedFile = null;

    document.getElementById("chatMessages").innerHTML = "";

    document.querySelector(".welcome-box").style.display = "block";

    showSmartToast("New chat started successfully");
}

function showChatHistory(){
    const historyList = document.getElementById("historyList");
    const chatKey = getChatKey();

    let allChats = JSON.parse(localStorage.getItem(chatKey)) || [];

    historyList.innerHTML = "";

    if(allChats.length === 0){
        historyList.innerHTML = `<p class="history-empty">No chat history yet</p>`;
        return;
    }

    allChats.forEach((chat, index) => {
        historyList.innerHTML += `
            <div class="history-chat-row">
                <button class="history-item" onclick="loadChat(${index})">
                    ${chat.title}
                    <small>${chat.date}</small>
                </button>

                <button class="chat-delete-btn" onclick="deleteChat(${index})">
                    ×
                </button>
            </div>
        `;
    });
}

function deleteChat(index){
    const chatKey = getChatKey();

    let allChats = JSON.parse(localStorage.getItem(chatKey)) || [];

    allChats.splice(index, 1);

    localStorage.setItem(chatKey, JSON.stringify(allChats));

    showChatHistory();
}

function loadChat(index){
    const chatKey = getChatKey();

    let allChats =
    JSON.parse(localStorage.getItem(chatKey)) || [];

    const selectedChat =
    allChats[index];

    if(!selectedChat) return;

    currentChat = selectedChat.messages;

    const chatMessages =
    document.getElementById("chatMessages");

    chatMessages.innerHTML = "";

    document.querySelector(".welcome-box").style.display = "none";

    currentChat.forEach(msg => {
        chatMessages.innerHTML += `
            <div class="${msg.sender === 'user' ? 'user-message' : 'bot-message'}">
                <pre>${msg.message}</pre>
            </div>
        `;
    });

    scrollChatToBottom();
}

function shouldUsePDF(message){
    const text = message.toLowerCase();

    return (
        text.includes("explain this") ||
        text.includes("explain pdf") ||
        text.includes("summarize pdf") ||
        text.includes("uploaded pdf") ||
        text.includes("this document") ||
        text.includes("from pdf")
    );
}

function scrollChatToBottom(){
    const chatMessages =
    document.getElementById("chatMessages");

    if(chatMessages){
        chatMessages.scrollTo({
            top: chatMessages.scrollHeight,
            behavior: "smooth"
        });
    }
}

async function sendMessage() {

    const input = document.getElementById("userInput");
    const message = input.value.trim();

    if (!message) return;

    const chatMessages =
    document.getElementById("chatMessages");

    const welcomeBox =
    document.querySelector(".welcome-box");

    if(welcomeBox){
        welcomeBox.style.display = "none";
    }

    let messageId;

    if(editingMessageId){

        messageId = editingMessageId;

        document.getElementById(
            `userMsg-${messageId}`
        ).innerText = message;

        editingMessageId = null;

    }else{

        messageId = Date.now();

        chatMessages.innerHTML += `
            <div class="user-message-box">

                <div class="user-message" id="userMsg-${messageId}">
                    ${message}
                </div>

                <div class="message-actions">
                    <button onclick="copyUserMessage('${messageId}')" title="Copy">
                        ⧉
                    </button>

                    <button onclick="editUserMessage('${messageId}')" title="Edit">
                        ✎
                    </button>
                </div>

            </div>
        `;
    }

    currentChat.push({
        sender: "user",
        message: message
    });

    input.value = "";

    scrollChatToBottom();

    chatMessages.innerHTML += `
        <div class="bot-message" id="typing">
            Thinking...
        </div>
    `;

    try {

        const response = await fetch(
            "http://127.0.0.1:5000/chat",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: message,
                    usePDF: shouldUsePDF(message),
                    userEmail: localStorage.getItem("userEmail") || "guest"
                })
            }
        );

        const data =
        await response.json();

        const typing =
        document.getElementById("typing");

        if(typing){
            typing.remove();
        }

        chatMessages.innerHTML += `
            <div class="bot-message">
                <pre>${data.reply}</pre>
            </div>
        `;

        currentChat.push({
            sender: "bot",
            message: data.reply
        });

        setTimeout(scrollChatToBottom, 100);

    } catch(error){

        const typing =
        document.getElementById("typing");

        if(typing){
            typing.remove();
        }

        chatMessages.innerHTML += `
            <div class="bot-message">
                Error connecting to server.
            </div>
        `;
    }

    scrollChatToBottom();
}

function copyUserMessage(messageId){

    const text =
    document.getElementById(
        `userMsg-${messageId}`
    ).innerText;

    navigator.clipboard.writeText(text);
}

function editUserMessage(messageId){

    const msg =
    document.getElementById(
        `userMsg-${messageId}`
    );

    const input =
    document.getElementById("userInput");

    input.value = msg.innerText;
    input.focus();

    editingMessageId = messageId;
}

async function uploadChatImage(event){

    const file = event.target.files[0];
    if(!file) return;

    const chatMessages =
    document.getElementById("chatMessages");

    document.querySelector(".welcome-box").style.display = "none";

    chatMessages.innerHTML += `
        <div class="user-message">
            🖼️ Uploaded Image: ${file.name}
        </div>
    `;

    const formData = new FormData();

    formData.append("image", file);

    formData.append(
        "userEmail",
        localStorage.getItem("userEmail") || "guest"
    );

    try{

        const response = await fetch(
            "http://127.0.0.1:5000/chat-upload-image",
            {
                method: "POST",
                body: formData
            }
        );

        const data = await response.json();

        chatMessages.innerHTML += `
            <div class="bot-message">
                ${data.message}. Now ask me anything about this image.
            </div>
        `;

    }catch(error){

        chatMessages.innerHTML += `
            <div class="bot-message">
                Image upload failed. Please check backend.
            </div>
        `;
    }

    scrollChatToBottom();
}

async function uploadChatPDF(event){

    const file = event.target.files[0];

    if(!file){
        alert("No PDF selected");
        return;
    }

    const chatMessages =
    document.getElementById("chatMessages");

    document.querySelector(".welcome-box").style.display = "none";

    chatMessages.innerHTML += `
        <div class="user-message">
            📄 Uploaded PDF: ${file.name}
        </div>
    `;

    const formData = new FormData();
    formData.append("pdf", file);
    formData.append(
        "userEmail",
        localStorage.getItem("userEmail") || "guest"
    );

    try{

        const response = await fetch(
            "http://127.0.0.1:5000/chat-upload-pdf",
            {
                method: "POST",
                body: formData
            }
        );

        const data = await response.json();

        chatMessages.innerHTML += `
            <div class="bot-message">
                ${data.message}. Now ask me anything about this PDF.
            </div>
        `;

    }catch(error){

        chatMessages.innerHTML += `
            <div class="bot-message">
                PDF upload failed: ${error.message}
            </div>
        `;
    }

    event.target.value = "";

    scrollChatToBottom();
}

function showSmartToast(message){
    const toast = document.getElementById("smartToast");

    toast.innerText = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function copyUserMessage(messageId){

    const text =
    document.getElementById(
        `userMsg-${messageId}`
    ).innerText;

    navigator.clipboard.writeText(text);
}

function editUserMessage(messageId){

    const msg =
    document.getElementById(
        `userMsg-${messageId}`
    );

    const input =
    document.getElementById("userInput");

    input.value = msg.innerText;
    input.focus();

    editingMessageId = messageId;
}

document.addEventListener("DOMContentLoaded", () => {

    const input =
    document.getElementById("userInput");

    const sendBtn =
    document.getElementById("sendBtn");

    if(input){
        input.addEventListener("keydown", function(event){

            if(event.key === "Enter"){
                event.preventDefault();
                sendMessage();
            }

        });
    }

    if(sendBtn){
        sendBtn.addEventListener("click", function(){
            sendMessage();
        });
    }

});