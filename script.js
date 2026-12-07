const bookingForm = document.querySelector("#booking-form");
const feedback = document.querySelector("#form-feedback");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!bookingForm.reportValidity()) return;

  const formData = new FormData(bookingForm);
  const name = formData.get("prenom");
  feedback.textContent = `Merci ${name}. Votre demande est remplie. Contactez DIALLO au 07 51 35 72 23 pour confirmer la commande.`;
});
