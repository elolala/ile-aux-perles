import "./style.css"
import { gsapAnimations } from "./gsap.js"
import { createIcons, Volume2, VolumeX, Sun, Moon } from "lucide";

createIcons({ icons: { Volume2, VolumeX, Sun, Moon } });

const btnSon = document.querySelector("#btn-son");
const btnTheme = document.querySelector("#btn-theme");

let sonActif = false;

btnSon.addEventListener("click", () => {
  sonActif = !sonActif;
  btnSon.querySelector(".icone-son-actif").classList.toggle("hidden", !sonActif);
  btnSon.querySelector(".icone-son-coupe").classList.toggle("hidden", sonActif);
});

let themeClair = false;

btnTheme.addEventListener("click", () => {
  themeClair = !themeClair;
  document.documentElement.setAttribute("data-theme", themeClair ? "retro" : "sunset");
  btnTheme.querySelector(".icone-theme-clair").classList.toggle("hidden", !themeClair);
  btnTheme.querySelector(".icone-theme-sombre").classList.toggle("hidden", themeClair);
});



gsapAnimations()