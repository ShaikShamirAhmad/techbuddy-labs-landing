const root = document.documentElement;
const theme = document.querySelector('#theme');
const themePath = document.querySelector('#theme-path');
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');
const receipt = document.querySelector('#download');
const clearBtn = document.querySelector('#clear');
const storageKey = 'techbuddy-test-inquiry';
let lastInquiry = null;
const remote = location.hostname.endsWith('.netlify.app');

function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  themePath.setAttribute('d', dark ? 'M12 4V2m0 20v-2M4 12H2m20 0h-2M6.3 6.3 4.9 4.9m14.2 14.2 1.4 1.4m0-15.6-1.4 1.4M6.3 17.7l-1.4 1.4M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z' : 'M20.8 14.4A9 9 0 0 1 9.6 3.2 9 9 0 1 0 20.8 14.4Z');
}
syncTheme();
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('tb-theme', root.dataset.theme); } catch {}
  syncTheme();
});
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu'); }
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown', e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
window.matchMedia('(min-width: 721px)').addEventListener('change',closeMenu);
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{form.elements.service.value=link.dataset.service;}));

if (remote) document.querySelector('#form-hint').textContent = 'Submit fictional details to the demo form endpoint. No message is sent to the real company.';
try { lastInquiry = JSON.parse(sessionStorage.getItem(storageKey)||'null'); } catch {}
function setActions(){receipt.hidden=!lastInquiry;clearBtn.hidden=!lastInquiry;}
setActions();
function showStatus(message,error=false) { status.textContent=message; status.classList.toggle('error',error); }
form.addEventListener('submit',async event=>{
  event.preventDefault();
  const data = new FormData(form);
  if (String(data.get('bot-field')).trim()) return;
  if (!form.reportValidity()) return;
  const details = {name:String(data.get('name')).trim(),email:String(data.get('email')).trim(),service:String(data.get('service')),message:String(data.get('message')).trim()};
  if(!details.name||details.message.length<10){showStatus('Enter your name and at least 10 characters about the project.',true);return;}
  const submit = form.querySelector('[type="submit"]');
  submit.disabled=true;
  submit.textContent='Submitting…';
  const inquiry = {...details, reference: 'TB-'+crypto.randomUUID().slice(0,8).toUpperCase(), submittedAt:new Date().toISOString(), delivery:remote?'Demo endpoint':'Browser session only'};
  try {
    if (remote) {
      const response=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(data)});
      if(!response.ok)throw Error('Submission failed');
    }
    lastInquiry=inquiry;
    try{sessionStorage.setItem(storageKey,JSON.stringify(inquiry));}catch{}
    showStatus(remote?'Demo inquiry received. Reference: '+inquiry.reference:'Demo inquiry saved in this browser session. No email was sent. Reference: '+inquiry.reference);
    form.reset();setActions();status.focus();
  } catch {showStatus('The demo endpoint could not receive your inquiry. Please try again.',true);}
  finally {submit.disabled=false;submit.textContent='Submit inquiry';}
});
receipt.addEventListener('click',()=>{
  if(!lastInquiry)return;
  const blob=new Blob([JSON.stringify(lastInquiry,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download='techbuddy-inquiry-'+lastInquiry.reference+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
clearBtn.addEventListener('click',()=>{lastInquiry=null;try{sessionStorage.removeItem(storageKey);}catch{}setActions();showStatus('Saved inquiry cleared from this browser session.');status.focus();});
