// Renders products.json into the shelf list and filters it as you type.
const list = document.getElementById('list');
const empty = document.getElementById('empty');
const q = document.getElementById('q');

function row(p) {
  const li = document.createElement('li');
  li.className = 'item';
  li.dataset.search = `${p.name} ${p.description} ${p.format}`.toLowerCase();

  const text = document.createElement('div');
  const h = document.createElement('h3');
  h.textContent = p.name;
  const d = document.createElement('p');
  d.textContent = p.description;
  text.append(h, d);

  const tag = document.createElement('span');
  tag.className = 'tag';
  tag.textContent = p.format;

  const price = document.createElement('span');
  price.className = 'price';
  price.textContent = p.price;

  let buy;
  if (p.buyUrl) {
    buy = document.createElement('a');
    buy.className = 'btn btn--primary';
    buy.href = p.buyUrl;
    buy.textContent = p.price === 'Free' ? 'Get it' : 'Buy';
    buy.setAttribute('aria-label', `${buy.textContent}: ${p.name}`);
  } else {
    buy = document.createElement('span');
    buy.className = 'tag tag--out';
    buy.textContent = 'Coming soon';
  }

  li.append(text, tag, price, buy);
  return li;
}

fetch('products.json')
  .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then((items) => { list.replaceChildren(...items.map(row)); })
  .catch(() => { empty.textContent = 'The products could not load. Refresh to try again.'; empty.hidden = false; });

q.addEventListener('input', () => {
  const term = q.value.trim().toLowerCase();
  let shown = 0;
  for (const li of list.children) {
    const hit = li.dataset.search.includes(term);
    li.hidden = !hit;
    if (hit) shown++;
  }
  empty.textContent = 'Nothing matches that.';
  empty.hidden = shown > 0;
});
