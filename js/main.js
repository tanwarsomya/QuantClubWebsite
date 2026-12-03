/* Nav toggle on small screens, footer year and the mock Luma form. Loaded by every page. */
(function () {
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav-toggle");
  if (nav && toggle) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll(".nav-links a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mock of the Luma subscribe form: nothing is sent. Remove when the real embed replaces it.
  const luma = document.querySelector(".luma-mock");
  if (luma) {
    luma.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = luma.querySelector("input");
      const note = luma.querySelector(".form-note");
      note.textContent = input.checkValidity()
        ? "Preview only: membership sign-up through Luma is coming soon."
        : "Please enter a valid email address.";
    });
  }
})();
