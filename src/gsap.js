import { gsap } from "gsap";

export function animationsAccueil() {
  gsap.from("header", { y: -80, opacity: 0, duration: 0.8, ease: "power2.out" });

  gsap.from("h1", { y: 40, opacity: 0, duration: 1, delay: 0.3 });

  // Le titre flotte doucement, comme sur l'eau
  gsap.to("h1", {
    y: 10,
    rotation: 2,
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 1.3,
  });

  gsap.from("#lancement .card", {
    y: 60,
    opacity: 0,
    duration: 0.6,
    stagger: 0.2,
    delay: 0.6,
  });

  // Les cartes respirent chacune à son rythme
  gsap.to("#lancement .card", {
    y: -12,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: {
      each: 0.3,
      from: "random",
    },
  });
}
export function animationsJeu() {
  // Entrée du titre
  gsap.from("h1", { y: 40, opacity: 0, duration: 1 });

  // Les sous-titres arrivent de la gauche, l'un après l'autre
  gsap.from("h2", {
    x: -40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    delay: 0.3,
  });

  // Les cartes des zones montent en cascade
  gsap.from("main .card", {
    y: 60,
    opacity: 0,
    duration: 0.6,
    stagger: 0.2,
    delay: 0.6,
  });

  // La table des contrôles apparaît en dernier
  gsap.from("table", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    delay: 1.2,
  });

  // Petit flottement continu sur les images de la galerie
  gsap.to("#galerie a", {
    y: -8,
    duration: 2.4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: {
      each: 0.25,
      from: "random",
    },
  });
}
