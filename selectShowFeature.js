export function selectShow(showList) {
  const select = document.getElementById("show-selector");

  showList.forEach((show) => {
    const option = document.createElement("option");

    option.textContent = `${show.name}`;
    option.value = show.id;
    select.appendChild(option);
  });
  select.addEventListener("change", () => {
    const selectedValue = select.value;
    const url = `https://api.tvmaze.com/shows/${selectedValue}/episodes`;
  });
}
