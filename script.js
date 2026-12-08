import { selectEpisode } from "./selectEpisodeFeature.js";
import { searchEpisode } from "./searchEpisodeFeature.js";
import { makePageForEpisodes } from "./createFilmCard.js";
import { createFilmCard } from "./createFilmCard.js";

export async function setup() {
  const rootElm = document.getElementById("root");
  rootElm.textContent = "Loading Episodes...";

  try {
    const response = await fetch("https://api.tvmaze.com/shows/82/episodes");
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const allEpisodes = await response.json();
    makePageForEpisodes(allEpisodes);
    searchEpisode(allEpisodes);
    selectEpisode(allEpisodes);
  } catch (error) {
    rootElm.textContent = `Unable to load episodes. Please refresh the page.`;
    console.error(error);
  }
}
//You can edit ALL of the code here

window.onload = setup;
