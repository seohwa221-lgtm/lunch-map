// 점심 같이 먹기 모집(meets) 보안 시험: 같은 회사만 보고·참여, 가득 찼거나 지난 모임엔 참여 불가, 남의 모집 고치기 불가, 참여·나가기는 본인만, 탈퇴할 때는 지난 모임에서도 빠질 수 있음
// 실행: npm i firebase-tools@14 @firebase/rules-unit-testing firebase@11 --legacy-peer-deps && npx firebase emulators:exec --only firestore --project demo-gm 'node scripts/rules-test-meets.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {collection,query,where,getDocs,getDoc,doc,setDoc,updateDoc,deleteDoc,addDoc,deleteField,arrayUnion,arrayRemove} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-gm',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
const SUPER='eCz6kMRV6XWWYydBk6g5kGGOtR73';
const NOW=Date.now(),DAY=new Date(NOW+9*3600e3).toISOString().slice(0,10);
const U={u_a:'개발 · 김가',u_a2:'영업 · 박다',u_a3:'품질 · 정마',u_a4:'구매 · 한바',u_b:'보안 · 이나',adm_a:'관리 · 최사'};
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});await S('domains/ahnlab.com',{co:'ahnlab-com'});
 await S('companies/aumovio',{name:'A',origin:'본사',lat:36.5,lng:127.3,domains:['aumovio.com'],uid:'x',ts:1,admins:['adm_a']});
 await S('companies/ahnlab-com',{name:'B',origin:'판교',lat:37.4,lng:127.1,domains:['ahnlab.com'],uid:'x',ts:1,admins:['adm_b']});
 await S('sites/aumovio--seoul1',{co:'aumovio',name:'서울',addr:'서울',lat:37.5,lng:127.0,uid:'adm_a',ts:1});
 await S('sites/ahnlab-com--x1y2',{co:'ahnlab-com',name:'B2',addr:'',lat:37.3,lng:127.0,uid:'adm_b',ts:1});
 await S('places/k123',{co:'aumovio',cat:'한식',lat:36.5,lng:127.3,price:'',reserve:false,by:'x',ts:1,uid:'x',kid:'123'});
 await S('cafes/caf-a1',{co:'aumovio',site:'aumovio',name:'구내식당',lat:36.5,lng:127.3,hours:'',memo:'',uid:'adm_a',ts:1});
 await S('cafes/caf-b1',{co:'ahnlab-com',site:'ahnlab-com',name:'구내식당',lat:37.4,lng:127.1,hours:'',memo:'',uid:'adm_b',ts:1});
 await S('places/ahnlab-com_k9',{co:'ahnlab-com',cat:'한식',lat:37.4,lng:127.1,price:'',reserve:false,by:'x',ts:1,uid:'x',kid:'9'});
 for(const [uid,team] of Object.entries(U))await S('users/'+uid,{team,co:uid==='u_b'?'ahnlab-com':'aumovio',agree:1,ts:1});
 // 지난 모임, 가득 찬 모임, 취소된 모임
 const base={co:'aumovio',site:'aumovio',uid:'u_a2',n:U.u_a2,pid:'',pn:'국밥집',day:DAY,t:'',cx:false,ts:1};
 await S('meets/old',{...base,at:NOW-3600e3,max:4,ms:{u_a2:U.u_a2}});
 await S('meets/full',{...base,at:NOW+3600e3,max:2,ms:{u_a2:U.u_a2,u_a3:U.u_a3}});
 await S('meets/gone',{...base,at:NOW+3600e3,max:4,ms:{u_a2:U.u_a2},cx:true});
 await S('meets/past2',{...base,at:NOW-3600e3,max:4,ms:{u_a2:U.u_a2,u_a3:U.u_a3},us:['u_a2','u_a3']});
 await S('meets/m9u',{...base,uid:'u_a',n:U.u_a,at:NOW+3600e3,max:4,ms:{u_a:U.u_a}});
 await S('meets/bco',{...base,co:'ahnlab-com',site:'ahnlab-com',uid:'u_b',n:U.u_b,at:NOW+3600e3,max:4,ms:{u_b:U.u_b}});
});
const ctx=(uid,email)=>env.authenticatedContext(uid,{email,email_verified:true}).firestore();
const A=ctx('u_a','kim@aumovio.com'),A2=ctx('u_a2','park@aumovio.com'),A3=ctx('u_a3','jung@aumovio.com'),A4=ctx('u_a4','han@aumovio.com'),
 B=ctx('u_b','lee@ahnlab.com'),AD=ctx('adm_a','boss@aumovio.com'),SU=ctx(SUPER,'seohwa@gmail.com'),G=env.unauthenticatedContext().firestore(),
 NV=env.authenticatedContext('u_nv',{email:'nv@aumovio.com',email_verified:false}).firestore();
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,160))}};
const mt=(x={})=>({co:'aumovio',site:'aumovio',uid:'u_a',n:U.u_a,pid:'',pn:'국밥집',at:NOW+3600e3,day:DAY,max:3,ms:{u_a:U.u_a},t:'',cx:false,ts:NOW,...x});
// 만들기
await T('A create meet (free text)',setDoc(doc(A,'meets/m1'),mt()),true);
await T('A create meet (registered place, no name)',setDoc(doc(A,'meets/m2'),mt({pid:'k123',pn:''})),true);
await T('A create meet at other workplace site',setDoc(doc(A,'meets/m3'),mt({site:'aumovio--seoul1'})),true);
await T('A registered place with stored name ✗',setDoc(doc(A,'meets/x1'),mt({pid:'k123',pn:'가게'})),false);
await T('A other co place ✗',setDoc(doc(A,'meets/x2'),mt({pid:'ahnlab-com_k9',pn:''})),false);
await T('A create meet at own cafeteria',setDoc(doc(A,'meets/m4'),mt({pid:'caf-a1',pn:''})),true);
await T('A other co cafeteria ✗',setDoc(doc(A,'meets/x2c'),mt({pid:'caf-b1',pn:''})),false);
await T('A missing cafeteria ✗',setDoc(doc(A,'meets/x3c'),mt({pid:'caf-zz',pn:''})),false);
await T('A missing place ✗',setDoc(doc(A,'meets/x3'),mt({pid:'k999',pn:''})),false);
await T('A no place at all ✗',setDoc(doc(A,'meets/x4'),mt({pn:''})),false);
await T('A for other co ✗',setDoc(doc(A,'meets/x5'),mt({co:'ahnlab-com',site:'ahnlab-com'})),false);
await T('A other co site ✗',setDoc(doc(A,'meets/x6'),mt({site:'ahnlab-com--x1y2'})),false);
await T('A as someone else ✗',setDoc(doc(A,'meets/x7'),mt({uid:'u_a2',n:U.u_a2,ms:{u_a2:U.u_a2}})),false);
await T('A fake name ✗',setDoc(doc(A,'meets/x8'),mt({n:'가짜',ms:{u_a:'가짜'}})),false);
await T('A pre-filled members ✗',setDoc(doc(A,'meets/x9'),mt({ms:{u_a:U.u_a,u_a2:U.u_a2}})),false);
await T('A time in the past ✗',setDoc(doc(A,'meets/x10'),mt({at:NOW-3600e3})),false);
await T('A time 2 days ahead ✗',setDoc(doc(A,'meets/x11'),mt({at:NOW+48*3600e3})),false);
await T('A too many people ✗',setDoc(doc(A,'meets/x12'),mt({max:30})),false);
await T('A only host (max 1) ✗',setDoc(doc(A,'meets/x13'),mt({max:1})),false);
await T('A already cancelled ✗',setDoc(doc(A,'meets/x14'),mt({cx:true})),false);
await T('A extra field ✗',setDoc(doc(A,'meets/x15'),mt({hack:1})),false);
await T('A long note ✗',setDoc(doc(A,'meets/x16'),mt({t:'가'.repeat(41)})),false);
await T('unverified create ✗',setDoc(doc(NV,'meets/x17'),mt({uid:'u_nv'})),false);
await T('guest create ✗',setDoc(doc(G,'meets/x18'),mt()),false);
// 읽기
await T('A2 list own co today',getDocs(query(collection(A2,'meets'),where('co','==','aumovio'),where('day','==',DAY))),true);
await T('B list A co ✗',getDocs(query(collection(B,'meets'),where('co','==','aumovio'),where('day','==',DAY))),false);
await T('B read A meet ✗',getDoc(doc(B,'meets/m1')),false);
await T('guest read ✗',getDoc(doc(G,'meets/m1')),false);
await T('A list all cos ✗',getDocs(collection(A,'meets')),false);
await T('admin A list own co',getDocs(query(collection(AD,'meets'),where('co','==','aumovio'))),true);
await T('super read any',getDoc(doc(SU,'meets/bco')),true);
// 참여
await T('A2 join',updateDoc(doc(A2,'meets/m1'),{'ms.u_a2':U.u_a2}),true);
await T('A3 join (now full 3/3)',updateDoc(doc(A3,'meets/m1'),{'ms.u_a3':U.u_a3}),true);
await T('A4 join full ✗',updateDoc(doc(A4,'meets/m1'),{'ms.u_a4':U.u_a4}),false);
await T('A4 join other full ✗',updateDoc(doc(A4,'meets/full'),{'ms.u_a4':U.u_a4}),false);
await T('A4 join expired ✗',updateDoc(doc(A4,'meets/old'),{'ms.u_a4':U.u_a4}),false);
await T('A4 join cancelled ✗',updateDoc(doc(A4,'meets/gone'),{'ms.u_a4':U.u_a4}),false);
await T('B join other co ✗',updateDoc(doc(B,'meets/m2'),{'ms.u_b':U.u_b}),false);
await T('A join other co meet ✗',updateDoc(doc(A,'meets/bco'),{'ms.u_a':U.u_a}),false);
await T('A4 join with fake name ✗',updateDoc(doc(A4,'meets/m2'),{'ms.u_a4':'가짜'}),false);
await T('A4 adds someone else ✗',updateDoc(doc(A4,'meets/m2'),{'ms.u_a3':U.u_a3}),false);
await T('A4 joins + brings friend ✗',updateDoc(doc(A4,'meets/m2'),{'ms.u_a4':U.u_a4,'ms.u_a3':U.u_a3}),false);
await T('A4 join + raise max ✗',updateDoc(doc(A4,'meets/m2'),{'ms.u_a4':U.u_a4,max:12}),false);
await T('A4 join m2',updateDoc(doc(A4,'meets/m2'),{'ms.u_a4':U.u_a4}),true);
await T('A4 join twice (rename) ✗',updateDoc(doc(A4,'meets/m2'),{'ms.u_a4':U.u_a}),false);
// 나가기
await T('A4 kicks A2 from m1 ✗',updateDoc(doc(A4,'meets/m1'),{'ms.u_a2':deleteField()}),false);
await T('A2 leaves m1',updateDoc(doc(A2,'meets/m1'),{'ms.u_a2':deleteField()}),true);
await T('host leaves own meet ✗',updateDoc(doc(A,'meets/m1'),{'ms.u_a':deleteField()}),false);
await T('host kicks joiner ✗',updateDoc(doc(A,'meets/m1'),{'ms.u_a3':deleteField()}),false);
await T('A3 leaves expired ✗',updateDoc(doc(A3,'meets/old'),{'ms.u_a3':deleteField()}),false);
// 탈퇴할 때: 마감된 모임에서도 내 이름만 뺄 수 있음, 남은 못 뺌, 모은 사람은 못 나감
await T('A4 kicks A3 from past2 ✗',updateDoc(doc(A4,'meets/past2'),{'ms.u_a3':deleteField(),us:['u_a2']}),false);
await T('A2 (host) leaves past2 ✗',updateDoc(doc(A2,'meets/past2'),{'ms.u_a2':deleteField(),us:['u_a3']}),false);
await T('A3 leaves past2 after close',updateDoc(doc(A3,'meets/past2'),{'ms.u_a3':deleteField(),us:['u_a2']}),true);
// 고치기·취소·삭제
await T('A2 edits A meet ✗',updateDoc(doc(A2,'meets/m1'),{t:'바꿈'}),false);
await T('A2 cancels A meet ✗',updateDoc(doc(A2,'meets/m1'),{cx:true}),false);
await T('host changes time ✗',updateDoc(doc(A,'meets/m1'),{at:NOW+7200e3}),false);
await T('host un-cancels ✗',updateDoc(doc(A2,'meets/gone'),{cx:false}),false);
await T('host cancels',updateDoc(doc(A,'meets/m1'),{cx:true}),true);
await T('A3 delete A meet ✗',deleteDoc(doc(A3,'meets/m2')),false);
await T('B admin? deletes A meet ✗',deleteDoc(doc(B,'meets/m2')),false);
await T('admin A deletes own co meet',deleteDoc(doc(AD,'meets/m3')),true);
await T('host deletes',deleteDoc(doc(A,'meets/m2')),true);
// 등록 안 된 카카오 가게(kid·kq만), 참여자 목록(us) (2026-12-18)
await T('A create kakao place meet (kid+kq)',setDoc(doc(A,'meets/k1'),mt({pn:'',kid:'27165231',kq:'칼국수',us:['u_a']})),true);
await T('A kakao meet with stored name ✗',setDoc(doc(A,'meets/kx1'),mt({pn:'맛나당',kid:'27165231',kq:'칼국수'})),false);
await T('A kakao meet + pid ✗',setDoc(doc(A,'meets/kx2'),mt({pid:'k123',pn:'',kid:'27165231',kq:'칼국수'})),false);
await T('A kakao meet bad id ✗',setDoc(doc(A,'meets/kx3'),mt({pn:'',kid:'abc',kq:'칼국수'})),false);
await T('A kakao meet no query ✗',setDoc(doc(A,'meets/kx4'),mt({pn:'',kid:'27165231',kq:''})),false);
await T('A kakao meet long query ✗',setDoc(doc(A,'meets/kx5'),mt({pn:'',kid:'27165231',kq:'가'.repeat(31)})),false);
await T('A kakao meet with coords ✗',setDoc(doc(A,'meets/kx6'),mt({pn:'',kid:'27165231',kq:'칼국수',lat:36.5})),false);
await T('A free text + kq ✗',setDoc(doc(A,'meets/kx7'),mt({kq:'국밥'})),false);
await T('A us with others ✗',setDoc(doc(A,'meets/kx8'),mt({us:['u_a','u_a2']})),false);
await T('A us someone else ✗',setDoc(doc(A,'meets/kx9'),mt({us:['u_a2']})),false);
await T('A2 join k1 with us',updateDoc(doc(A2,'meets/k1'),{'ms.u_a2':U.u_a2,us:arrayUnion('u_a2')}),true);
await T('A3 join k1 us adds other ✗',updateDoc(doc(A3,'meets/k1'),{'ms.u_a3':U.u_a3,us:['u_a','u_a2','u_a3','u_a4']}),false);
await T('A3 join k1 us drops host ✗',updateDoc(doc(A3,'meets/k1'),{'ms.u_a3':U.u_a3,us:['u_a2','u_a3']}),false);
await T('A3 only edits us ✗',updateDoc(doc(A3,'meets/k1'),{us:arrayUnion('u_a3')}),false);
await T('A2 leave k1 with us',updateDoc(doc(A2,'meets/k1'),{'ms.u_a2':deleteField(),us:arrayRemove('u_a2')}),true);
await T('A2 rejoin k1 old client (ms only)',updateDoc(doc(A2,'meets/k1'),{'ms.u_a2':U.u_a2}),true);
await T('A4 join old meet (no us) fills us',updateDoc(doc(A4,'meets/m9u'),{'ms.u_a4':U.u_a4,us:['u_a','u_a4']}),true);
await T('A2 lists own history',getDocs(query(collection(A2,'meets'),where('co','==','aumovio'),where('us','array-contains','u_a2'))),true);
await T('B lists A co history ✗',getDocs(query(collection(B,'meets'),where('co','==','aumovio'),where('us','array-contains','u_a2'))),false);
await T('A2 history without co ✗',getDocs(query(collection(A2,'meets'),where('us','array-contains','u_a2'))),false);
// 알림: 참여하면 모집한 사람에게, 취소하면 참여자에게
await env.withSecurityRulesDisabled(async c=>{await setDoc(doc(c.firestore(),'meets/m9'),mt({ms:{u_a:U.u_a,u_a3:U.u_a3}}))});
const nt=(from,to,k,rid,x={})=>({to,from,n:U[from],k,rid,t:'12:00',ts:NOW,read:false,...x});
await T('A3 (joined) notifies host',addDoc(collection(A3,'notifs'),nt('u_a3','u_a','meet','m9')),true);
await T('A4 (not joined) notifies host ✗',addDoc(collection(A4,'notifs'),nt('u_a4','u_a','meet','m9')),false);
await T('A3 meet notif to non-host ✗',addDoc(collection(A3,'notifs'),nt('u_a3','u_a2','meet','m9')),false);
await T('host meetx before cancel ✗',addDoc(collection(A,'notifs'),nt('u_a','u_a3','meetx','m9')),false);
await T('host cancels m9',updateDoc(doc(A,'meets/m9'),{cx:true}),true);
await T('host meetx to joiner',addDoc(collection(A,'notifs'),nt('u_a','u_a3','meetx','m9')),true);
await T('host meetx to non-joiner ✗',addDoc(collection(A,'notifs'),nt('u_a','u_a4','meetx','m9')),false);
await T('A3 meetx (not host) ✗',addDoc(collection(A3,'notifs'),nt('u_a3','u_a','meetx','m9')),false);
// 알림 설정에 '점심 모임' 칸
await T('A sets np.meet',updateDoc(doc(A,'users/u_a'),{np:{meet:false}}),true);
// 시험 계정 (2026-12-19): 모임 참여·나가기·참여 알림만 됨, 모집 글·다른 저장은 안 됨
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('members/tst_a',{co:'aumovio',via:'admin',by:SUPER,ts:1});
 await S('testers/tst_a',{co:'aumovio',email:'tester-aumovio-ab12cd@example.com',pw:'x'.repeat(20),by:SUPER,ts:1});
 await S('users/tst_a',{team:'시험 계정',co:'aumovio',agree:1,ts:1});
 await S('meets/tm',{co:'aumovio',site:'aumovio',uid:'u_a',n:U.u_a,pid:'',pn:'국밥집',at:NOW+3600e3,day:DAY,max:4,ms:{u_a:U.u_a},us:['u_a'],t:'',cx:false,ts:1});
});
const TS=env.authenticatedContext('tst_a',{email:'tester-aumovio-ab12cd@example.com',email_verified:false}).firestore();
const TNT=(x={})=>({to:'u_a',from:'tst_a',n:'시험 계정',k:'meet',rid:'tm',t:'12:00',ts:NOW,read:false,...x});
await T('tester meet notif before joining ✗',addDoc(collection(TS,'notifs'),TNT()),false);
await T('tester join',updateDoc(doc(TS,'meets/tm'),{'ms.tst_a':'시험 계정',us:['u_a','tst_a']}),true);
await T('tester meet notif to host',addDoc(collection(TS,'notifs'),TNT()),true);
await T('tester follow notif ✗',addDoc(collection(TS,'notifs'),TNT({k:'follow',rid:''})),false);
await T('tester leave',updateDoc(doc(TS,'meets/tm'),{'ms.tst_a':deleteField(),us:['u_a']}),true);
await T('tester join with fake name ✗',updateDoc(doc(TS,'meets/tm'),{'ms.tst_a':'가짜',us:['u_a','tst_a']}),false);
await T('tester create meet ✗',setDoc(doc(TS,'meets/tx'),mt({uid:'tst_a',n:'시험 계정',ms:{tst_a:'시험 계정'},us:['tst_a']})),false);
await T('tester cancel others meet ✗',updateDoc(doc(TS,'meets/tm'),{cx:true}),false);
await T('tester join other co ✗',updateDoc(doc(TS,'meets/bco'),{'ms.tst_a':'시험 계정'}),false);
await T('tester edit own profile ✗',updateDoc(doc(TS,'users/tst_a'),{bio:'x'}),false);
await env.cleanup();
console.log(fail?`${fail} FAILED`:'ALL PASS');process.exit(fail?1:0);
