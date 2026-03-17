
document.querySelectorAll('.stepper').forEach(stepper => {
  const buttons = stepper.querySelectorAll('button');
  const valueEl = stepper.querySelector('span');
  if (!buttons.length || !valueEl) return;

  buttons[0].addEventListener('click', () => {
    const current = Number(valueEl.textContent || '0');
    valueEl.textContent = Math.max(0, current - 1);
  });

  buttons[1].addEventListener('click', () => {
    const current = Number(valueEl.textContent || '0');
    valueEl.textContent = current + 1;
  });
});
