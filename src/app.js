'use strict';

const config = document.querySelector('#config');
const choices = [...config.querySelectorAll('input')];
const element = id => document.getElementById(id);
let phase = 'empty';
let tripped = false;
let retirement = '';
let committed = [];
let message = '';

function spend(path) {
  if (phase !== 'funded' || !committed.includes(path)) return;
  if (!isPathEligible(path, tripped)) {
    message = 'P‑521-only spend rejected. The ECC leaf was disabled in this scenario.';
  } else {
    phase = 'spent';
    message = '1 demo BTC spent using ' + spendingPaths[path] + '. Reset to try another vault.';
  }
  render();
}

const spendButtons = Object.entries(spendingPaths).map(([path, name]) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Spend with ' + name;
  button.addEventListener('click', () => spend(path));
  element('testpaths').append(button);
  return [path, button];
});

function render() {
  const funded = phase === 'funded';
  const trapped = funded && !committed.some(path => isPathEligible(path, tripped));
  config.disabled = phase !== 'empty';
  element('fund').disabled = config.disabled || !choices.some(choice => choice.checked);
  element('trip').disabled = !funded || tripped;
  element('fork').disabled = element('trip').disabled;
  for (const [path, button] of spendButtons) {
    button.hidden = !committed.includes(path);
    button.disabled = !funded;
  }
  element('simulation').classList.toggle('tripped', tripped);
  element('simulation').classList.toggle('trapped', trapped);
  element('simulation').classList.toggle('spent', phase === 'spent');
  element('balance').textContent = funded ? '1' : '0';
  element('network').textContent = tripped ? 'ECC leaf disabled · ' + retirement : 'ECC leaf enabled';
  if (phase === 'empty') {
    element('headline').textContent = 'Awaiting funding';
    element('detail').textContent = 'Fund the demo vault to compare spending before and after the ECC leaf is disabled.';
  } else if (phase === 'spent') {
    element('headline').textContent = 'Spend confirmed';
    element('detail').textContent = message;
  } else {
    element('headline').textContent = trapped ? 'Vault locked' : 'Vault spendable';
    element('detail').textContent = message || (trapped
      ? 'This vault committed to P‑521 only. It has no surviving spending path.'
      : tripped ? 'A post-quantum leaf is still available. Try spending through it.'
      : 'Trip the wire to see which spending paths survive, or try a spend now.');
  }
}

config.addEventListener('change', render);
element('fund').addEventListener('click', () => {
  committed = choices.filter(choice => choice.checked).map(choice => choice.value);
  if (!committed.length) return;
  phase = 'funded';
  render();
});
function disableEcc(reason) {
  tripped = true;
  retirement = reason;
  message = '';
  render();
}
element('trip').addEventListener('click', () => disableEcc('Tripwire'));
element('fork').addEventListener('click', () => disableEcc('Soft fork'));
element('reset').addEventListener('click', () => {
  phase = 'empty';
  tripped = false;
  committed = [];
  message = '';
  for (const choice of choices) choice.checked = choice.defaultChecked;
  render();
});
render();
