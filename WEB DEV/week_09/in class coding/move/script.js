const btn = document.querySelector("#click");

let xPos = 0;
btn.addEventListener("click", () => {
  xPos = xPos + 50;
  gsap.to("#box", {
    x: 20,
    duration: 4,
  });
});