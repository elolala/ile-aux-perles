import emailjs from "@emailjs/browser";

export function initContact() {
  const form = document.querySelector("#formulaire-contact");
  const statut = document.querySelector("#message-statut");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_7f9bpu9", "template_5g9062p", form, {
        publicKey: "iwJZ1mVr2B6zCedUk",
      })
      .then(() => {
        statut.textContent = "Merci ! Votre message a bien été envoyé.";
        statut.classList.remove("hidden", "text-error");
        statut.classList.add("text-success");
        form.reset();
      })
      .catch(() => {
        statut.textContent = "Oups, une erreur est survenue. Réessayez.";
        statut.classList.remove("hidden", "text-success");
        statut.classList.add("text-error");
      });
  });
}
