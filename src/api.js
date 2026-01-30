const BASE_URL = "https://api.jikan.moe/v4/anime";

export const searchAnime = async (keyword) => {
  const url = `${BASE_URL}?q=${keyword}&limit=9`;
  const response = await fetch(url);
  const result = await response.json();

  return result.data;
};
