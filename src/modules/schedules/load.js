import { hoursLoad } from '../form/hours-load.js';

// select date input
const selectedDate = document.querySelector('#date');

export function schedulesDay() {
  const date = selectedDate.value;

  // load available hours
  hoursLoad({ date });

  // load schedules
}
