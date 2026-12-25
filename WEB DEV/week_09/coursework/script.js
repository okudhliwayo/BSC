gsap.registerPlugin(scrollTrigger);

gsap.to(".record", {
    x: 150,
    ease: "none",
    scrollTrigger: {
        trigger: ".card",
        start: "top top",
        end: "+=500",
        scrub: true,
        pin: true,
        markers: true

     }
});
