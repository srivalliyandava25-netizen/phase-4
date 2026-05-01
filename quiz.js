const btn = document.getElementById("btn");
const input = document.getElementById("userInput");
const result = document.getElementById("result");


btn.addEventListener("click", generateQuiz);

async function generateQuiz() {
  const topic = input.value.trim();

  if (!topic) {
    result.innerText = "Please enter a topic";
    return;
  }

  result.innerText = "Generating quiz...";

  const prompt = `
Create a short quiz on "${topic}".
- 3 multiple choice questions
- Each question with 4 options
- Provide correct answers at the end
- Keep it simple
`;

  try {
    const res = await fetch("http://localhost:5000/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();

    const output =
      data?.result || "No quiz generated";

    result.innerText = output;

  } catch (error) {
    result.innerText = "Something went wrong!";
  }
}

