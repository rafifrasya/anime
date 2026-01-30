import { searchAnime } from './api.js';
import { renderAnimeList } from './ui.js';

const form = document.getElementById('searchForm');
const input = document.getElementById('keyword');
const loadingText = document.getElementById('loading');

form.addEventListener('submit', async (event) => {
  event.preventDefault(); // WAJIB

  const keyword = input.value.trim();
  if (!keyword) return;

  loadingText.textContent = 'Sedang mencari... 🔍';

  try {
    const animeData = await searchAnime(keyword);
    renderAnimeList(animeData);
  } catch (error) {
    console.error(error);
    loadingText.textContent = 'Terjadi kesalahan 😵';
  } finally {
    loadingText.textContent = '';
  }
}
);
