list.addEventListener('click', (event) => {
  const item = event.target.closest('li');
  if (!item) return; // clicked between the items

  console.log('Chosen:', item.dataset.id);
});
