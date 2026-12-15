# JavaScript Events: Clicks, Keyboard and Delegation 🖱️

![JavaScript Events: Clicks, Keyboard and Delegation](cover.png)

> addEventListener, bubbling, delegation, preventDefault, keyboard and pointer events, debounce, and removing listeners.

📖 Read on the blog: [blog.zimin.dev/javascript-events-delegation-bubbling-keyboard](https://blog.zimin.dev/javascript-events-delegation-bubbling-keyboard/)

▶️ Live demo: [zimindev.github.io/blog-js-events](https://zimindev.github.io/blog-js-events/)

Hi, friends! An event is a signal from the browser: "clicked", "typed", "scrolled". Your job is to listen and react. Click the squares, and you will see how an event floats up.

```html
<div class="box" id="outer">outer
  <div class="box" id="middle">middle
    <button class="box" id="inner" type="button">inner</button>
  </div>
</div>
<label><input type="checkbox" id="stop"> stopPropagation on middle</label>
<ol id="log" aria-live="polite"></ol>
```

## Subscribe

```javascript
const button = document.querySelector('button');

button.addEventListener('click', (event) => {
  console.log(event.type);           // 'click'
  console.log(event.target);         // where exactly they clicked
  console.log(event.currentTarget);  // who is listening
});
```

The old `button.onclick = ...` keeps only one handler, and the second one erases the first. `addEventListener` adds as many as you like.

## Bubbling

A click on the inner button then "floats up" through all its parents:

```javascript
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
```

Use `stopPropagation()` rarely: somebody higher up, for example the code that closes a menu, may be waiting for this click.

## Delegation

Thanks to bubbling, one listener on the parent is enough for a list of a thousand items:

```javascript
list.addEventListener('click', (event) => {
  const item = event.target.closest('li');
  if (!item) return; // clicked between the items

  console.log('Chosen:', item.dataset.id);
});
```

It also works for the items that will appear later.

## Cancel the default action

```javascript
form.addEventListener('submit', (event) => {
  event.preventDefault(); // the page will not reload
  send(new FormData(form));
});
```

Listen to `submit` on the form and not to `click` on the button: forms are also sent with Enter.

## Keyboard

```javascript
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();

  if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
    event.preventDefault();
    openSearch();
  }
});
```

`event.key` is the character, and `event.code` is the physical key. For shortcuts with letters remember that with the Ukrainian layout `key` gives a Cyrillic letter, while `code` stays `KeyK`.

## The most useful events

- `click`, `dblclick`, `contextmenu`
- `input`: on every change of a field, `change`: when finished
- `submit`, `focusin`, `focusout`
- `pointerdown`, `pointermove`, `pointerup`: mouse, finger and pen together
- `scroll`, `resize`
- `DOMContentLoaded`, `load`
- `visibilitychange`: the tab was hidden or shown

## Do not call too often: debounce

`input` fires on every letter. We will send a request only when the person pauses:

```javascript
function debounce(callback, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => callback(...args), delay);
  };
}

search.addEventListener('input', debounce(() => loadResults(search.value)));
```

## Once and unsubscribe

```javascript
button.addEventListener('click', start, { once: true });

const controller = new AbortController();
window.addEventListener('resize', draw, { signal: controller.signal });
window.addEventListener('scroll', draw, { signal: controller.signal, passive: true });

controller.abort(); // removes both at once
```

## Your own event

```javascript
document.dispatchEvent(new CustomEvent('cart:change', { detail: { count: 3 } }));

document.addEventListener('cart:change', (event) => {
  badge.textContent = event.detail.count;
});
```

This way parts of the site communicate without knowing about each other.

Read more: [Events on MDN](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener).

## Code examples

The demo is in `index.html`, `style.css` and `script.js`. All snippets from the article as separate files:

- [01-intro.html](examples/01-intro.html)
- [02-subscribe.js](examples/02-subscribe.js)
- [03-bubbling.js](examples/03-bubbling.js)
- [04-delegation.js](examples/04-delegation.js)
- [05-cancel-the-default-action.js](examples/05-cancel-the-default-action.js)
- [06-keyboard.js](examples/06-keyboard.js)
- [07-do-not-call-too-often-debounce.js](examples/07-do-not-call-too-often-debounce.js)
- [08-once-and-unsubscribe.js](examples/08-once-and-unsubscribe.js)
- [09-your-own-event.js](examples/09-your-own-event.js)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
