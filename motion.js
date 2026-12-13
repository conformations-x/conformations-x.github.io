// Share the same tap-to-pause and reduced-motion behavior across all illustrations.
function animateConformation(element, describe, render, period = 6500) {
  const interactive = element instanceof HTMLButtonElement;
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
    const action = interactive ? (playing ? "Pause animation of " : "Play animation of ") : "Animation of ";
    element.setAttribute("aria-label", action + describe);
    if (playing && visible && !document.hidden) frameId = requestAnimationFrame(frame);
  }

  if (interactive) {
    element.addEventListener("click", () => {
      playing = !playing;
      update();
    });
  }
  preference.addEventListener("change", () => {
    playing = !preference.matches;
    update();
  });
  document.addEventListener("visibilitychange", update);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(element);
  render(0, 0);
  update();
}
