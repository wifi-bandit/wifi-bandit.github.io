const menu = document.querySelector('.menu');
const navigation = document.querySelector('nav');

const productPhoto = document.querySelector('#product-photo');
const thumbnails = document.querySelectorAll('.thumbnails a');
for (const link of thumbnails) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    for (const thumb of thumbnails) thumb.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'true');
    productPhoto.alt = link.querySelector('img').alt;
    productPhoto.src = link.href;
  });
}

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

// A small projection of the survey schema, shared by both previews.
const survey = {
  aps: [
    {essid: 'Rooftop', bssid: '02:00:00:00:00:01', channel: 6, signal: -51},
    {essid: 'Rooftop', bssid: '02:00:00:00:00:02', channel: 36, signal: -63},
  ],
};
const sample = JSON.stringify(survey, null, 2);
const output = document.querySelector('#output');
for (const token of sample.split(/("[^"]*"|-?\d+)/g)) {
  const part = document.createElement('span');
  if (token.startsWith('"')) part.className = 'string';
  if (/^-?\d/.test(token)) part.className = 'number';
  part.textContent = token;
  output.append(part);
}
for (const ap of survey.aps) {
  const row = document.querySelector('#panel tbody').insertRow();
  for (const value of [ap.bssid, ap.channel, ap.signal + ' dBm']) {
    row.insertCell().textContent = value;
  }
}

const copy = document.querySelector('#copy');
const statusText = document.querySelector('#status');
const caption = document.querySelector('#caption');
const cliCaption = caption.innerHTML;
const buttons = document.querySelectorAll('[data-view]');
function showView(view) {
  const panel = view === 'panel';
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.view === view));
  }
  document.querySelector('#panel').hidden = !panel;
  document.querySelector('#cli').hidden = panel;
  document.querySelector('#filename').textContent = panel ? 'WiFiBandit' : 'survey.json';
  document.querySelector('#format').textContent = panel ? 'Simplified panel view' : 'Selected JSON fields';
  caption.innerHTML = panel
    ? 'The panel groups both radios under <code>Rooftop</code>. Each keeps its own channel and signal reading.'
    : cliCaption;
  copy.hidden = panel;
  statusText.textContent = '';
}
for (const button of buttons) {
  button.addEventListener('click', () => showView(button.dataset.view));
}
document.querySelector('.primary').addEventListener('click', () => showView('cli'));

let resetStatus;
copy.addEventListener('click', async () => {
  clearTimeout(resetStatus);
  try {
    await navigator.clipboard.writeText(sample);
    statusText.textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(output);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    statusText.textContent = 'Selected';
  }
  resetStatus = setTimeout(() => { statusText.textContent = ''; }, 2000);
});
