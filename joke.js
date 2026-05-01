 const joke = document.getElementById("joke");
const btn = document.getElementById("btn");

const url = "https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,explicit";

function generateJoke() {
  fetch(url)
    .then((data) => data.json())
    .then((item) => {
      if (item.type === "single") {
        joke.innerText = item.joke;
      } else {
        joke.innerText = item.setup + " - " + item.delivery;
      }
    })
    .catch(() => {
      joke.innerText = "Failed to load joke";
    });
}

generateJoke();

btn.addEventListener("click", generateJoke);
