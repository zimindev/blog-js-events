button.addEventListener('click', start, { once: true });

const controller = new AbortController();
window.addEventListener('resize', draw, { signal: controller.signal });
window.addEventListener('scroll', draw, { signal: controller.signal, passive: true });

controller.abort(); // removes both at once
