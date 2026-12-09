import { loadEpisodes } from "./loadEpisodes.js";

export function createShowCard(show) {
  const card = document.getElementById("show-template").content.cloneNode(true);

  card.querySelector("h3").textContent = show.name;
  const image = card.querySelector("img");

  if (show.image) {
    image.src = show.image.medium;
  } else {
    image.hidden = true;
  }
  image.alt = show.name;

  card.querySelector(".genres").textContent = show.genres.join(", ");

  card.querySelector(".rating").textContent =
    `Rating ${show.rating.average ?? "N/A"}`;

  card.querySelector(".summary").innerHTML =
    show.summary ?? "No summary available.";

  card.querySelector("button").addEventListener("click", () => {
    document.getElementById("show-selector").value = show.id;

    loadEpisodes(show.id);
  });
  return card;
}

export function makePageForShows(showList) {
  const rootElm = document.getElementById("root");

  rootElm.innerHTML = "";

  showList.forEach((show) => {
    const card = createShowCard(show);

    rootElm.appendChild(card);
  });
}
