/* 부강면 서비스 워커
 - 휴대폰 푸시 알림 받기·눌렀을 때 앱 열기
 - 앱 화면(index.html)은 항상 인터넷에서 새로 받고(→ 늘 최신), 받은 사본을 하나 보관해 둠.
   GitHub Pages는 파일마다 '10분 동안 다시 묻지 말고 저장본 써도 됨'(max-age=600)을 붙여 보내서, 그냥 받으면
   배포 직후 10분 동안 예전 화면이 열릴 수 있음 → 앱 화면은 cache:'no-cache'로 서버에 꼭 물어봄
   (안 바뀌었으면 304라 거의 데이터 안 씀). 같은 이유로 navigation preload(저장본을 쓸 수 있음)는 끔.
 - 이미 열어 둔 화면의 '새 버전이 있어요' 안내는 index.html이 직접 확인함 (updCheck).
   인터넷이 끊겼을 때만 보관한 화면을 보여 주고, 그것도 없으면 '인터넷 연결 없음' 안내.
 - 지도·가게 데이터·사진 등 다른 요청은 건드리지 않음 (브라우저가 평소처럼 처리) */
const SHELL='lm-shell-v3';
const SHELL_FILES=['./','manifest.webmanifest','icons/icon-192.png','icons/logo.svg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(SHELL).then(c=>c.addAll(SHELL_FILES.map(f=>new Request(f,{cache:'reload'})))).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(Promise.all([
 caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('lm-')&&k!==SHELL).map(k=>caches.delete(k)))),
 self.registration.navigationPreload?self.registration.navigationPreload.disable().catch(()=>{}):0
]).then(()=>self.clients.claim())));

const OFFLINE=`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#ff4208"><title>부강면</title>
<style>html,body{height:100%;margin:0}body{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px;background:#fbf1df;color:#16171a;font:15px/1.5 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;text-align:center}
img{width:72px;height:72px;border-radius:18px}b{font-size:18px}p{margin:0;color:#6c6e75}button{margin-top:8px;height:46px;padding:0 22px;border:0;border-radius:14px;background:#ff4208;color:#fff;font:inherit;font-weight:800}</style></head>
<body><b>인터넷에 연결되어 있지 않아요</b><p>연결되면 다시 시도해 주세요.</p><button onclick="location.reload()">다시 시도</button></body></html>`;

self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||r.mode!=='navigate')return;
 const u=new URL(r.url);if(u.origin!==location.origin)return;
 /* 예전 서비스 워커가 켜 둔 preload가 남아 있으면 조용히 버림 */
 if(e.preloadResponse)e.waitUntil(e.preloadResponse.catch(()=>{}));
 let req=r;try{req=new Request(r,{cache:'no-cache'})}catch(_){}
 e.respondWith((async()=>{
  try{
   const res=await fetch(req);
   if(res&&res.ok&&u.pathname===new URL('./',self.registration.scope).pathname){const c=res.clone();caches.open(SHELL).then(ca=>ca.put('./',c)).catch(()=>{})}
   return res;
  }catch(err){
   const c=await caches.match('./',{cacheName:SHELL});
   return c||new Response(OFFLINE,{status:503,headers:{'content-type':'text/html; charset=utf-8'}});
  }
 })());
});

self.addEventListener('push',e=>{
 let d={};try{d=e.data?e.data.json():{}}catch(_){d={body:e.data&&e.data.text()}}
 const title=d.title||'부강면';
 const jobs=[self.registration.showNotification(title,{
  body:d.body||'새 알림이 있어요',
  icon:'icons/icon-192.png',badge:'icons/badge-96.png',
  tag:d.tag||undefined,renotify:!!d.tag,
  data:{url:d.url||'./#/notifs'}
 })];
 /* 홈 화면 아이콘 숫자 (지원하는 기기만) */
 if(typeof d.badge==='number'&&self.navigator&&self.navigator.setAppBadge)jobs.push(self.navigator.setAppBadge(d.badge).catch(()=>{}));
 e.waitUntil(Promise.all(jobs));
});

self.addEventListener('notificationclick',e=>{
 e.notification.close();
 const url=new URL((e.notification.data&&e.notification.data.url)||'./#/notifs',self.registration.scope).href;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  for(const c of list){if(c.url.startsWith(self.registration.scope)&&'focus' in c){c.postMessage({t:'open',url});return c.focus()}}
  return self.clients.openWindow(url);
 }));
});
