import PhotoSwipeLightbox from "photoswipe/lightbox";
import "photoswipe/style.css";

export function initGalerie() {
  const lightbox = new PhotoSwipeLightbox({
    gallery: "#galerie",
    children: "a",
    pswpModule: () => import("photoswipe"),
  });
  lightbox.init();
}
