/* 부강 점심지도 서비스 워커: 휴대폰 푸시 알림 받기·눌렀을 때 앱 열기만 함 (화면 캐시는 하지 않음 → 항상 최신 화면) */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));

self.addEventListener('push',e=>{
 let d={};try{d=e.data?e.data.json():{}}catch(_){d={body:e.data&&e.data.text()}}
 const title=d.title||'부강 점심지도';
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
