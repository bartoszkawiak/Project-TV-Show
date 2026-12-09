import { makePageForEpisodes } from "./createFilmCard.js";
import { searchEpisode } from "./searchEpisodeFeature.js";
import { selectEpisode } from "./selectEpisodeFeature.js";

const episodeCache = {};

export async function loadEpisodes(showId) {
  const rootElem = document.getElementById("root");

  rootElem.textContent = "Loading episodes...";

  try {
    if (episodeCache[showId]) {
      const allEpisodes = episodeCache[showId];

      makePageForEpisodes(allEpisodes);
      searchEpisode(allEpisodes);
      selectEpisode(allEpisodes);

      return;
    }

    const response = await fetch(
      `https://api.tvmaze.com/shows/${showId}/episodes`,
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const allEpisodes = await response.json();

    episodeCache[showId] = allEpisodes;

    makePageForEpisodes(allEpisodes);
    searchEpisode(allEpisodes);
    selectEpisode(allEpisodes);
  } catch (error) {
    rootElem.textContent = "Unable to load episodes.";
    console.error(error);
  }
}
