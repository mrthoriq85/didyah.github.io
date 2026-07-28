document.addEventListener("DOMContentLoaded", () => {
  // 1. Observer untuk Grid Cell Cards
  const cards = document.querySelectorAll(".grid-cell");
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.2 });

  cards.forEach((card, index) => {
    if (index % 2 === 0) {
      card.classList.add("left");
    } else {
      card.classList.add("right");
    }
    cardObserver.observe(card);
  });

  // 2. Observer untuk Testimonials
  const testimonials = document.querySelectorAll(".testimonial-box");
  const testimonialObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("show");
        }, index * 180);
        testimonialObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  testimonials.forEach((item) => testimonialObserver.observe(item));

  // 3. Observer untuk Step Table (Alur Pemesanan)
  const steps = document.querySelectorAll(".step-table tr");
  const stepObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        stepObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -50px 0px"
  });

  steps.forEach((item) => stepObserver.observe(item));
});