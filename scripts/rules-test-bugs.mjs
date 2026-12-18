// 오류·불편 신고(bugs, bugImg) 시험: 로그인한 사람은 보내고 내 것만 읽음, 운영자만 모두 읽고·상태 바꾸고·지움.
// 실행: npm i firebase-tools@14 @firebase/rules-unit-testing firebase@11 --legacy-peer-deps && npx firebase emulators:exec --only firestore --project demo-gm 'node scripts/rules-test-bugs.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {doc,setDoc,updateDoc,deleteDoc,getDoc,getDocs,collection,query,where,orderBy,limit} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-gm',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
await env.clearFirestore();
const SUP='eCz6kMRV6XWWYydBk6g5kGGOtR73';
const ctx=(u,mail)=>env.authenticatedContext(u,mail?{email:mail,email_verified:true}:{}).firestore();
const A=ctx('u_a','kim@aumovio.com'),B=ctx('u_b','lee@ahnlab.com'),SU=ctx(SUP,'seo@aumovio.com'),ANON=ctx('u_anon'),NO=env.unauthenticatedContext().firestore();
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,200))}};
const bug=(uid,o={})=>({uid,em:'kim@aumovio.com',nm:'개발 · 김가',co:'aumovio',k:'bug',d:'전체 지도에서 목록이 안 열려요',env:'기기: Android',err:'',img:false,st:'new',ts:1,...o});
const img='data:image/jpeg;base64,'+'A'.repeat(400);

await T('A: 신고 보내기',setDoc(doc(A,'bugs','b1'),bug('u_a')),true);
await T('A: 이름·메일·회사 없이도 보냄',setDoc(doc(A,'bugs','b2'),{uid:'u_a',co:'',k:'ux',d:'버튼이 작아요',env:'',err:'',img:true,st:'new',ts:2}),true);
await T('A: 남의 uid로 못 보냄',setDoc(doc(A,'bugs','b3'),bug('u_b')),false);
await T('A: 남의 메일 못 적음',setDoc(doc(A,'bugs','b4'),bug('u_a',{em:'x@aumovio.com'})),false);
await T('A: 처음부터 고침 상태 못 보냄',setDoc(doc(A,'bugs','b5'),bug('u_a',{st:'fixed'})),false);
await T('A: 없는 종류 못 보냄',setDoc(doc(A,'bugs','b6'),bug('u_a',{k:'hack'})),false);
await T('A: 내용 1글자 안 됨',setDoc(doc(A,'bugs','b7'),bug('u_a',{d:'a'})),false);
await T('A: 내용 1500자 넘으면 안 됨',setDoc(doc(A,'bugs','b8'),bug('u_a',{d:'가'.repeat(1501)})),false);
await T('A: 다른 칸 못 넣음',setDoc(doc(A,'bugs','b9'),bug('u_a',{fts:5})),false);
{const {em,...r}=bug('u_anon');await T('메일 없는 계정도 보냄',setDoc(doc(ANON,'bugs','b10'),r),true);}
await T('로그인 안 함: 못 보냄',setDoc(doc(NO,'bugs','b11'),bug('x')),false);
await T('B: 보내기',setDoc(doc(B,'bugs','bb1'),bug('u_b',{em:'lee@ahnlab.com',co:'ahnlab'})),true);

await T('A: 내 신고 읽기',getDoc(doc(A,'bugs','b1')),true);
await T('A: 내 신고 목록(uid 조건)',getDocs(query(collection(A,'bugs'),where('uid','==','u_a'),limit(40))),true);
await T('A: 남의 신고 못 읽음',getDoc(doc(A,'bugs','bb1')),false);
await T('A: 전체 목록 못 읽음',getDocs(query(collection(A,'bugs'),orderBy('ts','desc'),limit(300))),false);
await T('운영자: 전체 목록',getDocs(query(collection(SU,'bugs'),orderBy('ts','desc'),limit(300))),true);

await T('A: 내 신고 상태 못 바꿈',updateDoc(doc(A,'bugs','b1'),{st:'fixed'}),false);
await T('A: 내용 못 고침',updateDoc(doc(A,'bugs','b1'),{d:'바꿈'}),false);
await T('A: 사진 실패 시 img false로',updateDoc(doc(A,'bugs','b2'),{img:false}),true);
await T('B: 남의 img 못 바꿈',updateDoc(doc(B,'bugs','b1'),{img:false}),false);
await T('운영자: 확인 중으로',updateDoc(doc(SU,'bugs','b1'),{st:'seen',fts:10}),true);
await T('운영자: 고침으로',updateDoc(doc(SU,'bugs','b1'),{st:'fixed',fts:11}),true);
await T('운영자: 다시 열기',updateDoc(doc(SU,'bugs','b1'),{st:'new',fts:0}),true);
await T('운영자: 없는 상태 안 됨',updateDoc(doc(SU,'bugs','b1'),{st:'done'}),false);
await T('운영자: 내용 못 바꿈',updateDoc(doc(SU,'bugs','b1'),{d:'xx'}),false);
await T('B: 남의 신고 못 지움',deleteDoc(doc(B,'bugs','b1')),false);

await env.withSecurityRulesDisabled(c=>setDoc(doc(c.firestore(),'bugs','b2'),bug('u_a',{img:true})));
await T('A: 내 신고에 사진',setDoc(doc(A,'bugImg','b2'),{uid:'u_a',src:img}),true);
await T('B: 남의 신고에 사진 못 붙임',setDoc(doc(B,'bugImg','b1'),{uid:'u_b',src:img}),false);
await T('A: 없는 신고에 사진 못 붙임',setDoc(doc(A,'bugImg','zz'),{uid:'u_a',src:img}),false);
await T('A: JPEG 아니면 안 됨',setDoc(doc(A,'bugImg','b1'),{uid:'u_a',src:'data:image/png;base64,AAAA'}),false);
await T('A: 30만 자 넘는 사진 안 됨',setDoc(doc(A,'bugImg','b1'),{uid:'u_a',src:'data:image/jpeg;base64,'+'A'.repeat(300000)}),false);
await T('A: 내 사진 읽기',getDoc(doc(A,'bugImg','b2')),true);
await T('B: 남의 사진 못 읽음',getDoc(doc(B,'bugImg','b2')),false);
await T('A: 사진 못 바꿈',updateDoc(doc(A,'bugImg','b2'),{src:img+'B'}),false);
await T('운영자: 사진 읽기',getDoc(doc(SU,'bugImg','b2')),true);
await T('운영자: 사진 지우기',deleteDoc(doc(SU,'bugImg','b2')),true);
await T('운영자: 신고 지우기',deleteDoc(doc(SU,'bugs','b2')),true);
await env.withSecurityRulesDisabled(async c=>{await setDoc(doc(c.firestore(),'bugs','b20'),bug('u_a',{img:true}));await setDoc(doc(c.firestore(),'bugImg','b20'),{uid:'u_a',src:img})});
await T('B: 남의 사진 못 지움',deleteDoc(doc(B,'bugImg','b20')),false);
await T('A: 탈퇴 때 내 사진 지움',deleteDoc(doc(A,'bugImg','b20')),true);
await T('A: 탈퇴 때 내 신고 지움',deleteDoc(doc(A,'bugs','b20')),true);

await env.cleanup();
console.log(fail?`실패 ${fail}`:'모두 통과');process.exit(fail?1:0);
