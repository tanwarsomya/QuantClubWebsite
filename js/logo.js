/* SSQF logo: official mark (assets/logo-mark.png dark, logo-mark-light.png light) + wordmark.
 *   <span data-logo></span>         mark + "Stockholm Student / Quantitative Fund"
 *   <span data-logo="mark"></span>  mark only */
document.querySelectorAll("[data-logo]").forEach((host) => {
  host.classList.add("logo");
  const img = document.createElement("img");
  // Dark mark by default; the light one where the background is solid dark (footer).
  img.src = host.closest(".footer") ? "assets/logo-mark-light.png" : "assets/logo-mark.png";
  img.alt = "";
  img.className = "logo-mark";
  host.appendChild(img);
  if (host.dataset.logo !== "mark") {
    const word = document.createElement("span");
    word.className = "logo-word";
    word.innerHTML = "Stockholm Student<br>Quantitative Fund";
    host.appendChild(word);
  }
});
