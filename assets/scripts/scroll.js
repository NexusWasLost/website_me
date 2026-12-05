import Lenis from "https://cdn.jsdelivr.net/npm/lenis/+esm";

const lenis = new Lenis({
  lerp: 0.1, // Lower = heavier/smoother glide; higher = snappier
  smoothWheel: true,
})

export const smoothScroll = function(time) {
  lenis.raf(time)
  requestAnimationFrame(smoothScroll);
}
