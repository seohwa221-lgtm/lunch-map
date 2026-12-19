// 점검 계정·현황 보기 전용 계정 보안 시험 (2026-12-19)
// - QA() 계정: 메일 인증 없이도 '인증됨'으로 보지만, 정해진 .test 메일일 때만. 회사는 숨김 점검용 회사(test-qa)뿐
// - STATS() 계정: stats 문서 하나만 읽음. 메일·이름·가입 정보는 못 보고 아무것도 못 씀
// 실행: npm i --no-save --legacy-peer-deps firebase-tools@14 @firebase/rules-unit-testing firebase@11 && npx firebase emulators:exec --only firestore --project demo-qa 'node scripts/rules-test-qa.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {doc,setDoc,getDoc,getDocs,collection,query,where,writeBatch,deleteDoc,updateDoc} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-qa',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
const SUPER='eCz6kMRV6XWWYydBk6g5kGGOtR73',QAU='UuIxAavt6hhNzHtN2VorQWsezdJ3',QAG='kkvXum76ObY5EFlzKQzZZQFeTmI3',ST='MRFeCwyLyrWkNroLWYlQ5GVLlZp2';
const co=(name,dom,admins,x={})=>({name,origin:'본사',lat:36.5,lng:127.3,domains:dom?[dom]:[],uid:'x',ts:1,admins,...x});
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});await S('domains/lunchmap.test',{co:'test-qa'});
 await S('companies/aumovio',co('A','aumovio.com',['adm_a']));
 await S('companies/test-qa',co('점검용 회사','lunchmap.test',[QAU],{hidden:true}));
 await S('places/pa',{name:'A식당',cat:'한식',lat:36.5,lng:127.3,price:'',reserve:false,co:'aumovio',uid:'u_a',ts:1});
 await S('places/pq',{name:'점검식당',cat:'한식',lat:36.5,lng:127.3,price:'',reserve:false,co:'test-qa',uid:QAU,ts:1});
 await S('users/u_a',{team:'개발 · 김가',nm:'김가',dept:'개발',co:'aumovio',agree:1,ts:1});
 await S('private/u_a',{email:'kim@aumovio.com',co:'aumovio',ts:1});
 await S('members/u_a2',{co:'aumovio',via:'card',by:'adm_a',ts:1});
 await S('users/'+QAU,{team:'점검 · Claude',nm:'Claude',dept:'점검',co:'test-qa',agree:1,ts:1});
 await S('stats/summary',{ts:1,total:{users:3}});
 await S('invites/ABCDEFGHJKLMNP',{co:'test-qa',uid:QAU,n:'점검 · Claude',ts:1,exp:new Date(Date.now()+86400000),max:5,used:0});
});
// 실제 점검 계정은 메일 인증이 안 된 상태(email_verified false)
const ctx=(uid,email,ver=false)=>env.authenticatedContext(uid,{email,email_verified:ver}).firestore();
const Q=ctx(QAU,'qa-user@lunchmap.test'),G=ctx(QAG,'qa-guest@lunchmap-guest.test'),STA=ctx(ST,'qa-stats@lunchmap.test');
const FAKE=ctx('someone','qa-user@lunchmap.test'),QWRONG=ctx(QAU,'qa-user@aumovio.com'),QBAD=ctx(QAU,'boss@lunchmap.test');
const A=ctx('u_a','kim@aumovio.com',true),SU=ctx(SUPER,'seohwa@gmail.com',true);
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,160))}};
const rv=(uid,co,pid,n,x={})=>({pid,n,s:5,t:'점검용 후기',d:'12/19',ts:1,uid,co,vis:'co',likes:[],lc:0,cc:0,...x});

// 점검 계정: 숨김 점검용 회사에서만 쓰기
await T('QA user writes review in test-qa',setDoc(doc(Q,'reviews/r1'),rv(QAU,'test-qa','pq','점검 · Claude')),true);
await T('QA user writes profile (own company)',setDoc(doc(Q,'users/'+QAU),{team:'점검 · Claude',nm:'Claude',dept:'점검',co:'test-qa',agree:1,ts:1}),true);
await T('QA user writes review into real company ✗',setDoc(doc(Q,'reviews/r2'),rv(QAU,'aumovio','pa','점검 · Claude',{co:'aumovio'})),false);
await T('QA user reads co-only review of real company ✗',(async()=>{await env.withSecurityRulesDisabled(c=>setDoc(doc(c.firestore(),'reviews/ra'),rv('u_a','aumovio','pa','개발 · 김가')));return getDoc(doc(Q,'reviews/ra'))})(),false);
await T('QA user is test-qa admin: reads test-qa member',(async()=>{await env.withSecurityRulesDisabled(c=>setDoc(doc(c.firestore(),'members/m_q'),{co:'test-qa',via:'card',by:QAU,ts:1}));return getDoc(doc(Q,'members/m_q'))})(),true);
await T('QA user reads real company member ✗',getDoc(doc(Q,'members/u_a2')),false);
await T('QA user reads real private mail ✗',getDoc(doc(Q,'private/u_a')),false);
await T('QA user hides real company ✗',updateDoc(doc(Q,'companies/aumovio'),{name:'X'}),false);
// 예외는 정해진 계정 번호 + 정해진 메일일 때만
await T('other uid with QA mail ✗',setDoc(doc(FAKE,'reviews/r3'),rv('someone','test-qa','pq','점검 · Claude')),false);
await T('QA uid with real company mail (unverified) ✗',setDoc(doc(QWRONG,'reviews/r4'),rv(QAU,'aumovio','pa','점검 · Claude',{co:'aumovio'})),false);
await T('QA uid with other lunchmap.test name ✗',setDoc(doc(QBAD,'reviews/r5'),rv(QAU,'test-qa','pq','점검 · Claude')),false);
// 회사 메일 없는 점검 계정: 초대 코드로 가입 시험
{const b=writeBatch(G);b.set(doc(G,'members/'+QAG),{co:'test-qa',via:'invite',by:QAU,code:'ABCDEFGHJKLMNP',ts:1});b.update(doc(G,'invites/ABCDEFGHJKLMNP'),{used:1});
 await T('QA guest joins test-qa by invite',b.commit(),true)}
await T('QA guest reads stats ✗',getDoc(doc(G,'stats/summary')),false);
// 현황 보기 전용 계정
await T('stats account reads stats/summary',getDoc(doc(STA,'stats/summary')),true);
await T('stats account lists stats ✗',getDocs(collection(STA,'stats')),false);
await T('stats account writes stats ✗',setDoc(doc(STA,'stats/summary'),{ts:2}),false);
await T('stats account deletes stats ✗',deleteDoc(doc(STA,'stats/summary')),false);
await T('stats account reads private mail ✗',getDoc(doc(STA,'private/u_a')),false);
await T('stats account lists users ✗',getDocs(collection(STA,'users')),false);
await T('stats account lists users of a company ✗',getDocs(query(collection(STA,'users'),where('co','==','aumovio'))),false);
await T('stats account gets a profile ✗',getDoc(doc(STA,'users/u_a')),false);
await T('stats account reads members ✗',getDoc(doc(STA,'members/u_a2')),false);
await T('stats account reads co-only review ✗',getDoc(doc(STA,'reviews/ra')),false);
await T('stats account lists reports ✗',getDocs(collection(STA,'reports')),false);
await T('stats account writes review (unverified) ✗',setDoc(doc(STA,'reviews/r6'),rv(ST,'test-qa','pq','점검 · Claude')),false);
// 다른 사람
await T('super reads stats',getDoc(doc(SU,'stats/summary')),true);
await T('super writes stats ✗',setDoc(doc(SU,'stats/summary'),{ts:2}),false);
await T('QA user reads stats ✗',getDoc(doc(Q,'stats/summary')),false);
await T('member reads stats ✗',getDoc(doc(A,'stats/summary')),false);
await T('guest reads stats ✗',getDoc(doc(env.unauthenticatedContext().firestore(),'stats/summary')),false);
await env.cleanup();
console.log(fail?`실패 ${fail}건`:'모두 통과');process.exit(fail?1:0);
