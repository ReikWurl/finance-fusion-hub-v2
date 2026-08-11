function moneyKES(value){return new Intl.NumberFormat('en-KE',{style:'currency',currency:'KES',maximumFractionDigits:0}).format(value);}
function calculateInsurance(){
  const value=Number(document.getElementById('vehicleValue')?.value||0);
  const rate=Number(document.getElementById('coverType')?.value||0);
  const use=Number(document.getElementById('vehicleUse')?.value||1);
  const age=Number(document.getElementById('driverAge')?.value||1);
  const region=Number(document.getElementById('region')?.value||1);
  const result=document.getElementById('result');
  if(!result)return;
  if(!value||value<=0){result.className='quote-result';result.innerHTML='<p>Please enter a valid vehicle value.</p>';return;}
  const extras=(document.getElementById('windscreen')?.checked?3000:0)+(document.getElementById('radio')?.checked?1500:0)+(document.getElementById('excess')?.checked?2500:0)+(document.getElementById('political')?.checked?4000:0)+(document.getElementById('courtesy')?.checked?5000:0);
  const base=value*rate;
  const premium=Math.max(base*use*age*region+extras, rate>0.02?5000:2500);
  result.className='quote-result success';
  result.innerHTML=`<h3>Estimated Annual Premium</h3><p><strong>${moneyKES(premium)}</strong></p><p>Base premium: ${moneyKES(base)} &nbsp;|&nbsp; Optional benefits: ${moneyKES(extras)}</p><small>This is an indicative estimate only. Final pricing is subject to insurer underwriting, vehicle inspection and applicable taxes/charges.</small>`;
}
