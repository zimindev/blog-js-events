document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();

  if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
    event.preventDefault();
    openSearch();
  }
});
