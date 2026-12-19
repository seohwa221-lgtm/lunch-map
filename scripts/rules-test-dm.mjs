// 1:1 메시지 보안 시험 (2026-12-19 메시지 기능을 없앤 뒤): 새 대화·메시지·알림·차단·메시지 신고는 누구도 못 만듦.
// 예전 기록은 그대로: 두 사람만 읽고, 고치기·지우기 없음, 관리자도 못 읽음. 차단·메시지 신고는 본인(신고는 관리자도)만 읽고 지움(탈퇴 정리)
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
// 예전 기록 (메시지 기능이 있을 때 저장된 것과 같은 모양)
const M1='m_old1',M2='m_old2';
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();
 await setDoc(doc(d,'dms',C12,'m',M1),{uid:'u_a1',t:'안녕하세요',ts:new Date(1000)});
 await setDoc(doc(d,'dms',C12,'m',M2),{uid:'u_a2',t:'네 반가워요',ts:new Date(2000)});
 await setDoc(doc(d,'dms',C12),{u:['u_a1','u_a2'],co:'aumovio',ts:new Date(2000),lt:'네 반가워요',lf:'u_a2',lm:M2,n:{u_a1:1,u_a2:0}});
 await setDoc(doc(d,'blocks','u_a2_u_a1'),{a:'u_a2',b:'u_a1',ts:1});
 await setDoc(doc(d,'dmRpts','u_a2_'+M1),{uid:'u_a2',who:'u_a1',co:'aumovio',c:C12,m:M1,q:'안녕하세요',ts:1});
});
// 새로 보내기는 모두 막힘
await T('A1 → A3 new room ✗',send(A1,'u_a1','u_a3','안녕하세요'),false);
await T('A2 → A1 reply in old room ✗',send(A2,'u_a2','u_a1','점심 같이 해요',{prev:{u_a1:1,u_a2:0}}),false);
await T('A1 message alone ✗',setDoc(doc(collection(A1,'dms',C12,'m')),{uid:'u_a1',t:'x',ts:serverTimestamp()}),false);
await T('A1 room preview only ✗',updateDoc(doc(A1,'dms',C12),{lt:'가짜 미리보기'}),false);
await T('A1 marks read ✗ (no message screen)',updateDoc(doc(A1,'dms',C12),{n:{u_a1:0,u_a2:0}}),false);
await T('A1 dm notif ✗',addDoc(collection(A1,'notifs'),{to:'u_a2',from:'u_a1',n:'개발 · 김가',k:'dm',rid:C12,t:'점심',ts:Date.now(),read:false}),false);
await T('A1 new block ✗',setDoc(doc(A1,'blocks','u_a1_u_a3'),{a:'u_a1',b:'u_a3',ts:Date.now()}),false);
await T('A1 new message report ✗',setDoc(doc(A1,'dmRpts','u_a1_'+M2),{uid:'u_a1',who:'u_a2',co:'aumovio',c:C12,m:M2,q:'네 반가워요',ts:Date.now()}),false);
// 예전 기록 읽기: 두 사람만
await T('A1 reads old room',getDoc(doc(A1,'dms',C12)),true);
await T('A2 reads old messages',getDocs(query(collection(A2,'dms',C12,'m'),orderBy('ts','desc'),limit(30))),true);
await T('A3 reads A1·A2 room ✗',getDoc(doc(A3,'dms',C12)),false);
await T('A3 reads A1·A2 messages ✗',getDocs(collection(A3,'dms',C12,'m')),false);
await T('company admin reads messages ✗',getDocs(collection(AD,'dms',C12,'m')),false);
await T('super reads messages ✗',getDocs(collection(SU,'dms',C12,'m')),false);
await T('super lists all rooms ✗',getDocs(collection(SU,'dms')),false);
await T('guest reads messages ✗',getDocs(collection(G,'dms',C12,'m')),false);
await T('B1 reads room ✗',getDoc(doc(B1,'dms',C12)),false);
// 예전 기록은 그대로 (고치기·지우기 없음)
await T('A1 edits A2 message ✗',updateDoc(doc(A1,'dms',C12,'m',M2),{t:'바꿈'}),false);
await T('A1 deletes own message ✗',deleteDoc(doc(A1,'dms',C12,'m',M1)),false);
await T('A1 deletes room ✗',deleteDoc(doc(A1,'dms',C12)),false);
// 예전 차단: 본인만 읽고 지움 (탈퇴 정리)
await T('A1 reads A2 block ✗',getDoc(doc(A1,'blocks','u_a2_u_a1')),false);
await T('A2 reads own block',getDoc(doc(A2,'blocks','u_a2_u_a1')),true);
await T('A2 deletes own block',deleteDoc(doc(A2,'blocks','u_a2_u_a1')),true);
// 예전 메시지 신고 인용: 회사 관리자·본인만
await T('company admin reads report quote',getDocs(query(collection(AD,'dmRpts'),where('co','==','aumovio'))),true);
await T('A3 reads report quote ✗',getDocs(query(collection(A3,'dmRpts'),where('co','==','aumovio'))),false);
await T('B1 reads A report quote ✗',getDocs(query(collection(B1,'dmRpts'),where('co','==','aumovio'))),false);
await T('company admin deletes report quote',deleteDoc(doc(AD,'dmRpts','u_a2_'+M1)),true);
await env.cleanup();
console.log(fail?`실패 ${fail}개`:'모두 통과');process.exit(fail?1:0);
