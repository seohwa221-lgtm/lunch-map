// 탈퇴 때 가게 남기기(등록자·수정자 이름만 비우기)와 신고 접수 알림(관리자·운영자에게만) 보안 시험 (2026-12-20)
// 실행: npx firebase emulators:exec --only firestore --project demo-sp 'node scripts/rules-test-server-protect.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {doc,setDoc,updateDoc,deleteDoc} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-sp',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
const SUPER='eCz6kMRV6XWWYydBk6g5kGGOtR73';
const U={u_a:'개발 · 김가',u_a2:'영업 · 박다',u_b:'보안 · 이나',adm_a:'관리 · 최사'};
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});await S('domains/ahnlab.com',{co:'ahnlab-com'});
 await S('companies/aumovio',{name:'A',origin:'본사',lat:36.5,lng:127.3,domains:['aumovio.com'],uid:'x',ts:1,admins:['adm_a']});
 await S('companies/ahnlab-com',{name:'B',origin:'판교',lat:37.4,lng:127.1,domains:['ahnlab.com'],uid:'x',ts:1,admins:['adm_b']});
 for(const [uid,team] of Object.entries(U))await S('users/'+uid,{team,co:uid==='u_b'?'ahnlab-com':'aumovio',agree:1,ts:1});
 await S('places/p1',{name:'국밥집',co:'aumovio',cat:'한식',lat:36.5,lng:127.3,price:'',reserve:false,by:U.u_a,ts:1,uid:'u_a',eby:U.u_a2,euid:'u_a2'});
 await S('reports/place_p1_u_a2',{t:'place',id:'p1',uid:'u_a2',why:'잘못된 정보',ts:1,co:'aumovio'});
 await S('reports/place_p1_u_a',{t:'place',id:'p1',uid:'u_a',why:'기타',ts:1,co:'aumovio'});
 await S('bugs/bg1',{uid:'u_a2',co:'aumovio',k:'bug',d:'안 돼요',env:'',err:'',img:false,st:'new',ts:1});
 await S('bugs/bg2',{uid:'u_a',co:'aumovio',k:'bug',d:'안 돼요',env:'',err:'',img:false,st:'new',ts:1});
});
const ctx=(uid,email)=>env.authenticatedContext(uid,{email,email_verified:true}).firestore();
const A=ctx('u_a','kim@aumovio.com'),A2=ctx('u_a2','park@aumovio.com'),B=ctx('u_b','lee@ahnlab.com'),AD=ctx('adm_a','boss@aumovio.com'),SU=ctx(SUPER,'seohwa@gmail.com');
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,160))}};
// 탈퇴: 등록한 사람·마지막 수정자 이름 비우기
await T('other clears registrant name ✗',updateDoc(doc(A2,'places/p1'),{by:''}),false);
await T('owner sets fake registrant name ✗',updateDoc(doc(A,'places/p1'),{by:'가짜'}),false);
await T('owner clears registrant name',updateDoc(doc(A,'places/p1'),{by:''}),true);
await T('owner clears name + other field together ✗',updateDoc(doc(A,'places/p1'),{eby:'',by:''}),false);
await T('not last editor clears editor name ✗',updateDoc(doc(A,'places/p1'),{eby:''}),false);
await T('last editor clears editor name',updateDoc(doc(A2,'places/p1'),{eby:''}),true);
// 신고 접수 알림 (rpt)
const rn=(from,to,x={})=>({to,from,n:U[from],k:'rpt',rid:'place_p1_'+from,cid:'aumovio',t:'잘못된 정보',ts:1,read:false,...x});
await T('reporter → company admin',setDoc(doc(A2,'notifs/r_place_p1_u_a2_adm_a'),rn('u_a2','adm_a')),true);
await T('reporter → operator',setDoc(doc(A2,'notifs/r_place_p1_u_a2_'+SUPER),rn('u_a2',SUPER)),true);
await T('reporter → ordinary member ✗',setDoc(doc(A2,'notifs/r_place_p1_u_a2_u_a'),rn('u_a2','u_a')),false);
await T('reporter → other company admin ✗',setDoc(doc(A2,'notifs/r_place_p1_u_a2_adm_b'),rn('u_a2','adm_b')),false);
await T('wrong company in cid ✗',setDoc(doc(A2,'notifs/r_place_p1_u_a2_adm_b'),rn('u_a2','adm_b',{cid:'ahnlab-com'})),false);
await T('someone else\'s report ✗',setDoc(doc(A,'notifs/r_place_p1_u_a2_adm_a'),rn('u_a','adm_a',{rid:'place_p1_u_a2'})),false);
await T('no such report ✗',setDoc(doc(B,'notifs/r_place_p1_u_b_adm_a'),rn('u_b','adm_a')),false);
await T('wrong doc name ✗',setDoc(doc(A,'notifs/zz1'),rn('u_a','adm_a')),false);
await T('send same notice again ✗',setDoc(doc(A2,'notifs/r_place_p1_u_a2_adm_a'),rn('u_a2','adm_a',{ts:2})),false);
await T('sender deletes notice ✗',deleteDoc(doc(A2,'notifs/r_place_p1_u_a2_adm_a')),false);
await T('admin deletes own notice',deleteDoc(doc(AD,'notifs/r_place_p1_u_a2_adm_a')),true);
// 오류·불편 신고 알림 (bug)
const bn=(from,to,rid,x={})=>({to,from,n:U[from],k:'bug',rid,t:'오류',ts:1,read:false,...x});
await T('bug sender → operator',setDoc(doc(A2,'notifs/b_bg1_'+SUPER),bn('u_a2',SUPER,'bg1')),true);
await T('bug sender → company admin ✗',setDoc(doc(A2,'notifs/b_bg1_adm_a'),bn('u_a2','adm_a','bg1')),false);
await T('someone else\'s bug ✗',setDoc(doc(A,'notifs/b_bg1_'+SUPER),bn('u_a',SUPER,'bg1')),false);
await T('operator reads own notice',(async()=>{const {getDoc}=await import('firebase/firestore');return getDoc(doc(SU,'notifs/b_bg1_'+SUPER))})(),true);
await T('others cannot read operator notice ✗',(async()=>{const {getDoc}=await import('firebase/firestore');return getDoc(doc(AD,'notifs/b_bg1_'+SUPER))})(),false);
// AI가 채운 칸 표시(ai): 사람이 고치면 빼고, 'AI로 빈칸 채우기'로 사람이 확인해 저장한 칸만 붙임 (2026-12-21)
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();
 await setDoc(doc(d,'places/p4'),{name:'국수집',co:'aumovio',cat:'한식',lat:36.5,lng:127.3,price:'',reserve:false,by:U.u_a,ts:1,uid:'u_a',hours:'11:00~21:00',menu:'국수 8천원',ai:{f:['hours','menu'],ts:5}})});
const {serverTimestamp}=await import('firebase/firestore');
const ed=(x)=>({...x,eby:U.u_a2,euid:'u_a2',ets:serverTimestamp()});
await T('edit hours + drop ai mark',updateDoc(doc(A2,'places/p4'),ed({hours:'10:00~20:00',ai:{f:['menu'],ts:5}})),true);
await T('add field to ai mark ✗',updateDoc(doc(A2,'places/p4'),ed({ai:{f:['menu','parking'],ts:5}})),false);
await T('change ai time ✗',updateDoc(doc(A2,'places/p4'),ed({ai:{f:[],ts:9}})),false);
await T('other company edits ai ✗',updateDoc(doc(B,'places/p4'),ed({ai:{f:[],ts:5}})),false);
await T('add ai mark with the field it fills',updateDoc(doc(A2,'places/p4'),ed({parking:'가게 앞 5대',ai:{f:['menu','parking'],ts:5}})),true);
await T('drop ai mark of untouched field ✗',updateDoc(doc(A2,'places/p4'),ed({ai:{f:['parking'],ts:5}})),false);
await T('ai mark on a field AI does not fill ✗',updateDoc(doc(A2,'places/p4'),ed({memo:'좋아요',ai:{f:['menu','parking','memo'],ts:5}})),false);
await env.withSecurityRulesDisabled(async c=>{await setDoc(doc(c.firestore(),'places/p6'),{name:'백반집',co:'aumovio',cat:'한식',lat:36.5,lng:127.3,price:'',reserve:false,by:U.u_a,ts:1,uid:'u_a'})});
await T('first ai mark on edit',updateDoc(doc(A2,'places/p6'),ed({menu:'백반 9천원',ai:{f:['menu'],ts:7}})),true);
const np=(id,x)=>setDoc(doc(A,'places/'+id),{name:'새집',co:'aumovio',cat:'한식',lat:36.5,lng:127.3,price:'',reserve:false,by:U.u_a,ts:1,uid:'u_a',...x});
await T('create with ai mark of filled field',np('p7',{hours:'11:00~21:00',ai:{f:['hours'],ts:1}}),true);
await T('create with ai tried, nothing found',np('p8',{ai:{f:[],ts:1}}),true);
await T('create with reserve mark but reserve off ✗',np('p9',{ai:{f:['reserve'],ts:1}}),false);
await T('create with reserve mark',np('p10',{reserve:true,ai:{f:['reserve'],ts:1}}),true);
await T('create ai mark on memo ✗',np('p11',{memo:'좋아요',ai:{f:['memo'],ts:1}}),false);
await T('create with ai extra key ✗',np('p12',{hours:'11:00~21:00',ai:{f:['hours'],ts:1,x:1}}),false);
await T('create place with ai mark of empty field ✗',setDoc(doc(A,'places/p5'),{name:'새집',co:'aumovio',cat:'한식',lat:36.5,lng:127.3,price:'',reserve:false,by:U.u_a,ts:1,uid:'u_a',ai:{f:['hours'],ts:1}}),false);
// AI 채우기 하루 사용 횟수(aiuse): 나만 읽고, 아무도 못 씀
await env.withSecurityRulesDisabled(async c=>{await setDoc(doc(c.firestore(),'aiuse/u_a'),{d:'2026-12-21',n:3})});
{const {getDoc}=await import('firebase/firestore');
 await T('read my ai count',getDoc(doc(A,'aiuse/u_a')),true);
 await T('read other ai count ✗',getDoc(doc(A2,'aiuse/u_a')),false);
 await T('reset my ai count ✗',setDoc(doc(A,'aiuse/u_a'),{d:'2026-12-21',n:0}),false);
 await T('make ai count ✗',setDoc(doc(A2,'aiuse/u_a2'),{d:'2026-12-21',n:0}),false);
 // 시험 계정: 자기 횟수만 읽고, 쓰지는 못함
 await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();
  await setDoc(doc(d,'members/tst_a'),{co:'aumovio',via:'admin',by:SUPER,ts:1});
  await setDoc(doc(d,'testers/tst_a'),{co:'aumovio',email:'tester-aumovio-ab12cd@example.com',pw:'x'.repeat(20),by:SUPER,ts:1});
  await setDoc(doc(d,'users/tst_a'),{team:'시험 계정',co:'aumovio',agree:1,ts:1});
  await setDoc(doc(d,'aiuse/tst_a'),{d:'2026-12-21',n:1});});
 const TS=env.authenticatedContext('tst_a',{email:'tester-aumovio-ab12cd@example.com',email_verified:false}).firestore();
 const NV=env.authenticatedContext('nv_a',{email:'nv@aumovio.com',email_verified:false}).firestore();
 await T('tester reads own ai count',getDoc(doc(TS,'aiuse/tst_a')),true);
 await T('tester reads other ai count ✗',getDoc(doc(TS,'aiuse/u_a')),false);
 await T('tester resets ai count ✗',setDoc(doc(TS,'aiuse/tst_a'),{d:'2026-12-21',n:0}),false);
 await T('unverified non-tester reads ai count ✗',getDoc(doc(NV,'aiuse/nv_a')),false);}
console.log(fail?`실패 ${fail}`:'모두 통과');await env.cleanup();process.exit(fail?1:0);
