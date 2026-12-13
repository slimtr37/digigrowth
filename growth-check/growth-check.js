/* Digi Growth Growth Check: client-side guided preview, not an AI diagnosis.
   No data is stored or transmitted automatically. Sending opens an email draft. */
(()=>{'use strict';
 const questions=[
  {title:'What would make the biggest difference to your business?',hint:'Choose the outcome you care about most right now.',choices:[
   ['customers','Find more of the right customers'],
   ['conversion','Turn more interest into clients'],
   ['operations','Make our operations work better'],
   ['direction','Choose the right growth direction']
  ]},
  {title:'What feels most difficult right now?',hint:'There is no wrong answer. Choose the closest match.',choices:[
   ['visibility','The right people aren’t finding us'],
   ['trust','People know us but hesitate to choose us'],
   ['systems','Our team or systems are stretched'],
   ['clarity','We’re doing a lot without a clear plan']
  ]},
  {title:'Where are you in your growth journey?',hint:'This helps us make the first insight more relevant.',choices:[
   ['starting','Building or launching'],
   ['established','Established and looking to grow'],
   ['stalled','Growing, but progress has slowed'],
   ['changing','Entering a new market or direction']
  ]}
 ];
 const taxonomy={
  visibility:{title:'Your first opportunity may be easier to find than you think.',
   explanation:'If the right customers are not discovering you, adding more services or campaigns is unlikely to solve the underlying problem. Your visibility, offer and audience deserve a closer look.',
   focus:'Start by reviewing market demand, positioning and the path customers use to find you.',
   expertise:'market-research/index.html'},
  trust:{title:'More attention may not be the answer. More confidence might be.',
   explanation:'When people know a business but hesitate to enquire or buy, messaging, credibility and the customer experience may matter more than sending more traffic.',
   focus:'Start by examining your offer, trust signals and the customer decision journey.',
   expertise:'branding-communication/index.html'},
  systems:{title:'Your next growth move may start inside the business.',
   explanation:'A busy team, fragmented systems or repetitive tasks can limit growth even when demand exists. Before adding new tools, it helps to understand where work slows down.',
   focus:'Start by mapping key workflows, capacity and practical improvement opportunities.',
   expertise:'ai-solutions-automation/index.html'},
  clarity:{title:'The next step is not always doing more. It may be choosing better.',
   explanation:'When activity feels scattered, a clear view of performance, market realities and business priorities can be more useful than launching another initiative.',
   focus:'Start by connecting the business goals, current data and highest-value decisions.',
   expertise:'business-strategy-consulting/index.html'}
 };
 const secondary={
  customers:'Finding the right customers',
  conversion:'Converting interest into business',
  operations:'Improving operations and capacity',
  direction:'Choosing a growth direction'
 };
 const stageText={
  starting:'at the start of its journey',
  established:'with an established business',
  stalled:'while growth has slowed',
  changing:'while preparing for change or expansion'
 };
 const contact='slimtr37@gmail.com';
 const answers={};
 let step=0;
 const qEl=document.getElementById('questions'),res=document.getElementById('result'),
  title=document.getElementById('question-title'),hint=document.getElementById('question-hint'),
  options=document.getElementById('choices'),progress=document.getElementById('progress-bar'),
  progressText=document.getElementById('progress-text'),back=document.getElementById('back'),
  restart=document.getElementById('restart');
 function render(){
  res.hidden=true;qEl.hidden=false;
  title.textContent=questions[step].title;
  hint.textContent=questions[step].hint;
  progress.style.width=((step+1)/questions.length*100)+'%';
  progressText.textContent='Question '+(step+1)+' of '+questions.length;
  back.hidden=step===0;
  options.replaceChildren();
  for(const [value,text] of questions[step].choices){
   const b=document.createElement('button');b.type='button';b.className='choice';
   b.textContent=text;b.setAttribute('aria-pressed',String(answers[step]===value));
   b.addEventListener('click',()=>{
    answers[step]=value;
    if(step<questions.length-1){step++;render();title.focus();}
    else showResult();
   });
   options.append(b);
  }
 }
 function insight(){
  const problem=answers[1]||'clarity',primary=taxonomy[problem];
  return {...primary,goal:secondary[answers[0]]||secondary.direction,stage:stageText[answers[2]]||stageText.established,problem};
 }
 function showResult(){
  const data=insight();
  qEl.hidden=true;res.hidden=false;
  progress.style.width='100%';
  progressText.textContent='Your first insight';
  document.getElementById('result-title').textContent=data.title;
  document.getElementById('result-text').textContent=data.explanation;
  document.getElementById('result-recommendation').textContent=data.focus;
  document.getElementById('result-context').textContent='You want to focus on '+data.goal.toLowerCase()+' '+data.stage+'.';
  document.getElementById('result-expertise').href='../'+data.expertise;
  document.getElementById('result-title').focus();
 }
 back.addEventListener('click',()=>{if(step){step--;render();title.focus()}});
 restart.addEventListener('click',()=>{step=0;for(const k of Object.keys(answers))delete answers[k];document.getElementById('lead-form').reset();render();title.focus()});
 document.getElementById('lead-form').addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.currentTarget;
  if(!form.reportValidity())return;
  const fields=new FormData(form);
  const name=String(fields.get('name')||'').trim(),email=String(fields.get('email')||'').trim(),
    company=String(fields.get('company')||'').trim(),phone=String(fields.get('phone')||'').trim();
  const data=insight();
  const body=[
   'Hello Digi Growth,',
   '',
   'I completed the Growth Check and would like a personal review of my business.',
   '',
   'Name: '+name,
   'Email: '+email,
   'Company: '+(company||'Not provided'),
   'Phone: '+(phone||'Not provided'),
   '',
   'Growth objective: '+data.goal,
   'Current situation: '+data.stage,
   'Key challenge selected: '+questions[1].choices.find(x=>x[0]===answers[1])?.[1],
   '',
   'Preliminary insight shown: '+data.title,
   'Suggested starting point: '+data.focus,
   '',
   'Please get in touch about the next step.'
  ].join('\n');
  const url='mailto:'+contact+'?subject='+encodeURIComponent('Digi Growth Check — personal review request')+'&body='+encodeURIComponent(body);
  document.getElementById('email-fallback').hidden=false;
  const fallback=document.getElementById('email-fallback-link');
  fallback.href=url;
  const copy=document.getElementById('copy-request');
  copy.onclick=()=>{if(navigator.clipboard?.writeText){navigator.clipboard.writeText(body).then(()=>{copy.textContent='Copied — paste into email';}).catch(()=>{copy.textContent='Select the email link above';});}};
  // A mailto link never submits data or guarantees a message was sent.
  location.href=url;
 });
 render();
})();
