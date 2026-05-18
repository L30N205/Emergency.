document.addEventListener("DOMContentLoaded", () => {
  const hotlineCards = document.querySelectorAll(".hotline-card");
  hotlineCards.forEach(card => {
    card.addEventListener("click", () => {
      const modalId = card.getAttribute("data-modal");
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.style.display = "block";
      }
    });
  });

  const closeButtons = document.querySelectorAll(".modal .close");
  closeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      btn.closest(".modal").style.display = "none";
    });
  });

  window.addEventListener("click", event => {
    if (event.target.classList.contains("modal")) {
      event.target.style.display = "none";
    }
  });

  const incidentForm = document.getElementById("incidentForm");
  if (incidentForm) {
    incidentForm.addEventListener("submit", e => {
      e.preventDefault();
      alert("Incident report submitted successfully!");
    });
  }

  const photoBtn = document.getElementById("photoBtn");
  if (photoBtn) {
    photoBtn.addEventListener("click", () => {
      alert("Photo/Video capture feature coming soon!");
    });
  }
});
