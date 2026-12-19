// 초대 링크·QR 입장 보안 시험 (2026-12-18)
// - 회사 관리자가 명단(roster)의 메일로 계정을 만들고 members(via 'link')·rosterKeys를 같은 묶음으로 저장
// - 그 계정은 인증 메일 없이도(email_verified=false) 기간 안이거나 한 번 들어온 뒤면 회사 사람으로 통과
// - 가입 방식 선택(명함 사진 선택), 실명 받기(askNm), 시험 회사 만들기
// 실행: npm i firebase-tools@14 @firebase/rules-unit-testing firebase@11 --legacy-peer-deps && npx firebase emulators:exec --only firestore --project demo-link 'node scripts/rules-test-invite-link.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {doc,setDoc,updateDoc,deleteDoc,getDoc,writeBatch,Timestamp,collection,query,where,getDocs} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-link',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
await env.clearFirestore();
const day=86400e3,later=n=>Timestamp.fromMillis(Date.now()+n*day);
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});
 await S('companies/aumovio',{name:'A',origin:'본사',lat:36.5,lng:127.3,domains:['aumovio.com'],uid:'x',ts:1,admins:['adm_a']});
 await S('companies/other',{name:'B',origin:'본사',lat:36.5,lng:127.3,domains:['other.com'],uid:'y',ts:1,admins:['adm_b']});
 await S('domains/other.com',{co:'other'});
 await S('users/adm_a',{team:'총무',nm:'',dept:'총무',co:'aumovio',agree:1,ts:1});
 await S('users/old_user',{team:'개발',nm:'',dept:'개발',co:'aumovio',agree:1,ts:1});
 // 이미 쓴 링크 / 기간 지난 링크
 await S('roster/used@gmail.com',{co:'aumovio',nm:'',team:'생산',by:'adm_a',ts:1,uid:'u_used'});
 await S('members/u_used',{co:'aumovio',via:'link',by:'adm_a',ts:1,em:'used@gmail.com',exp:later(-1),on:true});
 await S('roster/late@gmail.com',{co:'aumovio',nm:'',team:'생산',by:'adm_a',ts:1,uid:'u_late'});
 await S('members/u_late',{co:'aumovio',via:'link',by:'adm_a',ts:1,em:'late@gmail.com',exp:later(-1),on:false});
 await S('roster/plain@gmail.com',{co:'aumovio',nm:'김철수',team:'',by:'adm_a',ts:1});
});
const ctx=(uid,email,ver=true)=>env.authenticatedContext(uid,{email,email_verified:ver}).firestore();
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,200))}};
const ADM=ctx('adm_a','boss@aumovio.com'),ADMB=ctx('adm_b','boss@other.com'),USER=ctx('old_user','dev@aumovio.com');
const SUP=ctx('eCz6kMRV6XWWYydBk6g5kGGOtR73','seo@gmail.com');
// 관리자가 링크 계정 만들기 (명단 + 소속 + 비밀번호 한 번에)
const mk=(db,em,uid,{co='aumovio',by='adm_a',exp=later(7),pw='p'.repeat(28),extra={}}={})=>{const b=writeBatch(db);
 b.set(doc(db,'roster',em),{co,nm:'',team:'품질',by,ts:Date.now(),uid});
 b.set(doc(db,'members',uid),{co,via:'link',by,ts:Date.now(),em,exp,on:false,...extra});
 b.set(doc(db,'rosterKeys',em),{co,uid,pw,by,ts:Date.now()});return b.commit()};
await T('admin makes link account',mk(ADM,'new1@gmail.com','u_new1'),true);
await T('other company admin ✗',mk(ADMB,'new2@gmail.com','u_new2',{by:'adm_b'}),false);
await T('plain user ✗',mk(USER,'new3@gmail.com','u_new3',{by:'old_user'}),false);
await T('expiry over 31 days ✗',mk(ADM,'new4@gmail.com','u_new4',{exp:later(40)}),false);
await T('starts as used(on) ✗',mk(ADM,'new5@gmail.com','u_new5',{extra:{on:true}}),false);
await T('hijack existing user uid ✗',mk(ADM,'new6@gmail.com','old_user'),false);
await T('short password ✗',mk(ADM,'new7@gmail.com','u_new7',{pw:'short'}),false);
{const b=writeBatch(ADM);b.set(doc(ADM,'members','u_new8'),{co:'aumovio',via:'link',by:'adm_a',ts:1,em:'new8@gmail.com',exp:later(7),on:false});
 await T('member without roster/keys ✗',b.commit(),false)}
await T('change roster uid later ✗',updateDoc(doc(ADM,'roster/new1@gmail.com'),{uid:'u_other'}),false);
await T('roster name/team edit keeps uid',updateDoc(doc(ADM,'roster/new1@gmail.com'),{team:'품질팀'}),true);
await T('roster without name (team only)',setDoc(doc(ADM,'roster/team@gmail.com'),{co:'aumovio',nm:'',team:'생산',by:'adm_a',ts:1}),true);
// 비밀번호 문서: 관리자만 읽음
await T('admin reads key',getDoc(doc(ADM,'rosterKeys/new1@gmail.com')),true);
await T('other admin reads key ✗',getDoc(doc(ADMB,'rosterKeys/new1@gmail.com')),false);
await T('plain user reads key ✗',getDoc(doc(USER,'rosterKeys/new1@gmail.com')),false);
// 새 링크 (2026-12-19): 관리자가 링크 비밀번호만 바꿈
await T('admin renews key pw',updateDoc(doc(ADM,'rosterKeys/new1@gmail.com'),{pw:'Z'.repeat(28),ts:Date.now()}),true);
await T('admin changes key uid ✗',updateDoc(doc(ADM,'rosterKeys/new1@gmail.com'),{uid:'u_other'}),false);
await T('admin short key pw ✗',updateDoc(doc(ADM,'rosterKeys/new1@gmail.com'),{pw:'short',ts:Date.now()}),false);
await T('other admin renews key ✗',updateDoc(doc(ADMB,'rosterKeys/new1@gmail.com'),{pw:'Y'.repeat(28),ts:Date.now()}),false);
await T('plain user renews key ✗',updateDoc(doc(USER,'rosterKeys/new1@gmail.com'),{pw:'Y'.repeat(28),ts:Date.now()}),false);
await T('admin lists keys',getDocs(query(collection(ADM,'rosterKeys'),where('co','==','aumovio'))),true);
// 링크로 들어온 사람 (메일 인증 없음)
const L1=ctx('u_new1','new1@gmail.com',false);
await T('link user reads own member',getDoc(doc(L1,'members/u_new1')),true);
await T('link user writes profile (team only)',setDoc(doc(L1,'users/u_new1'),{team:'품질팀',nm:'',dept:'품질팀',co:'aumovio',agree:Date.now(),ts:Date.now()}),true);
await T('link user writes private',setDoc(doc(L1,'private/u_new1'),{email:'new1@gmail.com',co:'aumovio',ts:1}),true);
await T('link user wrong team ✗',updateDoc(doc(L1,'users/u_new1'),{team:'영업',dept:'영업'}),false);
await T('link user marks used',updateDoc(doc(L1,'members/u_new1'),{on:true}),true);
await T('link user deletes key',deleteDoc(doc(L1,'rosterKeys/new1@gmail.com')),true);
await T('link user cannot change company ✗',updateDoc(doc(L1,'members/u_new1'),{co:'other'}),false);
await T('link user cannot extend exp ✗',updateDoc(doc(L1,'members/u_new1'),{exp:later(30)}),false);
await T('link user reads company reviews query',getDocs(query(collection(L1,'reviews'),where('co','==','aumovio'),where('vis','in',['all','co']))),true);
// 같은 메일인데 다른 계정(가짜) → 통과 못 함
const FAKE=ctx('u_fake','new1@gmail.com',false);
await T('fake account same mail ✗',setDoc(doc(FAKE,'users/u_fake'),{team:'품질',nm:'',dept:'품질',co:'aumovio',agree:1,ts:1}),false);
// 계정은 맞는데 메일이 다름 (em 확인)
const WRONG=ctx('u_new1','someone@gmail.com',false);
await T('right uid wrong mail ✗',updateDoc(doc(WRONG,'users/u_new1'),{bio:'x'}),false);
// 기간 지난 링크(안 씀) → 못 들어옴, 이미 쓴 링크 → 기간 지나도 계속 됨
const LATE=ctx('u_late','late@gmail.com',false),USED=ctx('u_used','used@gmail.com',false);
await T('expired unused link ✗',setDoc(doc(LATE,'users/u_late'),{team:'생산',nm:'',dept:'생산',co:'aumovio',agree:1,ts:1}),false);
await T('expired link cannot mark used ✗',updateDoc(doc(LATE,'members/u_late'),{on:true}),false);
await T('used link keeps working',setDoc(doc(USED,'users/u_used'),{team:'생산',nm:'',dept:'생산',co:'aumovio',agree:1,ts:1}),true);
await T('admin extends unused link',updateDoc(doc(ADM,'members/u_late'),{exp:later(7),ts:Date.now()}),true);
await T('after extend, user enters',setDoc(doc(LATE,'users/u_late'),{team:'생산',nm:'',dept:'생산',co:'aumovio',agree:1,ts:1}),true);
await T('extend used link ✗',updateDoc(doc(ADM,'members/u_used'),{exp:later(7),ts:Date.now()}),false);
await T('other admin extends ✗',updateDoc(doc(ADMB,'members/u_late'),{exp:later(7),ts:Date.now()}),false);
// 이름: 명단 이름이 있어도 팀만 가능, 명단 이름이 비면 본인이 실명 입력 가능
const PL=ctx('u_pl','plain@gmail.com',true);
await env.withSecurityRulesDisabled(async c=>{await setDoc(doc(c.firestore(),'members/u_pl'),{co:'aumovio',via:'roster',by:'adm_a',ts:1})});
await T('roster person team only',setDoc(doc(PL,'users/u_pl'),{team:'생산',nm:'',dept:'생산',co:'aumovio',agree:1,ts:1}),true);
await T('roster person roster name',updateDoc(doc(PL,'users/u_pl'),{team:'생산 · 김철수',nm:'김철수'}),true);
await T('roster person other name ✗',updateDoc(doc(PL,'users/u_pl'),{team:'생산 · 박영희',nm:'박영희'}),false);
const L1b=ctx('u_new1','new1@gmail.com',false);
await T('link person (roster nm empty) types own name',updateDoc(doc(L1b,'users/u_new1'),{team:'품질팀 · 이민수',nm:'이민수',dept:'품질팀'}),true);
// 실명 받기 설정
await T('admin sets askNm',updateDoc(doc(ADM,'companies/aumovio'),{askNm:true}),true);
await T('askNm must be bool ✗',updateDoc(doc(ADM,'companies/aumovio'),{askNm:'yes'}),false);
await T('plain user sets askNm ✗',updateDoc(doc(USER,'companies/aumovio'),{askNm:false}),false);
// 관리자 링크 정리: 소속·명단·비밀번호 지우기
await mk(ADM,'new9@gmail.com','u_new9');
await T('admin deletes key',deleteDoc(doc(ADM,'rosterKeys/new9@gmail.com')),true);
await T('admin removes link member',deleteDoc(doc(ADM,'members/u_late')),true);
await T('removed member loses access ✗',updateDoc(doc(LATE,'users/u_late'),{bio:'hi'}),false);
// 개인 메일 가입 + 승인 요청 (명함 사진 선택)
const P1=ctx('u_p1','p1@gmail.com',true),P2=ctx('u_p2','p2@gmail.com',true),PV=ctx('u_pv','pv@gmail.com',false);
await T('request without photo',setDoc(doc(P1,'cardReqs/u_p1'),{co:'aumovio',img:'',nm:'',team:'품질팀',email:'p1@gmail.com',ts:1,st:'wait'}),true);
await T('request without name and team ✗',setDoc(doc(P2,'cardReqs/u_p2'),{co:'aumovio',img:'',nm:'',team:'',email:'p2@gmail.com',ts:1,st:'wait'}),false);
await T('request by unverified (2026-12-19: allowed, vf false)',setDoc(doc(PV,'cardReqs/u_pv'),{co:'aumovio',img:'',nm:'',team:'품질',email:'pv@gmail.com',ts:1,st:'wait',vf:false}),true);
await T('request bad photo ✗',setDoc(doc(P2,'cardReqs/u_p2'),{co:'aumovio',img:'abc',nm:'',team:'품질',email:'p2@gmail.com',ts:1,st:'wait'}),false);
{const b=writeBatch(ADM);b.set(doc(ADM,'members','u_p1'),{co:'aumovio',via:'card',by:'adm_a',ts:1});b.delete(doc(ADM,'cardReqs','u_p1'));await T('admin approves request',b.commit(),true)}
// 시험 회사
await T('super makes hidden test company',setDoc(doc(SUP,'companies/test-ab12'),{name:'시험 회사',origin:'정문',addr:'',lat:36.5,lng:127.3,domains:[],admins:[],uid:'eCz6kMRV6XWWYydBk6g5kGGOtR73',ts:1,hidden:true}),true);
await T('super test company not hidden ✗',setDoc(doc(SUP,'companies/test-ab13'),{name:'시험',origin:'정문',lat:36.5,lng:127.3,domains:[],admins:[],uid:'eCz6kMRV6XWWYydBk6g5kGGOtR73',ts:1,hidden:false}),false);
await T('plain user test company ✗',setDoc(doc(USER,'companies/test-ab14'),{name:'시험',origin:'정문',lat:36.5,lng:127.3,domains:[],admins:[],uid:'old_user',ts:1,hidden:true}),false);
await T('super makes link account in test company',mk(SUP,'t1@example.com','u_t1',{co:'test-ab12',by:'eCz6kMRV6XWWYydBk6g5kGGOtR73'}),true);
console.log(fail?`${fail} FAILED`:'ALL PASS');await env.cleanup();process.exit(fail?1:0);
