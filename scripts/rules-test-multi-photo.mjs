// 사진 여러 장 한 번에 올리기 시험: 한 장씩 차례로(사진마다 photos·photoMd·photoData 묶음 쓰기 1번) 10장을 올려도
// 규칙에 막히지 않는지, 크기 제한에 딱 맞춘 사진도 통과하는지, 크기를 넘으면 막히는지 검사
// 실행: npm i firebase-tools@14 @firebase/rules-unit-testing firebase@11 --legacy-peer-deps && npx firebase emulators:exec --only firestore --project demo-gm 'node scripts/rules-test-multi-photo.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {collection,doc,setDoc,writeBatch,getDocs,query,where} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-gm',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});
 await S('companies/aumovio',{name:'A',origin:'o',lat:36,lng:127,domains:['aumovio.com'],uid:'x',ts:1});
 await S('users/u_a',{team:'개발 · 김가'});
 await S('places/p1',{name:'x',cat:'한식',lng:127,lat:36,co:'aumovio'});
 await S('reviews/r1',{pid:'p1',n:'n',s:5,t:'hello',d:'d',ts:1,uid:'u_a',co:'aumovio',vis:'all'});
});
const A=env.authenticatedContext('u_a',{email:'kim@aumovio.com',email_verified:true}).firestore();
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,160))}};
const jp=n=>'data:image/jpeg;base64,'+'A'.repeat(n-23);
/* 앱의 uploadPhoto와 같은 모양으로 한 장 올리기 */
const up=(o={},sz={})=>{const ref=doc(collection(A,'photos'));const b=writeBatch(A);
 b.set(ref,{pid:'p1',th:jp(sz.th||28000),uid:'u_a',by:'개발 · 김가',ts:Date.now(),likes:[],lc:0,co:'aumovio',vis:'all',...o});
 b.set(doc(A,'photoData',ref.id),{img:jp(sz.img||400000),uid:'u_a'});
 b.set(doc(A,'photoMd',ref.id),{img:jp(sz.md||118000),uid:'u_a'});
 return b.commit()};
// 상세 화면 [+ 사진 올리기]로 10장 연달아 (가게 소개 사진 k:'pl')
for(let i=1;i<=10;i++)await T(`detail pick ${i}/10 (max size)`,up({k:'pl'}),true);
// 후기 쓰기로 6장 연달아 (후기에 첨부)
for(let i=1;i<=6;i++)await T(`review pick ${i}/6`,up({rid:'r1'}),true);
// 크기를 넘으면 막힘
await T('photoData over 400000 ✗',up({},{img:400001}),false);
await T('photoMd over 120000 ✗',up({},{md:120001}),false);
await T('th over 30000 ✗',up({},{th:30001}),false);
const n=(await getDocs(query(collection(A,'photos'),where('pid','==','p1'),where('vis','==','all')))).size;
await T('16 photos saved',Promise.resolve(n===16?1:Promise.reject(new Error('count '+n))),true);
await env.cleanup();
console.log(fail?`${fail} FAIL`:'ALL PASS');process.exit(fail?1:0);
