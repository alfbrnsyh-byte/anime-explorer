import { getAnimeDetail } from "./api.js";

const statusEl = document.getElementById("status");
const detail = document.getElementById("detail");
const id = new URLSearchParams(location.search).get("id");

function esc(text) {
  const d = document.createElement("div");
  d.textContent = text ?? "";
  return d.innerHTML;
}

function render(a) {
  document.title = `${a.title} - Anime Explorer`;
  const genres = a.genres.map((g) => `<li>${esc(g)}</li>`).join("");
  const facts = [
    ["Skor", a.score ?? "-"],
    ["Peringkat", a.rank ? `#${a.rank}` : "-"],
    ["Tipe", a.type ?? "-"],
    ["Episode", a.episodes ?? "-"],
    ["Status", a.status ?? "-"],
    ["Tayang", a.aired || "-"],
    ["Rating usia", a.ageRating ?? "-"],
  ]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(String(v))}</dd></div>`)
    .join("");
  const trailer = a.youtubeId
    ? `<a class="btn" href="https://www.youtube.com/watch?v=${esc(a.youtubeId)}" target="_blank" rel="noopener">Tonton trailer</a>`
    : "";

  detail.innerHTML = `
    <div class="detail-wrap">
      <img class="poster" src="${a.image}" alt="Poster ${esc(a.title)}" />
      <div>
        <h1>${esc(a.title)}</h1>
        ${a.titleJp ? `<p class="jp">${esc(a.titleJp)}</p>` : ""}
        <ul class="genres">${genres}</ul>
        <h2>Sinopsis</h2>
        <p class="synopsis">${esc(a.synopsis) || "Sinopsis belum tersedia."}</p>
        <dl class="facts">${facts}</dl>
        ${trailer}
      </div>
    </div>`;
}

async function init() {
  if (!id) {
    statusEl.textContent = "ID anime tidak ditemukan. Kembali ke daftar dan pilih anime.";
    return;
  }
  try {
    const anime = await getAnimeDetail(id);
    statusEl.textContent = "";
    render(anime);
  } catch (err) {
    statusEl.textContent = `${err.message}. Coba muat ulang halaman.`;
  }
}

init();
