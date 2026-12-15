import "./style.css";

const apiKey = import.meta.env.VITE_API_KEY;
const list = document.querySelector("#breeds");
const status = document.querySelector("#status");
const pageText = document.querySelector("#page");
const previousBtn = document.querySelector("#previous");
const nextBtn = document.querySelector("#next");
const searchInput = document.querySelector("#search");
const limitSelect = document.querySelector("#limit");
const orderSelect = document.querySelector("#order");

const urlParams = new URLSearchParams(window.location.search);
let page = Number(urlParams.get("page") || 1) - 1;
if (page < 0) page = 0;

let limit = Number(limitSelect.value);
let order = orderSelect.value;
let totalPages = 1;
let search = "";
let searchTimer = null;

function getBreedImage(breed) {
  if (breed.image && breed.image.url) {
    return breed.image.url;
  }
  if (breed.reference_image_id) {
    return `https://cdn2.thedogapi.com/images/${breed.reference_image_id}.jpg`;
  }
  return "";
}

function showBreeds(breeds) {
  let html = "";

  for (const breed of breeds) {
    const imageUrl = getBreedImage(breed);

    html += `
      <article class="card">
        ${imageUrl ? `<img src="${imageUrl}" alt="${breed.name}" loading="lazy">` : ""}
        <h2>${breed.name}</h2>
      </article>
    `;
  }

  list.innerHTML = html;
}

function updatePagination(totalItems) {
  totalPages = Math.ceil(totalItems / limit);
  if (totalPages === 0) {
    totalPages = 1;
  }

  if (totalItems === 0) {
    status.textContent = "No s'han trobat races.";
  } else {
    status.textContent = "";
  }

  pageText.textContent = `Pàgina ${page + 1} de ${totalPages}`;
  previousBtn.disabled = page === 0;
  nextBtn.disabled = page + 1 >= totalPages;
}

async function fetchNormalBreeds() {
  const url = `https://api.thedogapi.com/v1/breeds?limit=${limit}&page=${page}&order=${order}`;
  const response = await fetch(url, {
    headers: { "x-api-key": apiKey }
  });

  const breeds = await response.json();
  const total = Number(response.headers.get("pagination-count"));

  return { breeds, total };
}

async function fetchSearchedBreeds() {
  const url = `https://api.thedogapi.com/v1/breeds/search?q=${search}`;
  const response = await fetch(url, {
    headers: { "x-api-key": apiKey }
  });
  const breeds = await response.json();

  breeds.sort((a, b) => a.name.localeCompare(b.name));
  if (order === "DESC") {
    breeds.reverse();
  }

  const start = page * limit;
  const paginatedBreeds = breeds.slice(start, start + limit);

  return {
    breeds: paginatedBreeds,
    total: breeds.length
  };
}

function savePageToURL() {
  window.history.replaceState({}, "", `?page=${page + 1}`);
}

async function loadBreeds() {
  savePageToURL();
  
  status.textContent = "Carregant races...";
  list.innerHTML = "";

  let result;
  if (search !== "") {
    result = await fetchSearchedBreeds();
  } else {
    result = await fetchNormalBreeds();
  }

  updatePagination(result.total);
  showBreeds(result.breeds);
}

searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    search = searchInput.value.trim();
    page = 0;
    loadBreeds();
  }, 300);
});

limitSelect.addEventListener("change", () => {
  limit = Number(limitSelect.value);
  page = 0;
  loadBreeds();
});

orderSelect.addEventListener("change", () => {
  order = orderSelect.value;
  page = 0;
  loadBreeds();
});

previousBtn.addEventListener("click", () => {
  if (page > 0) {
    page--;
    loadBreeds();
  }
});

nextBtn.addEventListener("click", () => {
  if (page + 1 < totalPages) {
    page++;
    loadBreeds();
  }
});

loadBreeds();