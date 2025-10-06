import { scheduleCancel } from '../../services/schedule-cancel';
import { schedulesDay } from './load';

const periods = document.querySelectorAll('.period');
console.log(periods);

periods.forEach((period) => {
  period.addEventListener('click', async (e) => {
    //
    if (e.target.classList.contains('cancel-icon')) {
      const { id } = event.target.closest('li').dataset;

      if (id) {
        const isConfirm = confirm('Tem certeza que deseja cancelar?');

        if (isConfirm) {
          await scheduleCancel({ id });
          schedulesDay();
        }
      }
    }
  });
});
