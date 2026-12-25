'use strict';
const el = id => document.getElementById(id);
const periods = {day:1,month:30,annual:365,five:1825};
function update() {
  const fields = ['price','pack','daily','target'].map(el);
  const [price, pack, daily, target] = fields.map(field => field.valueAsNumber);
  const error = fields.some(field => !field.validity.valid || !Number.isFinite(field.valueAsNumber))
    ? 'Check each field. Use a positive pack price and a whole number of cigarettes per pack.'
    : target > daily ? 'Your target must be at or below your current daily count.' : '';
  const fmt = new Intl.NumberFormat('en-US', {style:'currency', currency:el('currency').value, minimumFractionDigits:2, maximumFractionDigits:2});
  for (const [key, days] of Object.entries(periods)) {
    el(key).textContent = error ? '—' : fmt.format((daily-target)*price*days/pack);
  }
  el('note').textContent = error || (daily===target ? 'No change in spending.' : 'Estimated cost avoided at your target');
  el('copy').disabled = Boolean(error);
  el('status').textContent = '';
}
document.addEventListener('input',update);
el('copy').addEventListener('click',async () => {
  const summary = 'Estimated savings ('+el('currency').value+') • 30 days '+el('month').textContent+' • 1 year '+el('annual').textContent+' • 5 years '+el('five').textContent+' — https://decrave.net/tools/quit-smoking-savings-calculator/';
  try {
    await navigator.clipboard.writeText(summary);
    el('status').textContent = 'Copied. Paste it wherever you like.';
  } catch {
    el('status').textContent = summary;
    el('status').style.overflowWrap = 'anywhere';
  }
});
update();
