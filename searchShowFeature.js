import { makePageForShows } from "./createShowCards.js";

export function searchShow(showList) {
  const inputSearchBar = document.getElementById("q");

  inputSearchBar.value = "";
  inputSearchBar.placeholder = "Search TV shows";

  inputSearchBar.oninput = () => {
    const inputValue = inputSearchBar.value.toLowerCase();

    const filteredShows = showList.filter((show) => {
      return show.name.toLowerCase().includes(inputValue);
    });

    makePageForShows(filteredShows);
  };
}
