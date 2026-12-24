const budgets = {
  500: { rows: [[2.88, .2692], [13.65, .2689], [10.45, .2645], [10.45, .2644]],
    note: 'At $500, maximizing solves per dollar closed the most nodes. The two priority rules were nearly identical on prediction and tied on new solves.' },
  1000: { rows: [[5.43, .2612], [17.83, .2663], [14.90, .2571], [15.78, .2549]],
    note: 'At $1,000, refitted priority closed about two fewer nodes than solve-only and had the lowest prediction loss of these four rules.' },
  2000: { rows: [[9.58, .2488], [19.33, .2623], [17.88, .2452], [18.75, .2419]],
    note: document.querySelector('#trade').textContent }
};
const options = document.querySelectorAll('[data-budget]');
for (const option of options) {
  option.addEventListener('click', () => {
    const { rows, note } = budgets[option.dataset.budget];
    options.forEach(b => b.setAttribute('aria-pressed', b === option));
    document.querySelectorAll('#replay tbody tr').forEach((row, i) => {
      row.cells[1].textContent = rows[i][0].toFixed(2);
      row.cells[2].textContent = rows[i][1].toFixed(4);
    });
    document.querySelector('#trade').textContent = note;
    document.querySelector('#amount').textContent = option.textContent;
  });
}
document.querySelector('.budget').hidden = false;
const links = [...document.querySelectorAll('nav a')];
function updateSection() {
  let index = links.findLastIndex(a => document.querySelector(a.hash).getBoundingClientRect().top < 105);
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) index = links.length - 1;
  links.forEach((a, i) => {
    if (i === index) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateSection, {passive: true});
updateSection();
