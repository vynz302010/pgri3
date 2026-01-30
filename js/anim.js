function pageTransition() {
  gsap.from("#app", {
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: "power4.out"
  });
}
