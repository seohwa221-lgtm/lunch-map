// 같이 먹을 사람 초대(ivs) 보안 시험: 초대한 사람·받은 사람 둘만 읽음, 같은 회사 사람만 초대, 시험 계정은 못 보내고 못 받음,
// 받은 사람만 같이 먹기·거절(모임 시각 10분 뒤까지), 초대한 사람만 취소, 초대 알림은 실제 초대에 대해서만 종류별로 한 장
// 실행: npm i firebase-tools@14 @firebase/rules-unit-testing firebase@11 --legacy-peer-deps && npx firebase emulators:exec --only firestore --project demo-iv 'node scripts/rules-test-invites.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {collection,query,where,getDocs,getDoc,doc,setDoc,updateDoc,deleteDoc,writeBatch} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-iv',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
const SUPER='eCz6kMRV6XWWYydBk6g5kGGOtR73';
const NOW=Date.now(),DAY=new Date(NOW+9*3600e3).toISOString().slice(0,10);
const U={u_a:'개발 · 김가',u_a2:'영업 · 박다',u_a3:'품질 · 정마',u_b:'보안 · 이나',adm_a:'관리 · 최사',t_a:'시험 · 계정'};
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});await S('domains/ahnlab.com',{co:'ahnlab-com'});
 await S('companies/aumovio',{name:'A',origin:'본사',lat:36.5,lng:127.3,domains:['aumovio.com'],uid:'x',ts:1,admins:['adm_a']});
 await S('companies/ahnlab-com',{name:'B',origin:'판교',lat:37.4,lng:127.1,domains:['ahnlab.com'],uid:'x',ts:1,admins:['adm_b']});
 await S('sites/aumovio--seoul1',{co:'aumovio',name:'서울',addr:'서울',lat:37.5,lng:127.0,uid:'adm_a',ts:1});
 await S('sites/ahnlab-com--x1y2',{co:'ahnlab-com',name:'B2',addr:'',lat:37.3,lng:127.0,uid:'adm_b',ts:1});
 await S('places/k123',{co:'aumovio',cat:'한식',lat:36.5,lng:127.3,price:'',reserve:false,by:'x',ts:1,uid:'x',kid:'123'});
 await S('places/ahnlab-com_k9',{co:'ahnlab-com',cat:'한식',lat:37.4,lng:127.1,price:'',reserve:false,by:'x',ts:1,uid:'x',kid:'9'});
 for(const [uid,team] of Object.entries(U))await S('users/'+uid,{team,co:uid==='u_b'?'ahnlab-com':'aumovio',agree:1,ts:1});
 // 시험 계정(보기 전용): testers 문서 + 소속 members
 await S('testers/t_a',{co:'aumovio',ts:1});await S('members/t_a',{co:'aumovio',via:'admin',ts:1});
 const base={co:'aumovio',site:'aumovio',uid:'u_a2',n:U.u_a2,to:'u_a',tn:U.u_a,g:'grpOld01',pid:'',pn:'국밥집',day:DAY,t:'',st:'w',cx:false,ts:1};
 await S('ivs/old',{...base,at:NOW-3600e3});                       // 지난 초대 (A2 → A)
 await S('ivs/gone',{...base,at:NOW+3600e3,cx:true});              // 취소된 초대 (A2 → A)
 await S('ivs/toA',{...base,at:NOW+3600e3});                       // A2 → A (기다리는 중)
 await S('ivs/toA3',{...base,to:'u_a3',tn:U.u_a3,at:NOW+3600e3});  // A2 → A3 (같은 묶음)
});
const ctx=(uid,email)=>env.authenticatedContext(uid,{email,email_verified:true}).firestore();
const A=ctx('u_a','kim@aumovio.com'),A2=ctx('u_a2','park@aumovio.com'),A3=ctx('u_a3','jung@aumovio.com'),
 B=ctx('u_b','lee@ahnlab.com'),AD=ctx('adm_a','boss@aumovio.com'),SU=ctx(SUPER,'seohwa@gmail.com'),G=env.unauthenticatedContext().firestore(),
 TS=env.authenticatedContext('t_a',{email:'tester@lunchmap-guest.test',email_verified:false}).firestore(),
 NV=env.authenticatedContext('u_nv',{email:'nv@aumovio.com',email_verified:false}).firestore();
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,160))}};
const iv=(x={})=>({co:'aumovio',site:'aumovio',uid:'u_a',n:U.u_a,to:'u_a2',tn:U.u_a2,g:'grpA0001',pid:'',pn:'국밥집',at:NOW+3600e3,day:DAY,t:'',st:'w',cx:false,ts:NOW,...x});
const nt=(x={})=>({to:'u_a2',from:'u_a',n:U.u_a,k:'inv',rid:'i1',t:'12:00',ts:NOW,read:false,...x});

// ---- 초대 만들기 ----
await T('A invite A2 (free text place)',setDoc(doc(A,'ivs/i1'),iv()),true);
await T('A invite A3 same group (registered place)',setDoc(doc(A,'ivs/i2'),iv({to:'u_a3',tn:U.u_a3,pid:'k123',pn:''})),true);
await T('A invite at other workplace site',setDoc(doc(A,'ivs/i3'),iv({site:'aumovio--seoul1',g:'grpA0002'})),true);
await T('A invite with kakao place (kid+kq)',setDoc(doc(A,'ivs/i4'),iv({pn:'',kid:'777',kq:'짬뽕',g:'grpA0003'})),true);
await T('A invite in one batch (2 people)',(async()=>{const b=writeBatch(A);b.set(doc(A,'ivs/i5'),iv({g:'grpA0004'}));b.set(doc(A,'ivs/i6'),iv({to:'u_a3',tn:U.u_a3,g:'grpA0004'}));await b.commit()})(),true);
await T('A invite other company person ✗',setDoc(doc(A,'ivs/x1'),iv({to:'u_b',tn:U.u_b})),false);
await T('A invite self ✗',setDoc(doc(A,'ivs/x2'),iv({to:'u_a',tn:U.u_a})),false);
await T('A invite nobody (no profile) ✗',setDoc(doc(A,'ivs/x3'),iv({to:'u_zz',tn:''})),false);
await T('A invite tester account ✗',setDoc(doc(A,'ivs/x4'),iv({to:'t_a',tn:U.t_a})),false);
await T('A invite as someone else ✗',setDoc(doc(A,'ivs/x5'),iv({uid:'u_a2',n:U.u_a2,to:'u_a3'})),false);
await T('A fake name ✗',setDoc(doc(A,'ivs/x6'),iv({n:'가짜'})),false);
await T('A already accepted ✗',setDoc(doc(A,'ivs/x7'),iv({st:'y'})),false);
await T('A already cancelled ✗',setDoc(doc(A,'ivs/x8'),iv({cx:true})),false);
await T('A for other co ✗',setDoc(doc(A,'ivs/x9'),iv({co:'ahnlab-com',site:'ahnlab-com'})),false);
await T('A other co site ✗',setDoc(doc(A,'ivs/x10'),iv({site:'ahnlab-com--x1y2'})),false);
await T('A registered place with stored name ✗',setDoc(doc(A,'ivs/x11'),iv({pid:'k123',pn:'가게'})),false);
await T('A other co place ✗',setDoc(doc(A,'ivs/x12'),iv({pid:'ahnlab-com_k9',pn:''})),false);
await T('A kakao place with name ✗',setDoc(doc(A,'ivs/x13'),iv({pn:'짬뽕집',kid:'777',kq:'짬뽕'})),false);
await T('A no place ✗',setDoc(doc(A,'ivs/x14'),iv({pn:''})),false);
await T('A time in the past ✗',setDoc(doc(A,'ivs/x15'),iv({at:NOW-3600e3})),false);
await T('A time 2 days ahead ✗',setDoc(doc(A,'ivs/x16'),iv({at:NOW+48*3600e3})),false);
await T('A bad group id ✗',setDoc(doc(A,'ivs/x17'),iv({g:'a/b'})),false);
await T('A extra field ✗',setDoc(doc(A,'ivs/x18'),iv({hack:1})),false);
await T('A long note ✗',setDoc(doc(A,'ivs/x19'),iv({t:'가'.repeat(41)})),false);
await T('tester sends invite ✗',setDoc(doc(TS,'ivs/x20'),iv({uid:'t_a',n:U.t_a})),false);
await T('unverified sends ✗',setDoc(doc(NV,'ivs/x21'),iv({uid:'u_nv'})),false);
await T('guest sends ✗',setDoc(doc(G,'ivs/x22'),iv()),false);
await T('B sends to A company ✗',setDoc(doc(B,'ivs/x23'),iv({uid:'u_b',n:U.u_b})),false);

// ---- 읽기: 초대한 사람·받은 사람만 ----
await T('host A reads own invite',getDoc(doc(A,'ivs/i1')),true);
await T('invitee A2 reads invite',getDoc(doc(A2,'ivs/i1')),true);
await T('other invitee A3 cannot read A2 invite ✗',getDoc(doc(A3,'ivs/i1')),false);
await T('same co admin cannot read ✗',getDoc(doc(AD,'ivs/i1')),false);
await T('super cannot read ✗',getDoc(doc(SU,'ivs/i1')),false);
await T('B cannot read ✗',getDoc(doc(B,'ivs/i1')),false);
await T('guest cannot read ✗',getDoc(doc(G,'ivs/i1')),false);
await T('tester cannot read ✗',getDoc(doc(TS,'ivs/i1')),false);
await T('host lists sent today',getDocs(query(collection(A,'ivs'),where('uid','==','u_a'),where('day','==',DAY))),true);
await T('invitee lists received today',getDocs(query(collection(A2,'ivs'),where('to','==','u_a2'),where('day','==',DAY))),true);
await T('list received all days (withdraw)',getDocs(query(collection(A2,'ivs'),where('to','==','u_a2'))),true);
await T('list someone else received ✗',getDocs(query(collection(A3,'ivs'),where('to','==','u_a2'))),false);
await T('list whole company ✗',getDocs(query(collection(A,'ivs'),where('co','==','aumovio'))),false);
await T('admin lists company ✗',getDocs(query(collection(AD,'ivs'),where('co','==','aumovio'),where('day','==',DAY))),false);

// ---- 답하기 ----
await T('A2 answer without time ✗',updateDoc(doc(A2,'ivs/i1'),{st:'y'}),false);
await T('A2 accepts',updateDoc(doc(A2,'ivs/i1'),{st:'y',rts:NOW}),true);
await T('A2 changes mind → decline',updateDoc(doc(A2,'ivs/i1'),{st:'n',rts:NOW}),true);
await T('A2 back to waiting ✗',updateDoc(doc(A2,'ivs/i1'),{st:'w',rts:NOW}),false);
await T('A2 weird answer ✗',updateDoc(doc(A2,'ivs/i1'),{st:'maybe',rts:NOW}),false);
await T('A2 answer + move time ✗',updateDoc(doc(A2,'ivs/i1'),{st:'y',rts:NOW,at:NOW+7200e3}),false);
await T('host answers for invitee ✗',updateDoc(doc(A,'ivs/i2'),{st:'y',rts:NOW}),false);
await T('A3 answers A2 invite ✗',updateDoc(doc(A3,'ivs/i1'),{st:'y',rts:NOW}),false);
await T('A answers expired invite ✗',updateDoc(doc(A,'ivs/old'),{st:'y',rts:NOW}),false);
await T('A answers cancelled invite ✗',updateDoc(doc(A,'ivs/gone'),{st:'y',rts:NOW}),false);
await T('A accepts A2 invite (toA)',updateDoc(doc(A,'ivs/toA'),{st:'y',rts:NOW}),true);
await T('A invitee cancels (cx) ✗',updateDoc(doc(A,'ivs/toA'),{cx:true}),false);

// ---- 취소 ----
await T('host A2 cancels toA3',updateDoc(doc(A2,'ivs/toA3'),{cx:true}),true);
await T('host un-cancel ✗',updateDoc(doc(A2,'ivs/toA3'),{cx:false}),false);
await T('host cancels + changes place ✗',updateDoc(doc(A,'ivs/i3'),{cx:true,pn:'딴곳'}),false);
await T('A3 answers after cancel ✗',updateDoc(doc(A3,'ivs/toA3'),{st:'y',rts:NOW}),false);

// ---- 알림 ----
await T('host notifies invitee (inv)',setDoc(doc(A,'notifs/i_i2'),nt({to:'u_a3',rid:'i2'})),true);
await T('inv notif again (overwrite) ✗',setDoc(doc(A,'notifs/i_i2'),nt({to:'u_a3',rid:'i2'})),false);
await T('inv notif to someone not invited ✗',setDoc(doc(A,'notifs/i_i3'),nt({to:'u_a3',rid:'i3'})),false);
await T('inv notif with random id ✗',setDoc(doc(A,'notifs/zz1'),nt({rid:'i3'})),false);
await T('inv notif for other person\'s invite ✗',setDoc(doc(A3,'notifs/i_i1'),nt({from:'u_a3',n:U.u_a3,rid:'i1'})),false);
await T('inv notif for cancelled invite ✗',setDoc(doc(A2,'notifs/i_gone'),nt({to:'u_a',from:'u_a2',n:U.u_a2,rid:'gone'})),false);
await T('invitee A2 notifies decline (invn, st=n)',setDoc(doc(A2,'notifs/in_i1'),nt({to:'u_a',from:'u_a2',n:U.u_a2,k:'invn',rid:'i1'})),true);
await T('invy while st=n ✗',setDoc(doc(A2,'notifs/iy_i1'),nt({to:'u_a',from:'u_a2',n:U.u_a2,k:'invy',rid:'i1'})),false);
await T('A accepted toA → invy to A2',setDoc(doc(A,'notifs/iy_toA'),nt({to:'u_a2',from:'u_a',n:U.u_a,k:'invy',rid:'toA'})),true);
await T('invy to wrong person ✗',setDoc(doc(A,'notifs/iy_x'),nt({to:'u_a3',from:'u_a',n:U.u_a,k:'invy',rid:'toA'})),false);
await T('host fakes invitee answer ✗',setDoc(doc(A2,'notifs/iy_toA'),nt({to:'u_a',from:'u_a2',n:U.u_a2,k:'invy',rid:'toA'})),false);
await T('host A2 notifies cancel (invx)',setDoc(doc(A2,'notifs/ix_toA3'),nt({to:'u_a3',from:'u_a2',n:U.u_a2,k:'invx',rid:'toA3'})),true);
await T('invx for live invite ✗',setDoc(doc(A,'notifs/ix_i2'),nt({to:'u_a3',k:'invx',rid:'i2'})),false);
await T('tester sends inv notif ✗',setDoc(doc(TS,'notifs/i_i1'),nt({from:'t_a',n:U.t_a,rid:'i1'})),false);
await T('sender cannot delete inv notif ✗',deleteDoc(doc(A,'notifs/i_i2')),false);
await T('receiver reads inv notif',getDoc(doc(A3,'notifs/i_i2')),true);
await T('receiver deletes inv notif',deleteDoc(doc(A3,'notifs/i_i2')),true);

// ---- 지우기 ----
await T('A3 cannot delete A2 invite ✗',deleteDoc(doc(A3,'ivs/i1')),false);
await T('admin cannot delete ✗',deleteDoc(doc(AD,'ivs/i1')),false);
await T('invitee deletes own received invite',deleteDoc(doc(A2,'ivs/i1')),true);
await T('host deletes sent invite',deleteDoc(doc(A,'ivs/i2')),true);

await env.cleanup();
console.log(fail?`${fail} FAILED`:'all invite rules tests passed');
process.exit(fail?1:0);
