// 팔로우 알림 한 번만 시험: 팔로우를 껐다 켜도 같은 사람에게 팔로우 알림이 다시 만들어지지 않는지
// 실행: npm i firebase-tools@14 @firebase/rules-unit-testing firebase@11 --legacy-peer-deps && npx firebase emulators:exec --only firestore --project demo-fn 'node scripts/rules-test-follow-notif.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {doc,setDoc,deleteDoc,addDoc,collection,getDocs,query,where} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-fn',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});
 await S('companies/aumovio',{name:'A',origin:'본사',lat:36.5,lng:127.3,domains:['aumovio.com'],uid:'x',ts:1,admins:['adm_a']});
 const U=(uid,team,email)=>Promise.all([S('users/'+uid,{team,nm:team.split(' · ')[1],dept:team.split(' · ')[0],co:'aumovio',agree:1,ts:1}),S('private/'+uid,{email,co:'aumovio',ts:1})]);
 await U('u_a1','개발 · 김가','kim@aumovio.com');await U('u_a2','영업 · 박다','park@aumovio.com');
});
const A1=env.authenticatedContext('u_a1',{email:'kim@aumovio.com',email_verified:true}).firestore(),
 A2=env.authenticatedContext('u_a2',{email:'park@aumovio.com',email_verified:true}).firestore();
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,160))}};
const note=()=>({to:'u_a2',from:'u_a1',n:'개발 · 김가',k:'follow',rid:'',t:'',ts:Date.now(),read:false});
const F=doc(A1,'follows','u_a1_u_a2'),N=doc(A1,'notifs','f_u_a1_u_a2');
await T('알림만 먼저 (팔로우 없음) ✗',setDoc(N,note()),false);
await T('A1 팔로우',setDoc(F,{a:'u_a1',b:'u_a2',ts:Date.now()}),true);
await T('팔로우 알림 아무 이름으로 ✗',addDoc(collection(A1,'notifs'),note()),false);
await T('팔로우 알림 남의 이름 칸(f_u_a2_u_a1) ✗',setDoc(doc(A1,'notifs','f_u_a2_u_a1'),note()),false);
await T('첫 팔로우 알림 f_u_a1_u_a2',setDoc(N,note()),true);
await T('같은 알림 다시 (덮어쓰기) ✗',setDoc(N,note()),false);
await T('A1 팔로우 취소',deleteDoc(F),true);
await T('A1 다시 팔로우',setDoc(F,{a:'u_a1',b:'u_a2',ts:Date.now()}),true);
await T('다시 팔로우 알림 ✗ (이미 있음)',setDoc(N,note()),false);
await T('보낸 사람이 팔로우 알림 지우기 ✗',deleteDoc(N),false);
await T('받는 사람 알림 읽기',getDocs(query(collection(A2,'notifs'),where('to','==','u_a2'))),true);
let cnt=0;await env.withSecurityRulesDisabled(async c=>{cnt=(await getDocs(query(collection(c.firestore(),'notifs'),where('to','==','u_a2')))).size});
if(cnt!==1){fail++;console.log('FAIL 알림 수',cnt)}else console.log('PASS 알림 1개');
await T('받는 사람은 지울 수 있음',deleteDoc(doc(A2,'notifs','f_u_a1_u_a2')),true);
await env.cleanup();console.log(fail?`실패 ${fail}개`:'모두 통과');process.exit(fail?1:0);
