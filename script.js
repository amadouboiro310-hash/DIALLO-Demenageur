const bookingForm = document.querySelector("#booking-form");
const feedback = document.querySelector("#form-feedback");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!bookingForm.reportValidity()) return;

  const formData = new FormData(bookingForm);
  const name = formData.get("prenom");
  feedback.textContent = `Merci ${name}. Votre demande est remplie, mais l’envoi en ligne n’est pas encore activé. Un moyen de contact DIALLO est nécessaire pour confirmer la commande.`;
});
