import "./style.css"
import { initContact } from "./contact.js";

if (document.querySelector("#formulaire-contact")) {
  initContact();
}

import { initGalerie } from "./galerie.js";

if (document.querySelector("#galerie")) {
    initGalerie();
}

import { animationsAccueil, animationsJeu } from "./gsap.js";


if (document.querySelector("#lancement")) {
    animationsAccueil();
}
if (document.querySelector("#galerie")) {
    animationsJeu();
}


import { createIcons, Volume2, VolumeX, Sun, Moon } from "lucide";

createIcons({ icons: { Volume2, VolumeX, Sun, Moon } });

const btnTheme = document.querySelector("#btn-theme");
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


let themeClair = true;

btnTheme.addEventListener("click", () => {
    themeClair = !themeClair;
    document.documentElement.setAttribute("data-theme", themeClair ? "retro" : "sunset");
    btnTheme.querySelector(".icone-theme-clair").classList.toggle("hidden", !themeClair);
    btnTheme.querySelector(".icone-theme-sombre").classList.toggle("hidden", themeClair);
});

const sonClic = new Audio("/src/assets/audio/click.mp3");

document.querySelectorAll("button, a").forEach((el) => {
  el.addEventListener("click", () => {
    sonClic.currentTime = 0;
    sonClic.play();
  });
});


gsapAnimations()