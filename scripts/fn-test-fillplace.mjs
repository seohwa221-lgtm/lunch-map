// AI 빈칸 채우기 서버 기능(fillPlace) 시험: 미리보기·하루 30번·메뉴판 사진·바로 채우기 (2026-12-21)
// Gemini는 부르지 않고 FAKE_GEMINI·FAKE_MENU에 적은 가짜 답을 씀(에뮬레이터에서만, 비용 없음). 실제 가게 데이터도 안 건드림.
// 실행 (저장소 맨 위 폴더에서, functions/ 에 npm ci 한 뒤):
//   FAKE_GEMINI='{"hours":"11:00~21:00, 일 휴무","menu":"모름","parking":"모름","price":"1만원대","rinfo":"전화 예약","reserve":true}' \
//   FAKE_MENU='{"items":[{"n":"순두부찌개","p":9000},{"n":"제육볶음","p":11000},{"n":"김치찌개","p":9500}]}' \
//   npx firebase emulators:exec --only auth,firestore,functions --project demo-fn 'node scripts/fn-test-fillplace.mjs'
const P='demo-fn',FS=`http://127.0.0.1:8080/v1/projects/${P}/databases/(default)/documents`,AU='http://127.0.0.1:9099',FN=`http://127.0.0.1:5001/${P}/asia-northeast3/fillPlace`;
const O={Authorization:'Bearer owner','Content-Type':'application/json'};
const enc=v=>typeof v==='string'?{stringValue:v}:typeof v==='number'?{integerValue:String(v)}:{nullValue:null};
const put=(path,o)=>fetch(`${FS}/${path}`,{method:'PATCH',headers:O,body:JSON.stringify({fields:Object.fromEntries(Object.entries(o).map(([k,v])=>[k,enc(v)]))})});
const get=path=>fetch(`${FS}/${path}`,{headers:O}).then(r=>r.json());
async function user(uid){await fetch(`${AU}/identitytoolkit.googleapis.com/v1/projects/${P}/accounts`,{method:'POST',headers:O,body:JSON.stringify({localId:uid,email:uid.toLowerCase()+'@x.com',password:'pw123456',emailVerified:true})});
 const r=await fetch(`${AU}/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=fake`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:uid.toLowerCase()+'@x.com',password:'pw123456',returnSecureToken:true})});return (await r.json()).idToken}
const call=(tk,data)=>fetch(FN,{method:'POST',headers:{'Content-Type':'application/json',...(tk?{Authorization:'Bearer '+tk}:{})},body:JSON.stringify({data})}).then(async r=>({s:r.status,j:await r.json()}));
await put('users/u_a',{co:'aumovio'});await put('users/u_b',{co:'ahnlab'});
await put('places/p1',{co:'aumovio',menu:'사람이 적은 메뉴'});
const A=await user('u_a'),B=await user('u_b'),C=await user('u_c');
let f=0;const ok=(n,c)=>{console.log(c?'PASS':'FAIL',n);if(!c)f++};
// 미리보기
let r=await call(null,{preview:true,name:'국밥'});ok('preview no login ✗',r.s===401);
r=await call(C,{preview:true,name:'국밥'});ok('preview no company ✗',r.j.error&&r.j.error.status==='PERMISSION_DENIED');
r=await call(A,{preview:true,name:''});ok('preview no name ✗',r.j.error&&r.j.error.status==='INVALID_ARGUMENT');
r=await call(B,{preview:true,name:'국밥',addr:'세종시'});const v=r.j.result&&r.j.result.vals;ok('preview vals '+JSON.stringify(r.j),v&&v.hours==='11:00~21:00, 일 휴무'&&v.price==='1인 1만원대'&&v.rinfo==='전화 예약'&&v.reserve===true&&!v.parking);
ok('preview writes no place',!(await get('places/p1')).fields.hours);
const u=(await get('aiuse/u_b')).fields;ok('quota counted',u&&u.n.integerValue==='1');ok('left shown',v&&r.j.result.left===29);
const day=new Date(Date.now()+9*3600*1000).toISOString().slice(0,10);await put('aiuse/u_b',{d:day,n:30});
r=await call(B,{preview:true,name:'국밥'});ok('quota over ✗',r.j.error&&r.j.error.status==='RESOURCE_EXHAUSTED');
await put('aiuse/u_b',{d:'2000-01-01',n:30});r=await call(B,{preview:true,name:'국밥'});ok('new day resets',r.s===200);
// 메뉴판 사진
const IMG='A'.repeat(200);
r=await call(null,{menuPhoto:true,name:'국밥',img:IMG});ok('menu no login ✗',r.s===401);
r=await call(C,{menuPhoto:true,name:'국밥',img:IMG});ok('menu no company ✗',r.j.error&&r.j.error.status==='PERMISSION_DENIED');
r=await call(A,{menuPhoto:true,name:'국밥',img:'not base64!'});ok('menu bad image ✗',r.j.error&&r.j.error.status==='INVALID_ARGUMENT');
r=await call(A,{menuPhoto:true,name:'국밥',img:IMG});ok('menu vals '+JSON.stringify(r.j),r.s===200&&r.j.result.vals.menu==='순두부찌개 9천원, 제육볶음 1만 1천원, 김치찌개 9,500원'&&r.j.result.vals.price==='1인 1만원 미만'&&typeof r.j.result.left==='number');
ok('menu writes no place',!(await get('places/p1')).fields.hours);
// 바로 채우기(기존)
r=await call(null,{id:'p1',name:'국밥'});ok('no login ✗',r.s===401);
r=await call(B,{id:'p1',name:'국밥'});ok('other company ✗',r.j.error&&r.j.error.status==='PERMISSION_DENIED');
r=await call(A,{id:'p1',name:'국밥',addr:'세종시 부강면'});ok('fill '+JSON.stringify(r.j),r.s===200&&r.j.result.filled.join()==='hours,price,rinfo,reserve');
const d=(await get('places/p1')).fields;
ok('kept human menu',d.menu.stringValue==='사람이 적은 메뉴');ok('parking unsure skipped',!d.parking);ok('ai mark',d.ai&&JSON.stringify(d.ai).includes('hours'));
r=await call(A,{id:'p1',name:'국밥'});ok('again same day skipped',r.j.result&&r.j.result.skipped==='recent');
console.log(f?'FAILED '+f:'ALL PASS');process.exit(f?1:0);
