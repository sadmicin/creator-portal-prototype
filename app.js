const data = window.APP_DATA;
const $ = id => document.getElementById(id);
const fmt = n => Number(n || 0).toLocaleString();

function setTab(tab){
  document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active', b.dataset.tab===tab));
  document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('active', p.id===tab));
}
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.tab)));

$('period').textContent = `${data.summary.dataPeriod} • ${data.summary.creatorCount} creators`;
$('updated').textContent = 'Real export data';

const select = $('creatorSelect');
data.creators.slice(0,80).forEach((c,i)=>{
  const o=document.createElement('option');
  o.value=i; o.textContent=`@${c.username} • ${fmt(c.diamonds)} 💎 • Tier ${c.tier}`;
  select.appendChild(o);
});
select.addEventListener('change',()=>renderCreator(data.creators[select.value]));

function renderCreator(c){
  $('username').textContent = '@' + c.username;
  $('tierBadge').textContent = `⭐ Tier ${c.tier}`;
  $('diamonds').textContent = fmt(c.diamonds);
  $('progressLabel').textContent = `${c.progress}% through Tier ${c.tier}`;
  $('nextGoal').textContent = c.toNext ? `${fmt(c.toNext)} 💎 to Tier ${c.tier+1}` : 'Top tier';
  $('barFill').style.width = Math.max(6, Math.min(100,c.progress)) + '%';
  $('payout').textContent = fmt(c.payoutDiamonds);
  $('rateText').textContent = c.maintained ? `Unlocked rate: ${c.currentRate}%` : `Base only: ${c.currentRate}%`;
  $('base').textContent = fmt(c.baseDiamonds) + ' 💎';
  $('bonus').textContent = fmt(c.bonusDiamonds) + ' 💎';
  $('lastDiamonds').textContent = fmt(c.lastMonthDiamonds);
  $('lastTier').textContent = `Tier ${c.lastTier} • ${c.lastRate}% payout`;
  $('lastPayout').textContent = fmt(c.lastPayoutDiamonds) + ' 💎';
  $('liveDays').textContent = c.validLiveDays;
  $('streams').textContent = c.streams;
  $('followers').textContent = fmt(c.newFollowers);
  if(c.maintained){
    $('calloutTitle').textContent = 'Bonus unlocked 🔥';
    $('calloutBody').textContent = `You are at Tier ${c.tier}. Push ${fmt(c.toNext)} more diamonds to chase the next tier.`;
  } else {
    const recover = Math.max(0, tierMin(c.lastTier) - c.diamonds);
    $('calloutTitle').textContent = 'Recover your bonus';
    $('calloutBody').textContent = `Last month you were Tier ${c.lastTier}. Earn ${fmt(recover)} more diamonds to recover that tier.`;
  }
}
function tierMin(t){return {1:0,2:100000,3:200000,4:300000,5:500000,6:1000000,7:1600000,8:3000000,9:5000000,10:8000000}[t]||0}

function renderTeams(){
  $('totalDiamonds').textContent = fmt(data.summary.totalDiamonds);
  $('creatorCount').textContent = fmt(data.summary.creatorCount);
  $('totalPayout').textContent = fmt(data.summary.totalPayoutDiamonds) + ' 💎';
  const wrap=$('teamList'); wrap.innerHTML='';
  data.teams.forEach((t,i)=>{
    const row=document.createElement('div'); row.className='row';
    row.innerHTML=`<div class="rank">${i+1}</div><div><strong>${t.name}</strong><span>${t.creators} creators • top: @${t.topCreator?.username||'n/a'} • ${t.maintained} maintained/gained</span></div><div class="metric">${fmt(t.diamonds)} 💎</div>`;
    wrap.appendChild(row);
  });
  const cl=$('creatorList'); cl.innerHTML='';
  data.creators.slice(0,12).forEach((c,i)=>{
    const row=document.createElement('div'); row.className='row';
    row.innerHTML=`<div class="rank">${i+1}</div><div><strong>@${c.username}</strong><span>${c.group} • Tier ${c.tier} • ${c.currentRate}% payout</span></div><div class="metric">${fmt(c.diamonds)} 💎</div>`;
    cl.appendChild(row);
  });
}
renderCreator(data.creators[0]);
renderTeams();
