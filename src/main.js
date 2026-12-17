import "./style.css";

// --- Thème mémorisé ---
const themeSauvegarde = localStorage.getItem("theme");
let themeClair = themeSauvegarde ? themeSauvegarde === "clair" : true;

document.documentElement.setAttribute("data-theme", themeClair ? "retro" : "sunset");

// --- Icônes Lucide ---
import { createIcons, Volume2, VolumeX, Sun, Moon } from "lucide";
createIcons({ icons: { Volume2, VolumeX, Sun, Moon } });

// --- Galerie ---
import { initGalerie } from "./galerie.js";
if (document.querySelector("#galerie")) {
  initGalerie();
}

// --- Formulaire de contact ---
import { initContact } from "./contact.js";
if (document.querySelector("#formulaire-contact")) {
  initContact();
}

// --- Animations ---
import { animationsAccueil, animationsJeu, animationsContact } from "./gsap.js";

if (document.querySelector("#lancement")) {
  animationsAccueil();
}
if (document.querySelector("#galerie")) {
  animationsJeu();
}
if (document.querySelector("#formulaire-contact")) {
  animationsContact();
}

// --- Bouton son + musique ---
const btnSon = document.querySelector("#btn-son");
const musique = document.querySelector("#musique");
let sonActif = false;

btnSon.addEventListener("click", () => {
  sonActif = !sonActif;

  if (sonActif) {
    musique.play();
  } else {
    musique.pause();
  }

  btnSon.querySelector(".icone-son-actif").classList.toggle("hidden", !sonActif);
  btnSon.querySelector(".icone-son-coupe").classList.toggle("hidden", sonActif);
});

// --- Bouton thème ---
const btnTheme = document.querySelector("#btn-theme");

btnTheme.addEventListener("click", () => {
  themeClair = !themeClair;

  document.documentElement.setAttribute("data-theme", themeClair ? "retro" : "sunset");
  localStorage.setItem("theme", themeClair ? "clair" : "sombre");

  btnTheme.querySelector(".icone-theme-clair").classList.toggle("hidden", !themeClair);
  btnTheme.querySelector(".icone-theme-sombre").classList.toggle("hidden", themeClair);
});

// --- Effet sonore au clic ---
const sonClic = new Audio("/src/assets/audio/click.mp3");

document.addEventListener("click", () => {
  if (!sonActif) return;
  sonClic.currentTime = 0;
  sonClic.play();
});
