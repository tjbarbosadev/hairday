import dayjs from 'dayjs';

// select period

const periodMorning = document.querySelector('#period-morning');
const periodAfternoon = document.querySelector('#period-afternoon');
const periodNight = document.querySelector('#period-night');

export function schedulesShow({ dailySchedules }) {
  try {
    // clear schedules list
    periodMorning.innerHTML = '';
    periodAfternoon.innerHTML = '';
    periodNight.innerHTML = '';

    dailySchedules.forEach((schedule) => {
      const li = document.createElement('li');
      const time = document.createElement('strong');
      const name = document.createElement('span');

      // add schedule id
      li.setAttribute('data-id', schedule.id);
      time.textContent = dayjs(schedule.when).format('HH:mm');
      name.textContent = schedule.name;

      const cancelIcon = document.createElement('img');
      cancelIcon.setAttribute('src', './src/assets/cancel.svg');
      cancelIcon.setAttribute('alt', 'Cancelar');
      cancelIcon.classList.add('cancel-icon');

      li.append(time, name, cancelIcon);

      const hour = dayjs(schedule.when).hour();

      console.log(hour);

      if (hour <= 12) {
        periodMorning.append(li);
      } else if (hour <= 18) {
        periodAfternoon.append(li);
      } else {
        periodNight.append(li);
      }
    });
  } catch (error) {
    console.log(error);
  }
}
