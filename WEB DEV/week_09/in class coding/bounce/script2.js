const btn = document.querySelector("#click");

let xPos = 0;

btn.addEventListener("click", () => {
  xPos += 50; 

  gsap.to("#box", {
    x: 200,
    ease: "bounce", 
    duration: 2
  });
});