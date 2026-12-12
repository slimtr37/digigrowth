/* Digi Growth · evidence explorer. All values are hypothetical indexed scores,
   not real outcomes, conversion metrics, measured statistics or client cases. */
(()=>{'use strict';
 const root=document.querySelector('.dg-evidence');
 if(!root)return;
 const business={
  a:{scores:[32,24,18],constraint:'01',title:'The first obstacle is being discovered.',
  explanation:'If too few relevant people discover the business, polishing the booking interface alone is unlikely to solve the underlying visibility constraint.',
  response:'Start with market demand, search visibility and positioning.',
  details:'Investigate the audience, channel relevance and local competition. Choose communication and visibility work only after validating what matters.'},
  b:{scores:[88,73,21],constraint:'03',title:'Discovery is working. The booking decision is not.',
  explanation:'If people are finding and exploring the business but not booking, buying more traffic may amplify the same friction instead of fixing it.',
  response:'Start with offer clarity, booking usability and trust signals.',
  details:'Interview customers, inspect the decision journey and test checkout friction. Prioritize conversion and experience before increasing acquisition spend.'}
 };
 const buttons=[...root.querySelectorAll('[data-dg-business]')],ids=['discovery','engage','booking'];
 const read=(id)=>document.getElementById(id);
 const select=(key,focus=false)=>{
   const data=business[key];if(!data)return;
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.dgBusiness===key)));
   ids.forEach((id,i)=>{read('dg-'+id+'-value').textContent=data.scores[i]+' / 100';read('dg-'+id+'-bar').style.width=data.scores[i]+'%'});
   read('dg-bottleneck').textContent=data.constraint;
   read('dg-diagnosis').textContent=data.title;
   read('dg-explanation').textContent=data.explanation;
   read('dg-response').textContent=data.response;
   read('dg-response-detail').textContent=data.details;
   root.querySelector('.dg-signal-grid').setAttribute('aria-label','Hypothetical indexed scores out of 100 for business '+key.toUpperCase()+': discovery '+data.scores[0]+', engagement '+data.scores[1]+', completed bookings '+data.scores[2]+'. These are not conversion rates.');
   if(focus)buttons.find(b=>b.dataset.dgBusiness===key)?.focus();
 };
 buttons.forEach((btn,i)=>{
   btn.addEventListener('click',()=>select(btn.dataset.dgBusiness));
   btn.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const k=buttons[(i+(e.key==='ArrowRight'?1:buttons.length-1))%buttons.length].dataset.dgBusiness;select(k,true)}});
 });
 select('a');
})();