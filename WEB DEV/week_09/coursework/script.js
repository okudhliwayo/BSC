gsap.registerPlugin(ScrollTrigger);

gsap.to(".record", {
    x: 150,
    ScrollTrigger: {
        trigger: ".card",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        markers: true
    }
});
