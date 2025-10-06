import dayjs from 'dayjs';
import { openingHours } from '../../utils/opening-hours.js';

const hours = document.querySelector('#hours');

export function hoursLoad({ date }) {
  // load hours and availability
  const opening = openingHours.map((hour) => {
    const [scheduleHour] = hour.split(':');

    const isHourPast = dayjs(date).add(scheduleHour, 'hour').isAfter(dayjs());
    const hourAvailability = {
      hour,
      available: isHourPast,
    };

    console.log(hourAvailability);

    return hourAvailability;
  });

  opening.forEach(({ hour, available }) => {
    // <li data-period="morning" value="09:00" class="hour hour-available">09:00</li>
    const li = document.createElement('li');

    li.classList.add('hour', available ? 'hour-available' : 'hour-unavailable');
    li.textContent = hour;

    li.setAttribute('data-period', 'morning');
    li.setAttribute('value', hour);

    console.log(li);

    hours.append(li);
  });
}
