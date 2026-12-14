import { getAnimeList, PAGE_SIZE } from "./api.js";

const list = document.getElementById("list");
const statusEl = document.getElementById("status");
const heading = document.getElementById("heading");
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const pageInfo = document.getElementById("page-info");

const state = { query: "", page: 1 };

function esc(text) {
  const d = document.createElement("div");
  d.textContent = text ?? "";
  return d.innerHTML;
}

function card(a) {
  const meta = [a.type, a.year].filter(Boolean).join(", ");
  return `
    <a class="card" href="/detail.html?id=${a.id}">
      <img src="${a.image}" alt="Poster ${esc(a.title)}" loading="lazy" />
      <span class="score">${a.score ?? "-"}</span>
      <div class="card-body">
        <h2>${esc(a.title)}</h2>
        <p>${esc(meta) || "Info belum tersedia"}</p>
      </div>
    </a>`;
}

async function load() {
  statusEl.textContent = "Memuat...";
  list.innerHTML = "";
  heading.textContent = state.query ? `Hasil untuk "${state.query}"` : "Anime terpopuler";
  prevBtn.disabled = nextBtn.disabled = true;

  try {
    const { items, total } = await getAnimeList(state);
    if (!items.length) {
      statusEl.textContent = "Tidak ada anime yang cocok. Coba kata kunci lain.";
    } else {
      statusEl.textContent = "";
      list.innerHTML = items.map(card).join("");
    }
    const last = Math.max(1, Math.ceil(total / PAGE_SIZE));
    pageInfo.textContent = `Halaman ${state.page} dari ${last}`;
    prevBtn.disabled = state.page <= 1;
    nextBtn.disabled = state.page >= last;
  } catch (err) {
    statusEl.textContent = `${err.message}. Coba muat ulang halaman.`;
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  state.query = input.value;
  state.page = 1;
  load();
});

prevBtn.addEventListener("click", () => {
  state.page -= 1;
  load();
  window.scrollTo({ top: 0 });
});

nextBtn.addEventListener("click", () => {
  state.page += 1;
  load();
  window.scrollTo({ top: 0 });
});

load();
