// 인증 메일 없이 들어오는 길 보안 시험 (2026-12-19, 첫 입장 흐름 정리)
// - 인증 전 계정도 관리자 승인 요청(cardReqs)·동료 초대 받기 가능. 요청의 vf(인증 여부)는 실제 값과 같아야 함
// - 관리자 승인(card)·동료 초대(invite)로 생긴 소속이 있으면 인증 메일 없이도 회사 사람
// - 메일 주인이어야 하는 일(도메인으로 회사 들어가기, 회사 등록, 명단 이름 받기, 명단으로 바로 소속)은 여전히 인증 필요
// 실행: npx firebase emulators:exec --only firestore --project demo-join 'node scripts/rules-test-join-unverified.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {doc,setDoc,getDoc,writeBatch,Timestamp,collection,query,where,getDocs} from 'firebase/firestore';
const L=db=>getDocs(query(collection(db,'users'),where('co','==','aumovio')));
const env=await initializeTestEnvironment({projectId:'demo-join',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
await env.clearFirestore();
const later=n=>Timestamp.fromMillis(Date.now()+n*86400e3);
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});
 await S('companies/aumovio',{name:'A',origin:'본사',lat:36.5,lng:127.3,domains:['aumovio.com'],uid:'x',ts:1,admins:['adm_a']});
 await S('users/adm_a',{team:'총무',nm:'',dept:'총무',co:'aumovio',agree:1,ts:1});
 await S('users/inviter',{team:'개발',nm:'',dept:'개발',co:'aumovio',agree:1,ts:1});
 await S('invites/INVITECODE1234',{co:'aumovio',uid:'inviter',n:'개발',ts:1,exp:later(7),max:5,used:0});
 await S('roster/rost@gmail.com',{co:'aumovio',nm:'홍길동',team:'품질',by:'adm_a',ts:1});
});
const ctx=(uid,email,ver)=>env.authenticatedContext(uid,{email,email_verified:ver}).firestore();
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,200))}};
const ADM=ctx('adm_a','boss@aumovio.com',true);
const req=(e,o={})=>({co:'aumovio',img:'',nm:'',team:'품질팀',email:e,ts:1,st:'wait',...o});
// 1) 인증 전 회사 메일(인증 메일이 격리된 사람)
const QU=ctx('u_q','kim@aumovio.com',false);
await T('unverified company mail: cannot list coworkers ✗',L(QU),false);
await T('unverified: request with vf true (lie) ✗',setDoc(doc(QU,'cardReqs/u_q'),req('kim@aumovio.com',{vf:true})),false);
await T('unverified: request without vf ✗',setDoc(doc(QU,'cardReqs/u_q'),req('kim@aumovio.com')),false);
await T('unverified: request approval',setDoc(doc(QU,'cardReqs/u_q'),req('kim@aumovio.com',{vf:false})),true);
await T('unverified: request with other email ✗',setDoc(doc(QU,'cardReqs/u_q'),req('lee@aumovio.com')),false);
{const b=writeBatch(ADM);b.set(doc(ADM,'members','u_q'),{co:'aumovio',via:'card',by:'adm_a',ts:1});b.delete(doc(ADM,'cardReqs','u_q'));await T('admin approves unverified',b.commit(),true)}
await T('approved unverified lists coworkers',L(QU),true);
await T('approved unverified writes profile',setDoc(doc(QU,'users/u_q'),{team:'품질팀 · 김철수',nm:'김철수',dept:'품질팀',co:'aumovio',agree:Date.now(),ts:Date.now()}),true);
await T('approved unverified writes private',setDoc(doc(QU,'private/u_q'),{email:'kim@aumovio.com',co:'aumovio',ts:1}),true);
// 2) 인증된 요청은 vf true
const PV=ctx('u_v','v@gmail.com',true);
await T('verified: request with vf true',setDoc(doc(PV,'cardReqs/u_v'),req('v@gmail.com',{vf:true})),true);
await T('verified: request with vf false (lie) ✗',setDoc(doc(PV,'cardReqs/u_v'),req('v@gmail.com',{vf:false})),false);
// 3) 동료 초대: 인증 전 개인 메일
const IV=ctx('u_i','friend@gmail.com',false);
{const b=writeBatch(IV);b.set(doc(IV,'members','u_i'),{co:'aumovio',via:'invite',by:'inviter',code:'INVITECODE1234',ts:1});b.update(doc(IV,'invites','INVITECODE1234'),{used:1});
 await T('unverified personal mail redeems invite',b.commit(),true)}
await T('invited unverified lists coworkers',L(IV),true);
await T('invited unverified writes profile',setDoc(doc(IV,'users/u_i'),{team:'생산',nm:'',dept:'생산',co:'aumovio',agree:Date.now(),ts:Date.now()}),true);
const IC=ctx('u_ic','park@aumovio.com',false);
{const b=writeBatch(IC);b.set(doc(IC,'members','u_ic'),{co:'aumovio',via:'invite',by:'inviter',code:'INVITECODE1234',ts:1});b.update(doc(IC,'invites','INVITECODE1234'),{used:2});
 await T('registered-domain mail cannot use invite ✗',b.commit(),false)}
// 4) 메일 주인이어야 하는 일은 여전히 인증 필요
const RU=ctx('u_r','rost@gmail.com',false);
await T('unverified cannot read roster entry ✗',getDoc(doc(RU,'roster/rost@gmail.com')),false);
await T('unverified cannot self-join from roster ✗',setDoc(doc(RU,'members/u_r'),{co:'aumovio',via:'roster',by:'adm_a',ts:1}),false);
const NU=ctx('u_n','ceo@newcorp.co.kr',false);
{const b=writeBatch(NU);b.set(doc(NU,'companies','newcorp'),{name:'뉴',origin:'정문',lat:37.4,lng:127.1,domains:['newcorp.co.kr'],uid:'u_n',ts:1});b.set(doc(NU,'domains','newcorp.co.kr'),{co:'newcorp'});
 await T('unverified cannot register company ✗',b.commit(),false)}
// 명단에 있는 메일을 인증 없이 쓰고 승인받아도 명단의 이름을 받지 못함(형식 검사만)
await T('unverified roster mail asks approval',setDoc(doc(RU,'cardReqs/u_r'),req('rost@gmail.com',{vf:false,team:'영업'})),true);
{const b=writeBatch(ADM);b.set(doc(ADM,'members','u_r'),{co:'aumovio',via:'card',by:'adm_a',ts:1});b.delete(doc(ADM,'cardReqs','u_r'));await T('admin approves',b.commit(),true)}
await T('approved unverified roster mail can pick own team (no roster lock)',setDoc(doc(RU,'users/u_r'),{team:'영업',nm:'',dept:'영업',co:'aumovio',agree:Date.now(),ts:Date.now()}),true);
// 5) 그냥 인증 전 개인 메일은 여전히 아무것도 못 봄
const ZU=ctx('u_z','who@gmail.com',false);
await T('unverified stranger lists coworkers ✗',L(ZU),false);
await T('unverified stranger writes profile ✗',setDoc(doc(ZU,'users/u_z'),{team:'x',nm:'',dept:'x',co:'aumovio',agree:1,ts:1}),false);
await env.cleanup();
console.log(fail?`${fail} failed`:'all passed');process.exit(fail?1:0);
