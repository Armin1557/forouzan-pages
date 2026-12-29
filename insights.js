(()=>{
try{
 const q=new URLSearchParams(location.search)
 if(location.origin!=='https://forouzanwork.ir'||top!==self||window.__portfolioPreview||['preview','test','debug'].some(k=>q.has(k))||navigator.doNotTrack==='1'||navigator.globalPrivacyControl)return
 const button=document.getElementById('fw-privacy'),fa=document.documentElement.lang==='fa'
 const off=()=>localStorage.getItem('fw-off')==='1'
 button.textContent=off()?(fa?'فعال کردن آمار':'Enable analytics'):(fa?'غیرفعال کردن آمار':'Disable analytics')
 button.onclick=()=>{localStorage.setItem('fw-off',off()?'0':'1');location.reload()}
 if(off())return
 let ref=document.referrer?new URL(document.referrer).hostname:''
 const src=!ref||ref===location.hostname?'direct':/^(www\.)?google\.(com|[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/.test(ref)?'google':'link'
 const uuid=()=>crypto.randomUUID(),page=location.pathname,session=()=>JSON.parse(sessionStorage.getItem('fw-s')||'null')
 let ss=session(),last=Date.now(),tick=last,id=uuid(),v=[0,0,0,0,0,0,0,0],ms=0,prev=''
 function send(extra={}){
 if(off())return
 let now=Date.now()
 if(!ss||now-ss.t>1800000){
 ss={s:uuid(),src,t:now};id=uuid();v=[0,0,0,0,0,0,0,0];ms=0
 }
 ss.t=Math.max(ss.t,last);sessionStorage.setItem('fw-s',JSON.stringify(ss))
 v[0]=Math.floor(ms/1000)
 v[1]=Math.max(v[1],Math.min(100,Math.round(100*(scrollY+innerHeight)/document.documentElement.scrollHeight)))
 let body=JSON.stringify({id,s:ss.s,page,src:ss.src,v,...extra})
 if(body===prev)return
 prev=body
 fetch('https://forouzan-insights.instagraamiran1.workers.dev/event',{method:'POST',body,keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{prev=''})
 }
 function count(){
 let now=Date.now()
 if(!document.hidden&&document.hasFocus()&&(now-last<30000||document.querySelector('video:not([paused])')&&Array.from(document.querySelectorAll('video')).some(m=>!m.paused&&!m.ended))){ms+=Math.min(1500,now-tick);if(now-last>=30000)last=now}
 tick=now
 }
 function touch(){last=Date.now();if(!ss||last-ss.t>1800000)send()}
 for(let k of ['pointerdown','keydown','scroll','focus'])addEventListener(k,touch,{passive:true})
 document.addEventListener('click',e=>{
 if(!e.isTrusted||e.target.closest('#fw-privacy'))return
 touch();v[2]++
 const card=e.target.closest('.social-card')
 if(card)['linkedin','instagram','telegram','whatsapp'].forEach((k,i)=>{if(card.classList.contains('social-'+k))v[i+4]++})
 send()
 },true)
 addEventListener('fw-delivered',()=>{touch();v[3]++;send()})
 let started=new WeakSet()
 document.addEventListener('playing',({target:m})=>{
 const project=m.closest('[data-project-id]')?.dataset.projectId||window.__portfolioData?.projects.find(p=>p.media===m.dataset.stream)?.id
 if(!project||started.has(m)||!m.dataset.stream)return
 started.add(m);touch();send({play:uuid(),project})
 },true)
 document.addEventListener('ended',e=>started.delete(e.target),true)
 setInterval(count,1000)
 setInterval(()=>{if(!document.hidden&&Date.now()-ss.t<1800000)send()},20000)
 const flush=()=>{if(Date.now()-ss.t<1800000)send()}
 addEventListener('pagehide',flush);document.addEventListener('visibilitychange',flush)
 send()
}catch{}
})()

