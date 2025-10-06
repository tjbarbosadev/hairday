import dayjs from 'dayjs';

const form = document.querySelector('form');
const selectedDate = document.getElementById('date');

// actual date and min date
const actualDate = dayjs().format('YYYY-MM-DD');
selectedDate.value = actualDate;
selectedDate.min = actualDate;

form.onsubmit = (e) => {
  e.preventDefault();
  console.log(e);
};
