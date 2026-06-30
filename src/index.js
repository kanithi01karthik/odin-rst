import "./styles.css";
import { buildHome } from "./home.js";
import { buildMenu } from "./menu.js";
import { buildAbout } from "./about.js";
function buildfooter() {
  const footer = document.createElement("footer");
  footer.textContent = "© 2026 The Restaurant. All rights reserved.";
  footer.classList.add("footer");
  contentDiv.appendChild(footer);
}
const contentDiv = document.getElementById("content");

const homebtn = document.getElementById("home-button");
const menubtn = document.getElementById("menu-button");
const aboutbtn = document.getElementById("about-button");

function setActiveButton(activeButton) {
  [homebtn, menubtn, aboutbtn].forEach(btn => {
    btn.classList.remove("active");
  });
  activeButton.classList.add("active");
}

homebtn.addEventListener("click", () => {
  setActiveButton(homebtn);
  contentDiv.innerHTML = "";
  buildHome();
  buildfooter();
});

menubtn.addEventListener("click", () => {
  setActiveButton(menubtn);
  contentDiv.innerHTML = "";
  buildMenu();
  buildfooter();
});

aboutbtn.addEventListener("click", () => {
  setActiveButton(aboutbtn);
  contentDiv.innerHTML = "";
  buildAbout();
  buildfooter();
});
homebtn.click();
