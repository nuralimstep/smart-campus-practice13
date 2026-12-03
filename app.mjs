import { checkAvailability } from './engine.mjs';
const form = document.querySelector('#check-form');
const start = document.querySelector('#start');
const duration = document.querySelector('#duration');
const blocked = document.querySelector('#blocked');
const result = document.querySelector('#result');
// The shared coursework fixture uses Asia/Almaty local time (UTC+05:00).
start.value = '2027-02-15T12:00';
form.addEventListener('submit', event => {
  event.preventDefault();
  const startTime = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(start.value)
    ? `${start.value}:00+05:00` : '';
  const input = { start: startTime, duration: Number(duration.value), blocked: blocked.checked };
  const decision = checkAvailability(input);
  result.className = `result ${decision.status}`;
  result.replaceChildren();
  const heading = document.createElement('strong');
  heading.textContent = decision.status === 'validation_error' ? 'Check input' : decision.availability ? 'Available' : 'Unavailable';
  const detail = document.createElement('span'); detail.textContent = decision.message;
  result.append(heading, detail);
  result.dataset.reasonCode = decision.reasonCode;
});
