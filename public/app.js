import { GoogleGenerativeAI } from "https://esm.run/@google/generative-ai";

const API_KEY = 'AIzaSyCPTQ6REkMlSdcAwJLNnLbMJg_TbJEbmuc';

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const input = document.getElementById("input-text");
const button = document.getElementById("btn");
const chats = document.querySelector(".chats");

function addMessage(sender, message, typing = false) {

    const placeholder = chats.querySelector("h2");
    if (placeholder) {
        placeholder.remove();
    }

    chats.style.flex = '1';
    chats.style.paddingInline = '20%';
    chats.style.overflowY = 'auto';

    const div = document.createElement("div");
    div.classList.add("message", sender);
    
    if (typing) {
        div.classList.add("typing");
        div.innerHTML = `<span></span><span></span><span></span>`; 
    } else {
        div.innerText = message;
    }

    chats.appendChild(div);
    chats.scrollTop = chats.scrollHeight;
    return div; 
}

let history = [];

button.addEventListener("click", async () => {
    const prompt = input.value.trim();
    if (!prompt) return;
    
    history.push({ role: "user", parts: [{ text: prompt + " (Answer in 2-3 short sentences only)" }] });

    addMessage("user", prompt);
    input.value = "";
    
    const typingDiv = addMessage("bot", "", true);

    try{
        const result = await model.generateContent({ contents: history });
        const reply = result.response.text();

        history.push({ role: "model", parts: [{ text: reply }] });
        typingDiv.remove();
        addMessage("bot", reply)
    } 
    catch (err) {
        typingDiv.remove();
        addMessage("bot", "⚠️ Server is busy right now. Please try again in a bit.");
    }
});

let text = document.querySelector('.text')
let clear = document.querySelector('.clear')

clear.addEventListener('mouseover', () => {
    text.style.display = "inline"
})

clear.addEventListener('mouseout', () => {
    text.style.display = "none"
})

const clearBtn = document.querySelector(".clear");

clearBtn.addEventListener("click", () => {
    chats.innerHTML = "<h2>How can i help you?</h2>"; 
    chats.style.flex = '0.5';
});
