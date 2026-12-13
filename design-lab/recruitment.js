/* Design-lab applicant intake. This STATIC preview does not upload or store anything.
   The visitor must send their prepared message using their own email app. */
(()=>{"use strict";
const form=document.querySelector('[data-specialist-application]');
if(!form)return;
const lang=document.documentElement.lang==='ar'?'ar':'en';
const menu=document.querySelector('.menu'),nav=document.querySelector('.nav');
if(menu&&nav){menu.addEventListener('click',()=>{const active=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(active))});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}})}
let emailBody='';
form.addEventListener('submit',ev=>{
 ev.preventDefault();
 if(!form.reportValidity())return;
 const d=new FormData(form);
 const f=(key)=>String(d.get(key)||'').trim().replace(/[\r\n]+/g,' ');
 const consent=d.get('consent')==='on';
 if(!consent)return;
 emailBody=[
 'Independent Specialist Application — Digi Growth',
 '',
 'Name: '+f('name'),
 'Professional email: '+f('email'),
 'Current country / time zone: '+f('location'),
 'Languages: '+f('languages'),
 'Primary expertise: '+f('specialty'),
 'Experience: '+f('experience'),
 'Portfolio / LinkedIn URL: '+f('portfolio'),
 'Current availability: '+f('availability'),
 '',
 'Relevant projects and contribution:',
 String(d.get('projects')||'').trim(),
 '',
 'I have chosen to send this application and agree to Digi Growth using this information to review and respond to my application.',
 '',
 'Note: application does not guarantee acceptance or future work.'
 ].join('\n');
 const subject='Digi Growth — Independent Specialist Application';
 const href='mailto:slimtr37@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(emailBody);
 const fallback=document.getElementById('application-fallback'),fallbackLink=document.getElementById('application-mailto');
 if(fallback&&fallbackLink){fallback.hidden=false;fallbackLink.href=href;}
 // This opens a draft, NOT an automatic submission or a stored application.
 window.location.href=href;
});
document.getElementById('copy-application')?.addEventListener('click',async function(){
 try{await navigator.clipboard.writeText(emailBody);this.textContent=lang==='ar'?'تم النسخ':'Copied';}
 catch{this.textContent=lang==='ar'?'استخدم رابط البريد':'Use the email link';}
});
})();