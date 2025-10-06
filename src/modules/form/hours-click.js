export function hoursClick() {
  const hours = document.querySelectorAll('.hour-available');
  hours.forEach((available) => {
    available.addEventListener('click', (selected) => {
      // remove all selected
      hours.forEach((hour) => {
        hour.classList.remove('hour-selected');
      });

      // add class to hour chosen
      selected.target.classList.add('hour-selected');
    });
  });
}
