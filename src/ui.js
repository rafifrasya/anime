const animeListContainer = document.getElementById("animeList");

export const renderAnimeList = (dataAnime) => {
  animeListContainer.innerHTML = "";

  if (dataAnime.length === 0) {
    animeListContainer.innerHTML =
      "<p class='empty'>Maaf, Anime tidak ditemukan 😢</p>";
    return;
  }

  dataAnime.forEach((anime, index) => {
    const sinopsisPendek = anime.synopsis
      ? anime.synopsis.substring(0, 100) + "..."
      : "Tidak ada sinopsis.";

    const card = document.createElement("div");
    card.className = "card fade-in";
    card.style.animationDelay = `${index * 0.08}s`;

    const scoreClass =
      anime.score >= 8 ? "score-high" :
      anime.score >= 7 ? "score-mid" :
      "score-low";

    card.innerHTML = `
      <div class="img-wrapper">
        <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
        <span class="score ${scoreClass}">⭐ ${anime.score ?? "N/A"}</span>
      </div>
      <div class="card-content">
        <h3>${anime.title}</h3>
        <p>${sinopsisPendek}</p>
      </div>
    `;

    card.addEventListener("click", () => {
      window.open(anime.url, "_blank");
    });

    animeListContainer.appendChild(card);
  });
};
