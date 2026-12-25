gsap.registerPlugin(ScrollTrigger);

gsap.to(".record", {
    x: 150,
    ease: "none",
    scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        markers: true
    }
});