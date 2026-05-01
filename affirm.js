const btn = document.getElementById("btn");

btn.addEventListener("click", generator);

async function generator() {
    const result = document.getElementById("result");

    if (!result) {
        console.error("Element not found");
        return;
    }

    result.innerText = "Loading...";

    try {
        const res = await fetch("http://localhost:5000/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                prompt: "Give me a one-line positive affirmation."
            })
        });

        const data = await res.json();

        result.innerText = data.result || "No response";

    } catch (error) {
        result.innerText = "Something went wrong...";
        console.error(error);
    }
}