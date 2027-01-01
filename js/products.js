// Edit sizes and prices here. Use a number in GH₵, or null if not yet confirmed.
const PRODUCTS = [
  { id: '1l', size: '1 Litre', price: null, note: 'Handy for small households.' },
  { id: '2l', size: '2 Litres', price: null, note: 'For regular home cooking.' },
  { id: '5l', size: '5 Litres', price: null, note: 'For families and food vendors.' },
  { id: '10l', size: '10 Litres', price: null, note: 'For businesses and bulk buyers.' },
];

const list = document.querySelector('#product-list');
const sizeSelect = document.querySelector('#size');
const formatPrice = (price) => (price === null ? 'Price to be confirmed' : `GH₵ ${price.toFixed(2)}`);

PRODUCTS.forEach(({ id, size, price, note }) => {
  list.insertAdjacentHTML('beforeend', `
    <li class="card">
      <img src="assets/images/products/${id}.jpg" alt="TiNo-Palm red palm oil, ${size}" loading="lazy">
      <h3>${size}</h3>
      <p class="price">${formatPrice(price)}</p>
      <p>${note}</p>
      <a class="btn btn-primary" href="#order" data-size="${id}">Order This Size</a>
    </li>`);
  sizeSelect.add(new Option(size, id));
});

list.addEventListener('click', (event) => {
  const button = event.target.closest('[data-size]');
  if (button) sizeSelect.value = button.dataset.size;
});
