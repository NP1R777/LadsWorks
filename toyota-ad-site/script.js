const revealElements = document.querySelectorAll(".reveal");
const modal = document.getElementById("videoModal");
const playButton = document.getElementById("playVideoBtn");
const closeBackdrop = document.getElementById("closeModal");
const closeIcon = document.getElementById("closeIcon");
const offerForm = document.querySelector(".offer__form");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.2 }
);

revealElements.forEach((element) => revealObserver.observe(element));

function openModal() {
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

playButton.addEventListener("click", openModal);
closeBackdrop.addEventListener("click", closeModal);
closeIcon.addEventListener("click", closeModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});

offerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const submitButton = offerForm.querySelector("button[type='submit']");
  submitButton.textContent = "Заявка отправлена";
  submitButton.disabled = true;
  submitButton.style.opacity = "0.75";
});
