// 행사 QR 가입 보안 시험 (2026-12-20)
// - 운영자만 행사 QR(evq)을 켜고 끄고 기간·인원·코드를 정함
// - QR 코드를 아는 사람은 메일 인증 없이 그 회사로 들어옴 (켜짐·기간·인원 안에서만, 규칙이 서버에서 확인)
// - 이렇게 들어온 사람은 일반 이용(후기 등)만 되고, 회사 관리자로 지정될 수 없음
// 실행: npx firebase emulators:exec --only firestore --project demo-ev 'node scripts/rules-test-event-qr.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {createHash} from 'crypto';
import {doc,setDoc,updateDoc,deleteDoc,getDoc,writeBatch,Timestamp,arrayUnion} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-ev',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
await env.clearFirestore();
const hr=3600e3,at=n=>Timestamp.fromMillis(Date.now()+n*hr);
const sha=s=>createHash('sha256').update(s).digest('hex');
// 시험용 코드 (실제 발표 QR 코드와 다름: 문서에 h를 넣어 처음 코드 대신 이 코드로 시험)
const CODE='TestCodeAbc123xyz789',BAD='WrongCodeAbc123xyz78';
const SUPER_UID='eCz6kMRV6XWWYydBk6g5kGGOtR73';
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});
 await S('domains/other.com',{co:'other'});
 await S('companies/aumovio',{name:'A',origin:'본사',lat:36.5,lng:127.3,domains:['aumovio.com'],uid:'x',ts:1,admins:['adm_a']});
 await S('companies/other',{name:'B',origin:'본사',lat:36.5,lng:127.3,domains:['other.com'],uid:'y',ts:1,admins:['adm_b']});
 await S('users/adm_a',{team:'총무',nm:'',dept:'총무',co:'aumovio',agree:1,ts:1});
 await S('places/p1',{name:'가게',cat:'한식',lat:36.5,lng:127.3,co:'aumovio',uid:'adm_a',ts:1});
});
const ctx=(uid,email,ver=false)=>env.authenticatedContext(uid,{email,email_verified:ver}).firestore();
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,200))}};
const SUP=ctx(SUPER_UID,'seo@gmail.com',true),ADM=ctx('adm_a','boss@aumovio.com',true);
const evq=(o={})=>({on:true,exp:at(24),max:3,used:0,h:sha(CODE),by:SUPER_UID,ts:Date.now(),...o});
// 가입 한 묶음: 내 소속 + 사용 인원 +1
const join=async(db,uid,{co='aumovio',k=CODE,inc=1,extra={}}={})=>{
 let cur={used:0};await env.withSecurityRulesDisabled(async c=>{const x=await getDoc(doc(c.firestore(),'evq',co));if(x.exists())cur=x.data()});
 const b=writeBatch(db);b.set(doc(db,'members',uid),{co,via:'event',by:'qr',k,ts:Date.now(),...extra});
 b.update(doc(db,'evq',co),{used:(cur.used|0)+inc});return b.commit()};

// 1) 꺼져 있을 때(문서 없음): 가입 안 됨
await T('no evq doc → join ✗',join(ctx('u0','a0@gmail.com'),'u0'),false);
await T('anyone reads evq (missing ok)',getDoc(doc(ctx('u0','a0@gmail.com'),'evq/aumovio')),true);
// 2) 운영자만 켬
await T('company admin turns on ✗',setDoc(doc(ADM,'evq/aumovio'),{...evq(),by:'adm_a'}),false);
await T('plain account turns on ✗',setDoc(doc(ctx('u0','a0@gmail.com'),'evq/aumovio'),{...evq(),by:'u0'}),false);
await T('super: expiry over 31 days ✗',setDoc(doc(SUP,'evq/aumovio'),evq({exp:at(24*40)})),false);
await T('super: max over 1000 ✗',setDoc(doc(SUP,'evq/aumovio'),evq({max:5000})),false);
await T('super: bad hash ✗',setDoc(doc(SUP,'evq/aumovio'),evq({h:'xyz'})),false);
await T('super creates evq (off)',setDoc(doc(SUP,'evq/aumovio'),evq({on:false})),true);
await T('off → join ✗',join(ctx('u1','a1@gmail.com'),'u1'),false);
await T('super turns on',updateDoc(doc(SUP,'evq/aumovio'),{on:true,ts:Date.now()}),true);
// 3) 켜졌을 때
await T('wrong code ✗',join(ctx('u1','a1@gmail.com'),'u1',{k:BAD}),false);
await T('without counting +1 ✗',join(ctx('u1','a1@gmail.com'),'u1',{inc:0}),false);
await T('counting +2 ✗',join(ctx('u1','a1@gmail.com'),'u1',{inc:2}),false);
await T('member only (no counter) ✗',setDoc(doc(ctx('u1','a1@gmail.com'),'members/u1'),{co:'aumovio',via:'event',by:'qr',k:CODE,ts:1}),false);
await T('counter only (no member) ✗',updateDoc(doc(ctx('u1','a1@gmail.com'),'evq/aumovio'),{used:1}),false);
await T('someone else\'s uid ✗',join(ctx('u1','a1@gmail.com'),'u9'),false);
await T('extra field (on/admin) ✗',join(ctx('u1','a1@gmail.com'),'u1',{extra:{on:true}}),false);
await T('other company with this code ✗',join(ctx('u1','a1@gmail.com'),'u1',{co:'other'}),false);
await T('other company mail domain ✗',join(ctx('u2','x@other.com'),'u2'),false);
await T('personal mail, no verify → join',join(ctx('u1','a1@gmail.com'),'u1'),true);
await T('unverified aumovio mail → join',join(ctx('u3','c3@aumovio.com'),'u3'),true);
await T('already verified aumovio member ✗ (no need)',join(ctx('u4','c4@aumovio.com',true),'u4'),false);
await T('joiner bumps counter alone again ✗',updateDoc(doc(ctx('u1','a1@gmail.com'),'evq/aumovio'),{used:3}),false);
// 4) 들어온 사람이 할 수 있는 일 / 없는 일
const E1=ctx('u1','a1@gmail.com');
await T('event user reads own member',getDoc(doc(E1,'members/u1')),true);
await T('event user saves profile (team)',setDoc(doc(E1,'users/u1'),{team:'품질팀',dept:'품질팀',nm:'',co:'aumovio',agree:Date.now(),ts:Date.now()}),true);
await T('event user writes review',setDoc(doc(E1,'reviews/r1'),{pid:'p1',uid:'u1',n:'품질팀',s:5,t:'맛있어요',d:'2026-12-20',ts:Date.now(),co:'aumovio',vis:'co'}),true);
await T('event user changes evq ✗',updateDoc(doc(E1,'evq/aumovio'),{max:999}),false);
await T('event user reads evqKey ✗',getDoc(doc(E1,'evqKey/aumovio')),false);
await T('event user creates invite ✗',setDoc(doc(E1,'invites/ABCDEFGHJKLMN'),{co:'aumovio',uid:'u1',n:'품질팀',ts:1,exp:at(24),max:5,used:0}),false);
await T('event user makes self company admin ✗',updateDoc(doc(E1,'companies/aumovio'),{admins:arrayUnion('u1')}),false);
await T('company admin promotes event user ✗',updateDoc(doc(ADM,'companies/aumovio'),{admins:arrayUnion('u1')}),false);
await T('event user switches company ✗',updateDoc(doc(E1,'members/u1'),{co:'other'}),false);
await T('company admin removes event user',deleteDoc(doc(ADM,'members/u3')),true);
// 5) 인원 상한·기간
await T('3rd join (max 3)',join(ctx('u5','a5@gmail.com'),'u5'),true);
await T('full → join ✗',join(ctx('u6','a6@gmail.com'),'u6'),false);
await T('super raises max',updateDoc(doc(SUP,'evq/aumovio'),{max:10,ts:Date.now()}),true);
await T('after raise → join',join(ctx('u6','a6@gmail.com'),'u6'),true);
await env.withSecurityRulesDisabled(async c=>updateDoc(doc(c.firestore(),'evq/aumovio'),{exp:at(-1)}));
await T('expired → join ✗',join(ctx('u7','a7@gmail.com'),'u7'),false);
// 6) 새 코드: 예전 코드는 막힘
await T('super new code + key',(()=>{const b=writeBatch(SUP);b.update(doc(SUP,'evq/aumovio'),{h:sha('NewCodeAbc123xyz7890'),exp:at(5),ts:Date.now()});b.set(doc(SUP,'evqKey/aumovio'),{code:'NewCodeAbc123xyz7890',ts:Date.now()});return b.commit()})(),true);
await T('old code after rotate ✗',join(ctx('u7','a7@gmail.com'),'u7'),false);
await T('new code → join',join(ctx('u7','a7@gmail.com'),'u7',{k:'NewCodeAbc123xyz7890'}),true);
await T('super reads key',getDoc(doc(SUP,'evqKey/aumovio')),true);
await T('company admin reads key ✗',getDoc(doc(ADM,'evqKey/aumovio')),false);
// 7) h가 없으면 처음 코드(발표 QR)만 통과 → 시험 코드는 안 됨
await env.withSecurityRulesDisabled(async c=>setDoc(doc(c.firestore(),'evq/aumovio'),{on:true,exp:at(24),max:100,used:0,by:SUPER_UID,ts:1}));
await T('no h: test code ✗ (only default code)',join(ctx('u8','a8@gmail.com'),'u8'),false);
await T('super turns off',updateDoc(doc(SUP,'evq/aumovio'),{on:false,ts:Date.now()}),true);
await T('super deletes evq',deleteDoc(doc(SUP,'evq/aumovio')),true);

console.log(fail?`\n${fail} FAILED`:'\nALL PASSED');
await env.cleanup();process.exit(fail?1:0);
