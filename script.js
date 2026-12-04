//You can edit ALL of the code here
function createFilmCard(film) {
  const card = document.getElementById("film-template").content.cloneNode(true);
  const season = String(film.season).padStart(2, "0");
  const episode = String(film.number).padStart(2, "0");

  card.querySelector("h3").textContent = `${film.name} - S${season}E${episode}`;
  card.querySelector("p").textContent = `Runtime: ${film.runtime} min`;

  card.querySelector("img").src = film.image.medium;
  card.querySelector("img").alt = film.name;

  card.querySelector(".summary").innerHTML = film.summary;
  return card;
}
function selectEpisode(episodeList) {
  const select = document.getElementById("episode-selector");

  episodeList.forEach((film) => {
    const option = document.createElement("option");
    const season = String(film.season).padStart(2, "0");
    const episode = String(film.number).padStart(2, "0");

    option.textContent = `S${season}E${episode} - ${film.name}`;
    option.value = film.id;
    select.appendChild(option);
  });
  select.addEventListener("change", () => {
    const selectedValue = select.value;

    if (selectedValue === "all") {
      makePageForEpisodes(episodeList);
    } else {
      const filteredEpisodes = episodeList.filter((film) => {
        return String(film.id) === selectedValue;
      });
      makePageForEpisodes(filteredEpisodes);
    }
  });
}

function searchEpisode(episodeList) {
  const inputSearchBar = document.getElementById("q");
  inputSearchBar.addEventListener("input", () => {
    const inputValue = inputSearchBar.value.toLowerCase();
    const filteredEpisodes = episodeList.filter((film) => {
      return film.name.toLowerCase().includes(inputValue);
    });
    makePageForEpisodes(filteredEpisodes);
  });
}

async function setup() {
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
  } catch {
    rootElm.textContent = `Unable to load episodes. Please refresh the page.`;
    console.error(error);
  }
}

function makePageForEpisodes(episodeList) {
  const rootElem = document.getElementById("root");
  const episodeCount = document.getElementById("episode-count");
  episodeCount.textContent = `Displaying ${episodeList.length}/73 episodes.`;
  rootElem.innerHTML = "";
  episodeList.forEach((film) => {
    const card = createFilmCard(film);
    rootElem.appendChild(card);
  });
}

window.onload = setup;
