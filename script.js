document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('calcForm');
  const result = document.getElementById('result');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const price = parseFloat(document.getElementById('product').value);
    const quantityInput = document.getElementById('quantity');
    const quantity = parseInt(quantityInput.value.trim(), 10);

    if (isNaN(quantity) || quantity <= 0) {
      result.textContent = 'Введите корректное количество (больше 0)';
      result.style.color = 'red';
      return;
    }

    const total = price * quantity;
    result.textContent = `Стоимость заказа: ${total.toFixed(2)} ₽`;
    result.style.color = 'green';
  });
});
