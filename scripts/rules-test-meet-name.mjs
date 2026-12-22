// 모임 전용 이름(mn) 시험 (2026-12-22): 같이 먹어요 이름 창은 계정 이름(nm·team)을 안 바꾸고 mn만 저장.
// 실행: npx firebase emulators:exec --only firestore --project demo-mn 'node scripts/rules-test-meet-name.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {doc,setDoc,updateDoc} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-mn',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
await env.clearFirestore();
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});
 await S('companies/aumovio',{name:'A',origin:'본사',lat:36.5,lng:127.3,domains:['aumovio.com'],uid:'x',ts:1,admins:[]});
 await S('users/u_a',{team:'품질팀',nm:'',dept:'품질팀',co:'aumovio',agree:1,ts:1});
});
const A=env.authenticatedContext('u_a',{email:'a@aumovio.com',email_verified:true}).firestore();
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,160))}};
await T('mn만 저장',setDoc(doc(A,'users/u_a'),{mn:'박다'},{merge:true}),true);
await T('mn 형식 틀림 ✗',setDoc(doc(A,'users/u_a'),{mn:'😀'},{merge:true}),false);
await T('mn 비우기',setDoc(doc(A,'users/u_a'),{mn:''},{merge:true}),true);
console.log(fail?`${fail} FAILED`:'ALL PASS');await env.cleanup();process.exit(fail?1:0);
