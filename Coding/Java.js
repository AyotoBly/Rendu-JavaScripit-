const menu = document.getElementById("menu");

if (menu) {
  const burgerButton = document.createElement("button");
  burgerButton.id = "burgerButton";
  burgerButton.className = "burger-button";
  burgerButton.type = "button";
  burgerButton.setAttribute("aria-label", "Ouvrir le menu");

  // Avec l'aide de l'IA, cette boucle crée les 3 traits du bouton.
  for (let i = 0; i < 3; i++) {
    const line = document.createElement("span");
    burgerButton.appendChild(line);
  }

  // L'IA m'a aidé avec insertBefore : le bouton est placé juste avant le menu.
  menu.parentElement.insertBefore(burgerButton, menu);

  burgerButton.addEventListener("click", () => {
    menu.classList.toggle("open");
  });
}





const lightModeButton = document.getElementById("toggle-light-mode");

function updateLightModeButton() {
  if (!lightModeButton) return;

  const isLightMode = document.body.classList.contains("light-mode");
  lightModeButton.textContent = isLightMode ? "Dark" : "Light";
}

if (localStorage.getItem("lightMode") === "true") {
  document.body.classList.add("light-mode");
}

updateLightModeButton();

if (lightModeButton) {
  lightModeButton.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const isLightMode = document.body.classList.contains("light-mode");
    localStorage.setItem("lightMode", isLightMode);

    updateLightModeButton();
  });
}