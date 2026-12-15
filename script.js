const log = document.querySelector('#log');

for (const box of document.querySelectorAll('.box')) {
  box.addEventListener('click', (event) => {
    if (box.id === event.target.id) log.replaceChildren();

    const item = document.createElement('li');
    item.textContent = box.id + (box === event.target ? ': clicked here' : ': the event floated up');
    log.append(item);

    if (box.id === 'middle' && document.querySelector('#stop').checked) {
      event.stopPropagation();
    }
  });
}
