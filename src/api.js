const BASE = "https://kitsu.io/api/edge";
export const PAGE_SIZE = 20;

async function request(path) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { Accept: "application/vnd.api+json" },
  });
  if (!res.ok) throw new Error(`Gagal memuat data (kode ${res.status})`);
  return res.json();
}

// Ubah format Kitsu menjadi bentuk sederhana yang dipakai tampilan.
function normalize(item, included = []) {
  const a = item.attributes;
  const names = included
    .filter((i) => i.type === "genres" || i.type === "categories")
    .map((i) => i.attributes.name || i.attributes.title)
    .filter(Boolean);
  return {
    id: item.id,
    title: a.canonicalTitle || a.titles?.en || a.titles?.en_jp || "Tanpa judul",
    titleJp: a.titles?.ja_jp || "",
    image: a.posterImage?.large || a.posterImage?.medium || a.posterImage?.original || "",
    score: a.averageRating ? (Number(a.averageRating) / 10).toFixed(1) : null,
    rank: a.ratingRank,
    type: a.subtype,
    year: a.startDate ? a.startDate.slice(0, 4) : null,
    episodes: a.episodeCount,
    status: a.status,
    aired: [a.startDate, a.endDate].filter(Boolean).join(" s/d "),
    ageRating: a.ageRatingGuide || a.ageRating,
    synopsis: a.synopsis,
    genres: [...new Set(names)].slice(0, 8),
    youtubeId: a.youtubeVideoId,
  };
}

// Tanpa kata kunci: anime terpopuler. Dengan kata kunci: pencarian judul.
export async function getAnimeList({ query = "", page = 1 } = {}) {
  const q = query.trim();
  const offset = (page - 1) * PAGE_SIZE;
  const filter = q ? `&filter[text]=${encodeURIComponent(q)}` : "&sort=popularityRank";
  const json = await request(`/anime?page[limit]=${PAGE_SIZE}&page[offset]=${offset}${filter}`);
  return {
    items: json.data.map((d) => normalize(d)),
    total: json.meta?.count ?? json.data.length,
  };
}

export async function getAnimeDetail(id) {
  const json = await request(`/anime/${encodeURIComponent(id)}?include=genres,categories`);
  return normalize(json.data, json.included);
}
