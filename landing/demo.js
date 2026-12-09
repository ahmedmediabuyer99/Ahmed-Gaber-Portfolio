'use strict';

const form = document.querySelector('[data-demo]');
const result = document.querySelector('#demo-result');
const total = document.querySelector('#order-total');
const arabicNumber = new Intl.NumberFormat('ar', { numberingSystem: 'arab' });

function orderTotal(values) {
  const pack = form.querySelector('input[name="pack"]:checked');
  return Number(pack.dataset.price) * Number(values.get('quantity'));
}

const summaries = {
  riwaq(values) {
    return 'ملخص المعاينة · ' + values.get('unit') + ' · وقت الزيارة ' + values.get('time') + '.';
  },
  coffee(values) {
    return 'ملخص السلة · ' + values.get('pack') + ' · الكمية ' +
      arabicNumber.format(values.get('quantity')) + ' · الإجمالي ' +
      arabicNumber.format(orderTotal(values)) + ' ريال.';
  },
  maeda(values) {
    const date = new Date(values.get('visit') + 'T12:00:00');
    const day = new Intl.DateTimeFormat('ar-EG', { dateStyle: 'long' }).format(date);
    return 'ملخص الحجز · ' + day + ' · ' + values.get('slot') + ' · ' + values.get('guests') + '.';
  },
  madar(values) {
    const track = form.querySelector('input[name="track"]:checked');
    return 'خطة البداية · ' + track.value + ' · ' + values.get('pace') +
      ' · أول خطوة هي ' + track.dataset.first + '.';
  }
};

function refreshForm() {
  result.textContent = '';
  if (total) {
    total.textContent = arabicNumber.format(orderTotal(new FormData(form))) + ' ريال';
  }
}

const visitDate = form.querySelector('input[type="date"]');
if (visitDate) {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  visitDate.min = today.getFullYear() + '-' + month + '-' + day;
}

form.addEventListener('change', refreshForm);
form.addEventListener('submit', event => {
  event.preventDefault();
  result.textContent = summaries[form.dataset.demo](new FormData(form));
});
refreshForm();
