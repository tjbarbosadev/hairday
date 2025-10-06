import dayjs from 'dayjs';
import { scheduleNew } from '../../services/schedule-new';
import { schedulesDay } from '../schedules/load';

const form = document.querySelector('form');
const selectedDate = document.getElementById('date');
const clientName = document.querySelector('#client');

// actual date and min date
const actualDate = dayjs().format('YYYY-MM-DD');
selectedDate.value = actualDate;
selectedDate.min = actualDate;

form.onsubmit = async (e) => {
  e.preventDefault();

  try {
    // get client name
    const name = clientName.value.trim();
    if (!name) throw new Error('Informe o nome do client');

    // get selected hour
    const hourSelected = document.querySelector('.hour-selected');
    if (!hourSelected) throw new Error('Escolha um horário');

    //  get hour
    const [hour] = hourSelected.innerText.split(':');

    // inform hour to chosen date
    const when = dayjs(selectedDate.value).add(hour, 'hour');

    // id generator
    const id = new Date().getTime().toString();

    await scheduleNew({
      id,
      name,
      when,
    });

    // reload and clear form
    await schedulesDay();
    clientName.value = '';
  } catch (error) {
    console.log(error);
  }
};
