import { makePageForEpisodes } from "./createFilmCard.js";

export function searchEpisode(episodeList) {
  const inputSearchBar = document.getElementById("q");

  inputSearchBar.value = "";
  inputSearchBar.placeholder = "Search episodes";

  inputSearchBar.oninput = () => {
    const inputValue = inputSearchBar.value.toLowerCase();

    const filteredEpisodes = episodeList.filter((film) => {
      return film.name.toLowerCase().includes(inputValue);
    });

    makePageForEpisodes(filteredEpisodes, episodeList.length);
  };
}
