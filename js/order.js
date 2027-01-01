// Business WhatsApp number: country code then number, digits only, e.g. '233XXXXXXXXX'.
const WHATSAPP_NUMBER = '';

const form = document.querySelector('#order-form');
const summary = document.querySelector('#summary');
const statusText = document.querySelector('#status');
const value = (id) => document.querySelector(`#${id}`).value.trim();

const rules = {
  name: (v) => (v.length >= 2 ? '' : 'Enter your full name.'),
  phone: (v) => (/^(0|\+?233)\d{9}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Enter a valid Ghana phone number.'),
  size: (v) => (v ? '' : 'Choose a size.'),
  quantity: (v) => (Number.isInteger(Number(v)) && Number(v) >= 1 ? '' : 'Enter a whole number, 1 or more.'),
  location: (v) => (v.length >= 2 ? '' : 'Enter your delivery location.'),
};

function getOrder() {
  const product = PRODUCTS.find((item) => item.id === value('size'));
  const quantity = Number(value('quantity'));
  if (!product || rules.quantity(value('quantity'))) return null;
  return { product, quantity, subtotal: product.price * quantity };
}

function showSummary() {
  const order = getOrder();
  summary.textContent = order
    ? `${order.quantity} × ${order.product.size}: ${formatPrice(order.subtotal)} estimated subtotal. Delivery fee not included.`
    : 'Choose a size and quantity to see your subtotal.';
}

function validate(id) {
  const message = rules[id](value(id));
  document.querySelector(`#${id}-error`).textContent = message;
  document.querySelector(`#${id}`).setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
}

form.addEventListener('input', (event) => {
  if (event.target.getAttribute('aria-invalid') === 'true') validate(event.target.id);
  statusText.textContent = '';
  showSummary();
});
list.addEventListener('click', showSummary);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const invalid = Object.keys(rules).filter((id) => !validate(id));
  if (invalid.length) {
    document.querySelector(`#${invalid[0]}`).focus();
    return;
  }
  if (!WHATSAPP_NUMBER) {
    statusText.textContent = 'Online ordering is not open yet.';
    return;
  }
  const { product, quantity, subtotal } = getOrder();
  const message = [
    'Hello TiNo-Palm, I would like to order:',
    `Name: ${value('name')}`,
    `Phone: ${value('phone')}`,
    `Size: ${product.size}`,
    `Quantity: ${quantity}`,
    `Estimated subtotal: ${formatPrice(subtotal)}`,
    `Location: ${value('location')}`,
    `Instructions: ${value('notes') || 'None'}`,
  ].join('\n');
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  statusText.textContent = 'Your order is not sent yet. Press send in WhatsApp to complete it.';
});

showSummary();
