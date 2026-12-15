document.dispatchEvent(new CustomEvent('cart:change', { detail: { count: 3 } }));

document.addEventListener('cart:change', (event) => {
  badge.textContent = event.detail.count;
});
