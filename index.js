const inputEl = document.getElementById("input");
const infoTextEl = document.getElementById("info-text");
const meaningContainerEl = document.getElementById("meaning-container");
const titleEl = document.getElementById("title");
const meaningEl = document.getElementById("meaning");
const partEl = document.getElementById("part");
const searchBtn = document.getElementById("search-btn");
const copyBtn = document.getElementById("copy-btn");

async function fetchAPI(word) {
  if (!word.trim()) {
    infoTextEl.innerText = "Please enter a word!";
    return;
  }

  try {
    infoTextEl.style.display = "block";
    infoTextEl.innerText = `Searching for "${word}"...`;
    meaningContainerEl.style.display = "none";

    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
    const result = await fetch(url).then((res) => res.json());

    if (result.title) {
      infoTextEl.innerText = `No results found for "${word}"`;
    } else {
      infoTextEl.style.display = "none";
      meaningContainerEl.style.display = "block";

      const data = result[0];
      const meaning = data.meanings[0].definitions[0].definition;
      const partOfSpeech = data.meanings[0].partOfSpeech || "";

      titleEl.innerText = data.word;
      partEl.innerText = partOfSpeech;
      meaningEl.innerText = meaning;
    }
  } catch (error) {
    infoTextEl.innerText = "An error occurred. Please try again later.";
  }
}

// Search by Enter key
inputEl.addEventListener("keyup", (e) => {
  if (e.key === "Enter") fetchAPI(e.target.value);
});

// Search by button click
searchBtn.addEventListener("click", () => {
  fetchAPI(inputEl.value);
});

// Copy Meaning button
copyBtn.addEventListener("click", () => {
  const textToCopy = meaningEl.innerText;
  if (textToCopy && textToCopy !== "---") {
    navigator.clipboard.writeText(textToCopy);
    copyBtn.innerText = "✅ Copied!";
    setTimeout(() => {
      copyBtn.innerText = "📋 Copy Meaning";
    }, 1500);
  }
});
