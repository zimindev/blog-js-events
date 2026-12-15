const button = document.querySelector('button');

button.addEventListener('click', (event) => {
  console.log(event.type);           // 'click'
  console.log(event.target);         // where exactly they clicked
  console.log(event.currentTarget);  // who is listening
});
