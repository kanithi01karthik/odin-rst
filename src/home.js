import homeimage from "./assets/image.jpg";
export function buildHome() {
  const contentDiv = document.getElementById("content");
  const homeDiv = document.createElement("div");
  homeDiv.classList.add("home");

  const homeImage = document.createElement("img");
  homeImage.src = homeimage;
  homeImage.alt = "Home Image";
  homeImage.classList.add("home-image");
  homeDiv.appendChild(homeImage);

  const homeText = document.createElement("p");
  homeText.id = "home-text";
  homeText.textContent =
    "Welcome to The Restaurant , serving quality meals since tjhe beginning of time.";
  homeDiv.appendChild(homeText);

  contentDiv.appendChild(homeDiv);
}
