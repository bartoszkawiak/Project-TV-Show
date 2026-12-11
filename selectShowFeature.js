import { makePageForEpisodes } from "./createFilmCard.js";
import { searchEpisode } from "./searchEpisodeFeature.js";
import { selectEpisode } from "./selectEpisodeFeature.js";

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
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const episodes = await response.json();
    makePageForEpisodes(episodes, episodes.length);
    searchEpisode(episodes);
    selectEpisode(episodes);
  });
}
