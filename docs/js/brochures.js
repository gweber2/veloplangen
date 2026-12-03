const filter = document.querySelector("#filterbrochures");
const brochures = document.querySelectorAll(".brochures li");

filter.addEventListener("change", () => {
  let firstMatch;
  brochures.forEach((brochure) => {
    const matches = !filter.value || filter.value === brochure.dataset.fs;
    brochure.classList.toggle("active", matches);
    if (matches) firstMatch ??= brochure;
  });
  if (firstMatch) {
    const top = firstMatch.getBoundingClientRect().top + window.scrollY;
    const headerHeight = document.querySelector("header").offsetHeight;
    window.scrollTo({ top: top - headerHeight - 20, behavior: "smooth" });
  }
});
