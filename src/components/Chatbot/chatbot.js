import "./chatbot.css";
import { createTypingDots } from "./typingDots.js";

export function initChatbot(containerId) {
  const container = document.getElementById(containerId);

  container.innerHTML = `
    <div id="chatbot-window" class="fixed bottom-20 right-4 w-96 h-[500px] hidden flex flex-col">
        <div class="chat-header">
            <h2>IR Niyantrac Bot</h2>
            <button id="chatbot-close">✖</button>
        </div>
        <div id="chat-messages" class="flex-1 p-3 overflow-y-auto flex flex-col space-y-2"></div>
        <div class="chat-input-bar">
            <input id="chat-input" type="text" placeholder="Ask me anything..." />
            <button id="chat-send">➤</button>
        </div>
    </div>
  `;

  const chatbotWindow = document.getElementById("chatbot-window");
  const chatbotToggle = document.getElementById("chatbot-toggle");
  const chatbotClose = document.getElementById("chatbot-close");
  const chatMessages = document.getElementById("chat-messages");
  const chatInput = document.getElementById("chat-input");
  const chatSend = document.getElementById("chat-send");

  chatbotToggle.addEventListener("click", () => {
    chatbotWindow.classList.toggle("hidden");
  });

  chatbotClose.addEventListener("click", () => {
    chatbotWindow.classList.add("hidden");
  });

  function addMessage(sender, text) {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${sender}`;
    bubble.textContent = text;
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  async function handleSend() {
    const userMsg = chatInput.value.trim();
    if (!userMsg) return;

    addMessage("user", userMsg);
    chatInput.value = "";

    //show typing dots
    const typing = createTypingDots();
    chatMessages.appendChild(typing);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await res.json();

      typing.remove(); //remove dots
      addMessage("bot", data.reply || "Sorry, I didn’t get that.");
    } catch (err) {
      typing.remove();
      addMessage("bot", "⚠️ Error connecting to server");
    }
  }

  chatSend.addEventListener("click", handleSend);
  chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleSend();
  });
}
