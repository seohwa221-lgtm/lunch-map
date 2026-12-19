// 관리자 관리 기능 보안 시험(2026-12-18): 회사 관리자는 자기 회사 맛집을 비공개(hid)로 돌리고 다시 공개하며,
// 자기 회사 후기·댓글을 지울 수 있고(댓글 수 cc도 하나 줄임), 일반 사용자·다른 회사 관리자는 못 하는지 검사
// 실행: npm i firebase-tools@14 @firebase/rules-unit-testing firebase@11 --legacy-peer-deps && npx firebase emulators:exec --only firestore --project demo-gm 'node scripts/rules-test-admin-moderate.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {doc,setDoc,updateDoc,deleteDoc,writeBatch,increment} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-gm',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
const SUPER='eCz6kMRV6XWWYydBk6g5kGGOtR73';
const co=(name,dom,admins)=>({name,origin:'본사',lat:36.5,lng:127.3,domains:[dom],uid:'x',ts:1,admins});
const place={co:'aumovio',cat:'한식',lat:36.5,lng:127.3,price:'',reserve:false,by:'개발 · 김가',ts:1,uid:'u_a',name:'시험식당'};
const reset=()=>env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});await S('domains/ahnlab.com',{co:'ahnlab-com'});
 await S('companies/aumovio',co('A','aumovio.com',['adm_a']));
 await S('companies/ahnlab-com',co('B','ahnlab.com',['adm_b']));
 const U=(uid,c)=>S('users/'+uid,{team:'개발 · 김가',nm:'김가',dept:'개발',co:c,agree:1,ts:1});
 await U('adm_a','aumovio');await U('adm_b','ahnlab-com');await U('u_a','aumovio');await U('u_a2','aumovio');await U('u_b','ahnlab-com');await U(SUPER,'qa');
 await S('places/c1',place);
 await S('places/c2',{...place,hid:true});
 await S('reviews/r1',{pid:'c1',n:'개발 · 김가',s:4,t:'맛있어요',d:'12.18',ts:1,uid:'u_a',co:'aumovio',vis:'co',likes:[],lc:0,cc:1});
 await S('reviews/r2',{pid:'c1',n:'개발 · 김가',s:2,t:'별로예요',d:'12.18',ts:1,uid:'u_a',co:'aumovio',vis:'all',likes:[],lc:0,cc:0});
 await S('comments/m1',{rid:'r1',co:'aumovio',vis:'co',uid:'u_a2',n:'개발 · 김가',t:'댓글',ts:1});
});
const ctx=(uid,email)=>env.authenticatedContext(uid,{email,email_verified:true}).firestore();
const AD=ctx('adm_a','boss@aumovio.com'),BD=ctx('adm_b','boss@ahnlab.com'),A=ctx('u_a','kim@aumovio.com'),A2=ctx('u_a2','park@aumovio.com'),SU=ctx(SUPER,'seohwa@gmail.com');
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,160))}};
const hide=(db,id,v)=>updateDoc(doc(db,'places',id),{hid:v});
const delCmt=db=>{const b=writeBatch(db);b.delete(doc(db,'comments/m1'));b.update(doc(db,'reviews/r1'),{cc:increment(-1),lcm:'m1'});return b.commit()};

await reset();
// 맛집 공개·비공개
await T('co admin hides own co place',hide(AD,'c1',true),true);
await T('co admin shows hidden place again',hide(AD,'c2',false),true);
await reset();
await T('super hides place',hide(SU,'c1',true),true);
await reset();
await T('member cannot hide place ✗',hide(A,'c1',true),false);
await T('member cannot unhide place ✗',hide(A,'c2',false),false);
await T('other co admin cannot hide ✗',hide(BD,'c1',true),false);
await T('admin cannot hide + change name together ✗',updateDoc(doc(AD,'places/c1'),{hid:true,name:'바뀜'}),false);
await T('hid must be bool ✗',hide(AD,'c1','yes'),false);
// 후기 삭제
await T('member cannot delete others review ✗',deleteDoc(doc(A2,'reviews/r2')),false);
await T('other co admin cannot delete review ✗',deleteDoc(doc(BD,'reviews/r2')),false);
await T('co admin deletes review',deleteDoc(doc(AD,'reviews/r2')),true);
// 댓글 삭제 + 댓글 수
await T('other member cannot delete comment ✗',deleteDoc(doc(ctx('u_b','lee@ahnlab.com'),'comments/m1')),false);
await T('other co admin cannot delete comment ✗',deleteDoc(doc(BD,'comments/m1')),false);
await T('co admin deletes comment + cc-1',delCmt(AD),true);
await reset();
await reset();
await T('super deletes comment + cc-1',delCmt(SU),true);
await env.cleanup();
console.log(fail?`${fail} FAILED`:'ALL PASS');process.exit(fail?1:0);
