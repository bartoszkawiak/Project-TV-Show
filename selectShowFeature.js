import { makePageForEpisodes } from "./createFilmCard.js";
import { searchEpisode } from "./searchEpisodeFeature.js";
import { selectEpisode } from "./selectEpisodeFeature.js";
const episodeCache = new Map();

export function selectShow(showList) {
  const select = document.getElementById("show-selector");

  showList.forEach((show) => {
    const option = document.createElement("option");

    option.textContent = `${show.name}`;
    option.value = show.id;
    select.appendChild(option);
  });

  select.addEventListener("change", async () => {
    const selectedValue = select.value;
    const url = `https://api.tvmaze.com/shows/${selectedValue}/episodes`;

    let episodes;

    if (episodeCache.has(url)) {
      episodes = episodeCache.get(url);
    } else {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      episodes = await response.json();
      episodeCache.set(url, episodes);
    }

    makePageForEpisodes(episodes, episodes.length);
    searchEpisode(episodes);
    selectEpisode(episodes);
  });
}
