
const askme = document.getElementById("askme");
const askmebtn = document.getElementById("askmebtn");
const askmeresult = document.getElementById("askmeresult");

askmebtn.addEventListener("click", async () => {
  const question = askme.value.trim();

  if (!question) {
    askmeresult.innerText = "Please enter a question";
    return;
  }

  askmeresult.innerText = "Generating...";
  const result = await getAIResponse(question);
  askmeresult.innerText = result;
});


const quick = document.getElementById("quicktext");
const quickbtn = document.getElementById("quickbtn");
const quickresult = document.getElementById("quickresult");

quickbtn.addEventListener("click", async () => {
  const text = quick.value.trim();

  if (!text) {
    quickresult.innerText = "Enter text to summarize";
    return;
  }

  quickresult.innerText = "Generating...";
  const prompt = `Summarize this in short:\n${text}`;
  const result = await getAIResponse(prompt);
  quickresult.innerText = result;
});


const ideaspark = document.getElementById("ideaspark");
const ideasparkbtn = document.getElementById("ideasparkbtn");
const ideasparkresult = document.getElementById("ideasparkresult");

ideasparkbtn.addEventListener("click", async () => {
  const topic = ideaspark.value.trim();

  if (!topic) {
    ideasparkresult.innerText = "Enter a subject";
    return;
  }

  ideasparkresult.innerText = "Generating...";
  const prompt = `Give creative ideas about: ${topic}`;
  const result = await getAIResponse(prompt);
  ideasparkresult.innerText = result;
});


const definition = document.getElementById("definition");
const defbtn = document.getElementById("defbtn");
const defresult = document.getElementById("defresult");

defbtn.addEventListener("click", async () => {
  const word = definition.value.trim();

  if (!word) {
    defresult.innerText = "Enter a word";
    return;
  }

  defresult.innerText = "Generating...";
  const prompt = `Define this clearly: ${word}`;
  const result = await getAIResponse(prompt);
  defresult.innerText = result;
});


async function getAIResponse(prompt) {
  try {
    const res = await fetch("http://localhost:5000/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ prompt })
    });

    const data = await res.json();
    return data.result;

  } catch (error) {
    return "Server not responding";
  }
}