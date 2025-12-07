const API_URL = "https://rickandmortyapi.com/api/character";
const charactersDiv = document.getElementById("characters");
const loadMoreBtn = document.getElementById("load-more");
const jsonOutput = document.getElementById("json-output");

let page = 1;

// Obtener personajes
async function fetchCharacters() {
  const res = await fetch(`${API_URL}?page=${page}`);
  const data = await res.json();

  data.results.forEach(character => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${character.image}" alt="${character.name}">
      <h3>${character.name}</h3>
      <p>${character.species}</p>
      <button>Ver JSON</button>
    `;

    // Botón para mostrar JSON en el panel
    card.querySelector("button").addEventListener("click", () => {
      jsonOutput.textContent = JSON.stringify(character, null, 2);
    });

    charactersDiv.appendChild(card);
  });

  page++;
}

// Evento botón "Cargar personajes limitado a 5 páginas"
loadMoreBtn.addEventListener("click", fetchCharacters);
loadMoreBtn.addEventListener("click", () => {
  if (page > 5) {
    loadMoreBtn.disabled = true;
    loadMoreBtn.textContent = "No hay más personajes para cargar";
  }
});

// Cargar inicial
fetchCharacters();