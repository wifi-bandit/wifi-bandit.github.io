const filters = document.querySelector('.switch');
const rows = document.querySelectorAll('.chip-table tbody tr');
filters.hidden = false;
for (const button of filters.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    const bus = button.dataset.filter;
    filters.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    for (const row of rows) {
      row.hidden = bus !== 'all' && row.dataset.bus !== bus;
    }
  });
}
