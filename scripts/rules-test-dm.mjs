// 1:1 메시지 보안 시험: 두 사람만 읽기, 같은 회사끼리만, 차단하면 못 보냄, 보낸 사람 위조 금지, 남의 메시지 고치기 금지, 관리자도 못 읽음
// 실행: npm i firebase-tools@14 @firebase/rules-unit-testing firebase@11 --legacy-peer-deps && npx firebase emulators:exec --only firestore --project demo-dm 'node scripts/rules-test-dm.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {collection,query,where,getDocs,getDoc,doc,setDoc,updateDoc,deleteDoc,writeBatch,serverTimestamp,orderBy,limit,addDoc} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-dm',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
const SUPER='eCz6kMRV6XWWYydBk6g5kGGOtR73';
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});await S('domains/ahnlab.com',{co:'ahnlab-com'});
 await S('companies/aumovio',{name:'A',origin:'본사',lat:36.5,lng:127.3,domains:['aumovio.com'],uid:'x',ts:1,admins:['adm_a']});
 await S('companies/ahnlab-com',{name:'B',origin:'판교',lat:37.4,lng:127.1,domains:['ahnlab.com'],uid:'x',ts:1,admins:['adm_b']});
 const U=(uid,team,co,email)=>Promise.all([S('users/'+uid,{team,nm:team.split(' · ')[1],dept:team.split(' · ')[0],co,agree:1,ts:1}),S('private/'+uid,{email,co,ts:1})]);
 await U('u_a1','개발 · 김가','aumovio','kim@aumovio.com');await U('u_a2','영업 · 박다','aumovio','park@aumovio.com');await U('u_a3','품질 · 정라','aumovio','jung@aumovio.com');
 await U('adm_a','총무 · 최마','aumovio','boss@aumovio.com');await U('u_b1','보안 · 이나','ahnlab-com','lee@ahnlab.com');
});
const ctx=(uid,email)=>env.authenticatedContext(uid,{email,email_verified:true}).firestore();
const A1=ctx('u_a1','kim@aumovio.com'),A2=ctx('u_a2','park@aumovio.com'),A3=ctx('u_a3','jung@aumovio.com'),AD=ctx('adm_a','boss@aumovio.com'),
 B1=ctx('u_b1','lee@ahnlab.com'),SU=ctx(SUPER,'seohwa@gmail.com'),G=env.unauthenticatedContext().firestore(),
 NV=env.authenticatedContext('u_a1',{email:'kim@aumovio.com',email_verified:false}).firestore();
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,160))}};
const cid=(a,b)=>a<b?a+'_'+b:b+'_'+a;
const C12=cid('u_a1','u_a2');
/* 보내기: 새 대화방이면 만들고, 있으면 갱신 (앱과 같은 방식) */
async function send(db,me,peer,t,o={}){
 const c=o.cid||cid(me,peer),u=[me,peer].sort(),ref=doc(collection(db,'dms',c,'m'));
 const b=writeBatch(db);b.set(ref,{uid:o.as||me,t,ts:o.ts||serverTimestamp()});
 const prev=o.prev;
 if(!prev)b.set(doc(db,'dms',c),{u:o.u||u,co:o.co||'aumovio',ts:serverTimestamp(),lt:t.slice(0,80),lf:me,lm:o.lm||ref.id,n:o.n||{[peer]:1,[me]:0}});
 else b.update(doc(db,'dms',c),{ts:serverTimestamp(),lt:t.slice(0,80),lf:me,lm:o.lm||ref.id,n:o.n||{[peer]:(prev[peer]||0)+1,[me]:0}});
 await b.commit();return ref.id;
}
const curN=async c=>{let n;await env.withSecurityRulesDisabled(async x=>{n=(await getDoc(doc(x.firestore(),'dms',c))).data().n});return n};
// 대화 시작
await T('A1 → A2 first message (same company)',send(A1,'u_a1','u_a2','안녕하세요'),true);
await T('A1 → B1 other company ✗',send(A1,'u_a1','u_b1','hi',{co:'aumovio'}),false);
await T('A1 → B1 claiming B co ✗',send(A1,'u_a1','u_b1','hi',{co:'ahnlab-com'}),false);
await T('unverified A1 → A3 ✗',send(NV,'u_a1','u_a3','hi'),false);
await T('A1 → A3 wrong id order ✗',send(A1,'u_a1','u_a3','hi',{cid:'u_a3_u_a1',u:['u_a3','u_a1']}),false);
await T('A1 creates room for A2·A3 (not me) ✗',send(A1,'u_a2','u_a3','hi',{as:'u_a1'}),false);
await T('A1 room without message ✗',setDoc(doc(A1,'dms',cid('u_a1','u_a3')),{u:['u_a1','u_a3'],co:'aumovio',ts:serverTimestamp(),lt:'',lf:'u_a1',lm:'nope',n:{u_a3:1,u_a1:0}}),false);
await T('A1 first message unread count 5 ✗',send(A1,'u_a1','u_a3','hi',{n:{u_a3:5,u_a1:0}}),false);
// 보낸 사람 위조
let n=await curN(C12);
await T('A1 sends as A2 ✗',send(A1,'u_a1','u_a2','가짜',{as:'u_a2',prev:n}),false);
await T('A1 message with old time ✗',send(A1,'u_a1','u_a2','시간',{ts:new Date(1000),prev:n}),false);
await T('A1 message over 1000 chars ✗',send(A1,'u_a1','u_a2','가'.repeat(1001),{prev:n}),false);
await T('A2 replies',send(A2,'u_a2','u_a1','네 반가워요',{prev:n}),true);
n=await curN(C12);
await T('A1 replies again',send(A1,'u_a1','u_a2','점심 같이 해요',{prev:n}),true);
n=await curN(C12);
await T('A1 bumps A2 unread by 3 ✗',send(A1,'u_a1','u_a2','x',{prev:n,n:{u_a2:(n.u_a2||0)+3,u_a1:0}}),false);
await T('A1 message alone (no room update) ✗',setDoc(doc(collection(A1,'dms',C12,'m')),{uid:'u_a1',t:'x',ts:serverTimestamp()}),false);
await T('A1 room preview only (no message) ✗',updateDoc(doc(A1,'dms',C12),{lt:'가짜 미리보기'}),false);
// 읽기
await T('A1 reads room',getDoc(doc(A1,'dms',C12)),true);
await T('A2 lists own rooms',getDocs(query(collection(A2,'dms'),where('u','array-contains','u_a2'))),true);
await T('A2 reads messages',getDocs(query(collection(A2,'dms',C12,'m'),orderBy('ts','desc'),limit(30))),true);
await T('A3 reads A1·A2 room ✗',getDoc(doc(A3,'dms',C12)),false);
await T('A3 reads A1·A2 messages ✗',getDocs(collection(A3,'dms',C12,'m')),false);
await T('A3 lists A1 rooms ✗',getDocs(query(collection(A3,'dms'),where('u','array-contains','u_a1'))),false);
await T('company admin reads room ✗',getDoc(doc(AD,'dms',C12)),false);
await T('company admin reads messages ✗',getDocs(collection(AD,'dms',C12,'m')),false);
await T('super reads room ✗',getDoc(doc(SU,'dms',C12)),false);
await T('super reads messages ✗',getDocs(collection(SU,'dms',C12,'m')),false);
await T('super lists all rooms ✗',getDocs(collection(SU,'dms')),false);
await T('guest reads messages ✗',getDocs(collection(G,'dms',C12,'m')),false);
// 고치기·지우기
let mids;await env.withSecurityRulesDisabled(async x=>{mids=(await getDocs(collection(x.firestore(),'dms',C12,'m'))).docs.map(d=>({id:d.id,...d.data()}))});
const mA1=mids.find(m=>m.uid==='u_a1'),mA2=mids.find(m=>m.uid==='u_a2');
await T('A1 edits A2 message ✗',updateDoc(doc(A1,'dms',C12,'m',mA2.id),{t:'바꿈'}),false);
await T('A1 deletes A2 message ✗',deleteDoc(doc(A1,'dms',C12,'m',mA2.id)),false);
await T('A1 edits own message ✗',updateDoc(doc(A1,'dms',C12,'m',mA1.id),{t:'바꿈'}),false);
await T('A1 deletes room ✗',deleteDoc(doc(A1,'dms',C12)),false);
// 읽음 표시
n=await curN(C12);
await T('A2 marks read',updateDoc(doc(A2,'dms',C12),{n:{u_a2:0,u_a1:n.u_a1||0}}),true);
await T('A2 replies (A1 unread 1)',send(A2,'u_a2','u_a1','좋아요',{prev:n}),true);
n=await curN(C12);
await T('A2 zeroes A1 unread ✗',updateDoc(doc(A2,'dms',C12),{n:{u_a2:0,u_a1:0}}),false);
await T('A1 marks read',updateDoc(doc(A1,'dms',C12),{n:{u_a1:0,u_a2:n.u_a2||0}}),true);
await T('A3 marks read on others room ✗',updateDoc(doc(A3,'dms',C12),{n:{u_a2:0,u_a1:0}}),false);
// 알림
await T('A1 dm notif to A2',addDoc(collection(A1,'notifs'),{to:'u_a2',from:'u_a1',n:'개발 · 김가',k:'dm',rid:C12,t:'점심',ts:Date.now(),read:false}),true);
await T('A1 dm notif to A3 (no room) ✗',addDoc(collection(A1,'notifs'),{to:'u_a3',from:'u_a1',n:'개발 · 김가',k:'dm',rid:cid('u_a1','u_a3'),t:'x',ts:Date.now(),read:false}),false);
await T('A3 dm notif using A1·A2 room ✗',addDoc(collection(A3,'notifs'),{to:'u_a2',from:'u_a3',n:'품질 · 정라',k:'dm',rid:C12,t:'x',ts:Date.now(),read:false}),false);
// 메시지 신고 (보여 주기로 고른 메시지)
await T('A2 reports A1 message with real text',setDoc(doc(A2,'dmRpts','u_a2_'+mA1.id),{uid:'u_a2',who:'u_a1',co:'aumovio',c:C12,m:mA1.id,q:mA1.t,ts:Date.now()}),true);
await T('A2 reports with made-up text ✗',setDoc(doc(A2,'dmRpts','u_a2_'+mA1.id+'x'),{uid:'u_a2',who:'u_a1',co:'aumovio',c:C12,m:mA1.id,q:'지어낸 말',ts:Date.now()}),false);
await T('A2 reports own message as A1 ✗',setDoc(doc(A2,'dmRpts','u_a2_'+mA2.id),{uid:'u_a2',who:'u_a1',co:'aumovio',c:C12,m:mA2.id,q:mA2.t,ts:Date.now()}),false);
await T('A3 reports message in others room ✗',setDoc(doc(A3,'dmRpts','u_a3_'+mA1.id),{uid:'u_a3',who:'u_a1',co:'aumovio',c:C12,m:mA1.id,q:mA1.t,ts:Date.now()}),false);
await T('company admin reads report quote',getDocs(query(collection(AD,'dmRpts'),where('co','==','aumovio'))),true);
await T('A3 reads report quote ✗',getDocs(query(collection(A3,'dmRpts'),where('co','==','aumovio'))),false);
await T('B1 reads A report quote ✗',getDocs(query(collection(B1,'dmRpts'),where('co','==','aumovio'))),false);
await T('A2 reports user (reports)',setDoc(doc(A2,'reports','user_u_a1_u_a2'),{t:'user',id:'u_a1',uid:'u_a2',why:'부적절한 내용',ts:Date.now(),co:'aumovio'}),true);
// 차단
await T('A2 blocks A1',setDoc(doc(A2,'blocks','u_a2_u_a1'),{a:'u_a2',b:'u_a1',ts:Date.now()}),true);
await T('A1 blocks as A2 ✗',setDoc(doc(A1,'blocks','u_a2_u_a3'),{a:'u_a2',b:'u_a3',ts:Date.now()}),false);
await T('A1 reads A2 block list ✗',getDoc(doc(A1,'blocks','u_a2_u_a1')),false);
await T('A2 reads own block',getDoc(doc(A2,'blocks','u_a2_u_a1')),true);
n=await curN(C12);
await T('blocked A1 → A2 ✗',send(A1,'u_a1','u_a2','왜 안 돼요',{prev:n}),false);
await T('blocker A2 → A1 ✗',send(A2,'u_a2','u_a1','보내기',{prev:n}),false);
await T('blocked A1 dm notif ✗',addDoc(collection(A1,'notifs'),{to:'u_a2',from:'u_a1',n:'개발 · 김가',k:'dm',rid:C12,t:'x',ts:Date.now(),read:false}),false);
await T('A1 still reads old messages',getDocs(collection(A1,'dms',C12,'m')),true);
await T('A2 unblocks',deleteDoc(doc(A2,'blocks','u_a2_u_a1')),true);
await T('after unblock A1 → A2',send(A1,'u_a1','u_a2','다시',{prev:n}),true);
// 회사를 떠난 사람
await env.withSecurityRulesDisabled(async x=>{await setDoc(doc(x.firestore(),'domains/aumovio.com'),{co:'gone'})});
n=await curN(C12);
await T('A1 after leaving company ✗',send(A1,'u_a1','u_a2','x',{prev:n}),false);
await env.withSecurityRulesDisabled(async x=>{await setDoc(doc(x.firestore(),'domains/aumovio.com'),{co:'aumovio'})});
// 알림 설정에 dm
await T('A1 sets np.dm',updateDoc(doc(A1,'users/u_a1'),{np:{dm:false}}),true);
await env.cleanup();
console.log(fail?`실패 ${fail}개`:'모두 통과');process.exit(fail?1:0);
