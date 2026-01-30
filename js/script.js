const clamped = document.querySelectorAll(".clamped");

console.log(clamped);

clamped.forEach((p) => {
  p.addEventListener("click", () => {
    p.classList.toggle("line-clamp-6");
    p.classList.toggle("line-clamp-none");
  });
});
