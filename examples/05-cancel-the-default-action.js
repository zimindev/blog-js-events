form.addEventListener('submit', (event) => {
  event.preventDefault(); // the page will not reload
  send(new FormData(form));
});
