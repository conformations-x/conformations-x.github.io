// Share the same tap-to-pause and reduced-motion behavior across all illustrations.
function animateConformation(button, describe, render, period = 6500) {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  let playing = !preference.matches;
  let visible = false;
  let elapsed = 0;
  let previous = null;
  let frameId;

  function frame(now) {
    if (previous !== null) elapsed = (elapsed + now - previous) % period;
    previous = now;
    const phase = elapsed / period;
    render((1 - Math.cos(2 * Math.PI * phase)) / 2, phase);
    frameId = requestAnimationFrame(frame);
  }

  function update() {
    cancelAnimationFrame(frameId);
    previous = null;
    button.setAttribute("aria-label", (playing ? "Pause" : "Play") + " animation of " + describe);
    if (playing && visible && !document.hidden) frameId = requestAnimationFrame(frame);
  }

  button.addEventListener("click", () => {
    playing = !playing;
    update();
  });
  preference.addEventListener("change", () => {
    playing = !preference.matches;
    update();
  });
  document.addEventListener("visibilitychange", update);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(button);
  render(0, 0);
  update();
}
