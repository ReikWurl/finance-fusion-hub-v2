document.addEventListener('DOMContentLoaded',()=>{
 const form=document.getElementById('contactForm'); if(!form)return;
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  const client=window.financeFusionSupabase || (window.supabase?window.supabase.createClient('https://eovgrxhrhqqynjnazwkr.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVvdmdyeGhyaHFxeW5qbmF6d2tyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYwNTU2MDIsImV4cCI6MjEwMTYzMTYwMn0.t5aV-sz3631Jr11fq9Cp-UyxWFT--oSdMq6vDgOdooU'):null);
  const btn=form.querySelector('button[type="submit"]'), old=btn?.innerHTML;
  if(!client){show('error','Messaging is temporarily unavailable. Please call us.');return;}
  const payload={full_name:document.getElementById('name')?.value.trim(),email:document.getElementById('email')?.value.trim(),phone:document.getElementById('phone')?.value.trim()||null,subject:document.getElementById('subject')?.value||null,message:document.getElementById('message')?.value.trim()};
  if(!payload.full_name||!payload.email||!payload.message){show('error','Please complete your name, email and message.');return;}
  if(btn){btn.disabled=true;btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Sending...';}
  try{const {error}=await client.from('contact_messages').insert([payload]);if(error)throw error;form.reset();const success=document.getElementById('contactSuccess');if(success)success.classList.add('show');show('success','Your message has been received. We will contact you shortly.');}catch(err){console.error(err);show('error','We could not send your message. Please try again.');}finally{if(btn){btn.disabled=false;btn.innerHTML=old;}}
  function show(type,msg){let box=form.querySelector('.form-message');if(!box){box=document.createElement('div');form.appendChild(box);}box.className=`form-message ${type}`;box.textContent=msg;}
 });
});
