import { scheduleFetch } from '../../services/schedule-fetch.js';
import { hoursLoad } from '../form/hours-load.js';
import { schedulesShow } from './show.js';

// select date input
const selectedDate = document.querySelector('#date');

export async function schedulesDay() {
  const date = selectedDate.value;

  const dailySchedules = await scheduleFetch({ date });

  // load available hours
  hoursLoad({ date, dailySchedules });

  // load schedules
  schedulesShow({ dailySchedules });
}
