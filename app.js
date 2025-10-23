// ==== Put your key here ====
const UNSPLASH_ACCESS_KEY = "GWRNflnqzT4T7eobOk3B50ko75pX66u4mhwi0Rw5PMU"; 

const qInput = document.getElementById("query");
const gallery = document.getElementById("gallery");
const btnXHR   = document.getElementById("btn-xhr");
const btnFetch = document.getElementById("btn-fetch");
const btnAsync = document.getElementById("btn-async");

const base = "https://api.unsplash.com/search/photos";

function buildUrl(query) {
  const params = new URLSearchParams({
    query,
    per_page: 9
  });
  return `${base}?${params.toString()}`;
}

function renderPhotos(results) {
  gallery.innerHTML = "";
  if (!results || results.length === 0) {
    gallery.innerHTML = "<p>No results.</p>";
    return;
  }
  for (const photo of results) {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <img src="${photo.urls.regular}" alt="${photo.alt_description || "photo"}" loading="lazy">
      <div class="meta">
        <span>by <a href="${photo.user.links.html}" target="_blank" rel="noopener">${photo.user.username}</a></span>
        <a href="${photo.links.html}" target="_blank" rel="noopener">View</a>
      </div>`;
    gallery.appendChild(el);
  }
}

// ---- Option 1: XHR ----
function searchWithXHR() {
  const url = buildUrl(qInput.value.trim() || "Makkah");
  const xhr = new XMLHttpRequest();
  xhr.open("GET", url);
  xhr.setRequestHeader("Authorization", `Client-ID ${UNSPLASH_ACCESS_KEY}`);
  xhr.onload = () => {
    const data = JSON.parse(xhr.responseText);
    renderPhotos(data.results);
  };
  xhr.onerror = () => { gallery.innerHTML = "<p>Network error.</p>"; };
  xhr.send();
}

// ---- Option 2: fetch + promises ----
function searchWithFetchPromises() {
  const url = buildUrl(qInput.value.trim() || "Makkah");
  fetch(url, {
    headers: { Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}` }
  })
  .then(res => res.json())
  .then(data => renderPhotos(data.results))
  .catch(() => gallery.innerHTML = "<p>Network error.</p>");
}

// ---- Option 3: fetch + async/await ----
async function searchWithAsync() {
  try {
    const url = buildUrl(qInput.value.trim() || "Makkah");
    const res = await fetch(url, {
      headers: { Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}` }
    });
    const data = await res.json();
    renderPhotos(data.results);
  } catch (e) {
    gallery.innerHTML = "<p>Network error.</p>";
  }
}

btnXHR.addEventListener("click", searchWithXHR);
btnFetch.addEventListener("click", searchWithFetchPromises);
btnAsync.addEventListener("click", searchWithAsync);

// initial load
searchWithAsync();
