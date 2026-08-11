const FFH_SUPABASE_URL='https://eovgrxhrhqqynjnazwkr.supabase.co';
const FFH_SUPABASE_ANON_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVvdmdyeGhyaHFxeW5qbmF6d2tyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYwNTU2MDIsImV4cCI6MjEwMTYzMTYwMn0.t5aV-sz3631Jr11fq9Cp-UyxWFT--oSdMq6vDgOdooU';
const ffhAuthClient=window.supabase.createClient(FFH_SUPABASE_URL,FFH_SUPABASE_ANON_KEY);
window.ffhAuthClient=ffhAuthClient;
async function requireAdmin(){
 const {data:{session}}=await ffhAuthClient.auth.getSession();
 if(!session){location.replace('login.html');return null;}
 const {data,error}=await ffhAuthClient.from('admin_users').select('role,email').eq('user_id',session.user.id).maybeSingle();
 if(error||!data){await ffhAuthClient.auth.signOut();location.replace('login.html?error=unauthorized');return null;}
 window.supabaseClient=ffhAuthClient;window.currentAdmin={...session.user,...data};return window.currentAdmin;
}
async function signOutAdmin(){await ffhAuthClient.auth.signOut();location.replace('login.html');}
document.addEventListener('DOMContentLoaded',async()=>{
 const form=document.getElementById('loginForm');
 if(form){
  const {data:{session}}=await ffhAuthClient.auth.getSession(); if(session){const {data}=await ffhAuthClient.from('admin_users').select('user_id').eq('user_id',session.user.id).maybeSingle();if(data){location.replace('consultations.html');return;}}
  form.addEventListener('submit',async e=>{e.preventDefault();const btn=form.querySelector('button'),error=document.getElementById('loginError');btn.disabled=true;btn.textContent='Signing in...';error.classList.remove('show');const {data,error:authError}=await ffhAuthClient.auth.signInWithPassword({email:document.getElementById('email').value.trim(),password:document.getElementById('password').value});if(authError){error.textContent=authError.message;error.classList.add('show');btn.disabled=false;btn.textContent='Sign In';return;}const {data:admin,error:adminError}=await ffhAuthClient.from('admin_users').select('user_id').eq('user_id',data.user.id).maybeSingle();if(adminError||!admin){await ffhAuthClient.auth.signOut();error.textContent='Your account is not authorised for the administration portal.';error.classList.add('show');btn.disabled=false;btn.textContent='Sign In';return;}location.replace('consultations.html');});
 }else{await requireAdmin();}
});
