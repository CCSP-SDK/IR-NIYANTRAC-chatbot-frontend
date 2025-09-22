export function createTypingDots() {
  const dots = document.createElement("div");
  dots.className = "chat-bubble bot flex space-x-1";
  dots.innerHTML = `
    <span class="dot w-2 h-2 bg-gray-600 rounded-full animate-bounce"></span>
    <span class="dot w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-150"></span>
    <span class="dot w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-300"></span>
  `;
  return dots;
}
