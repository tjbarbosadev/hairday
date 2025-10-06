import dayjs from 'dayjs';
import { openingHours } from '../../utils/opening-hours.js';
import { hoursClick } from './hours-click.js';

const hours = document.querySelector('#hours');

export function hoursLoad({ date, dailySchedules }) {
  // clear hours html
  hours.innerHTML = '';

  // obtain all occupied schedules
  const unavailableHours = dailySchedules.map((schedule) =>
    dayjs(schedule.when).format('HH:mm'),
  );

  console.log(unavailableHours);

  // load hours and availability
  const opening = openingHours.map((hour) => {
    const [scheduleHour] = hour.split(':');

    const isHourPast = dayjs(date).add(scheduleHour, 'hour').isBefore(dayjs());
    const available = !unavailableHours.includes(hour) && !isHourPast;

    const hourAvailability = {
      hour,
      available,
    };

    return hourAvailability;
  });

  opening.forEach(({ hour, available }) => {
    // <li data-period="morning" value="09:00" class="hour hour-available">09:00</li>
    const li = document.createElement('li');

    li.classList.add('hour', available ? 'hour-available' : 'hour-unavailable');
    li.textContent = hour;

    li.setAttribute('data-period', 'morning');
    li.setAttribute('value', hour);

    if (hour === '9:00') hourHeaderAdd('Manhã');
    if (hour === '13:00') hourHeaderAdd('Tarde');
    if (hour === '18:00') hourHeaderAdd('Noite');

    hours.append(li);
  });

  hoursClick();
}

function hourHeaderAdd(title) {
  const header = document.createElement('li');
  header.classList.add('hour-period');
  header.textContent = title;

  hours.append(header);
}
