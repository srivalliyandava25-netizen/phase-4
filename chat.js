 const icon = document.getElementById("icon");
const container = document.getElementById("container");
const closeBtn = document.getElementById("close-btn");

const input = document.getElementById("input");
const sendBtn = document.getElementById("send-btn");
const mesg = document.getElementById("mesg");


icon.onclick = () => {
  container.classList.remove("hidden");
};

closeBtn.onclick = () => {
  container.classList.add("hidden");
};

sendBtn.onclick = sendMessage;

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

async function sendMessage() {
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  addMessage("Typing...", "bot");

  const reply = await getAI(text);

  mesg.lastChild.remove();
  addMessage(reply, "bot");
}

function addMessage(text, type) {
  const div = document.createElement("div");
  div.className = type;
  div.innerText = text;
  mesg.appendChild(div);

  mesg.scrollTop = mesg.scrollHeight;
}

async function getAI(prompt) {
  try {
    const res = await fetch("http://localhost:5000/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
      });

    const data = await res.json();
    return data.result || "No response";

  } catch (err) {
    return "Error occurred!";
  }
}