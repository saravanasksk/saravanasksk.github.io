const header = document.querySelector('.site-header');
const nav = document.querySelector('#nav');
const toggle = document.querySelector('.menu-toggle');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  nav.classList.toggle('open', open);
}

toggle.hidden = false;
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target) && nav.classList.contains('open')) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

function updateNavigation() {
  header.classList.toggle('scrolled', window.scrollY > 5);
  const line = header.offsetHeight + Math.min(160, window.innerHeight * .25);
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  const current = atBottom ? links.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= line);
  links.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', updateNavigation, {passive: true});
window.addEventListener('resize', updateNavigation);
window.addEventListener('pageshow', updateNavigation);
updateNavigation();

document.querySelectorAll('.project').forEach(project => {
  const dialog = project.querySelector('dialog');
  const open = project.querySelector('[aria-haspopup]');
  if (!('commandForElement' in open)) {
    open.addEventListener('click', () => dialog.showModal());
    dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  }
  dialog.addEventListener('close', () => { dialog.scrollTop = 0; });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
});

const clock = document.querySelector('#clock');
const chennai = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata'
});
function showTime() {
  clock.textContent = chennai.format(new Date()) + ' IST';
}
showTime();
setInterval(showTime, 10000);
document.querySelector('#year').textContent = new Date().getFullYear();

const copy = document.querySelector('.copy');
const statusText = document.querySelector('.email [role="status"]');
let clearMessage;
if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const address = document.querySelector('.email a');
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      statusText.textContent = 'Email copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      statusText.textContent = 'Email selected. Copy it with your device’s copy command.';
    }
    clearTimeout(clearMessage);
    clearMessage = setTimeout(() => { statusText.textContent = ''; }, 3000);
  });
}
