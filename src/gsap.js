import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export function animationsAccueil() {
  const tl = gsap.timeline();

  tl.from("header", { y: -80, opacity: 0, duration: 0.8, ease: "power2.out" })
    .from("h1", { y: 40, opacity: 0, duration: 1 }, "-=0.3")
    .from("main p", { y: 20, opacity: 0, duration: 0.6 }, "-=0.5")
    .from(".hero .btn", { scale: 0.8, opacity: 0, duration: 0.5 }, "-=0.3");

  gsap.to("h1", {
    y: 10,
    rotation: 2,
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  gsap.from("#lancement .card", {
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    scrollTrigger: {
      trigger: "#lancement",
      start: "top 80%",
    },
  });

  gsap.from("#lancement h2", {
    scale: 0.8,
    opacity: 0,
    duration: 0.8,
    scrollTrigger: {
      trigger: "#lancement h2",
      start: "top 85%",
    },
  });

  const lienLancement = document.querySelector('a[href="#lancement"]');
  if (lienLancement) {
    lienLancement.addEventListener("click", (e) => {
      e.preventDefault();
      gsap.to(window, { scrollTo: "#lancement", duration: 1 });
    });
  }

  const chemin = document.querySelector("#trait-svg path");
  if (chemin) {
    const longueur = chemin.getTotalLength();
    gsap.set(chemin, { strokeDasharray: longueur, strokeDashoffset: longueur });
    gsap.to(chemin, {
      strokeDashoffset: 0,
      duration: 2,
      delay: 0.5,
      ease: "power2.inOut",
    });
  }
}

export function animationsJeu() {
  const tl = gsap.timeline();

  tl.from("h1", { y: 40, opacity: 0, duration: 1 })
    .from("h2", { x: -40, opacity: 0, duration: 0.8, stagger: 0.2 }, "-=0.5");

  gsap.from("main .card", {
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    scrollTrigger: {
      trigger: "main .card",
      start: "top 85%",
    },
  });

  gsap.from("table", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    scrollTrigger: {
      trigger: "table",
      start: "top 90%",
    },
  });

  gsap.to("#galerie a", {
    y: -8,
    duration: 2.4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: { each: 0.25, from: "random" },
  });
}

export function animationsContact() {
  const tl = gsap.timeline();

  tl.from("h1", { y: 40, opacity: 0, duration: 1 })
    .from(".intro-contact", { y: 20, opacity: 0, duration: 0.8 }, "-=0.5")
    .from("form", { y: 60, opacity: 0, duration: 0.8 }, "-=0.4")
    .from("form .form-control", {
      x: -30,
      opacity: 0,
      duration: 0.5,
      stagger: 0.15,
    }, "-=0.3");
}
