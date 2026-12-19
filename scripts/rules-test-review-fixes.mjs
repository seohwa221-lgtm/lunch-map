// 코드 리뷰에서 찾은 보안 문제 수정 시험 (2026-12-19)
// 1) 예전 사진을 후기에 붙이기: 사진 주인만, 후기와 공개 범위가 같을 때만
// 2) 좋아요·댓글 알림: 실제 좋아요·댓글이 있을 때만, 정해진 문서 이름으로 한 장씩. 댓글 좋아요(clike)는 못 만듦
// 3) 쓸 수 없게 된 대표 사진 비우기(coverDrop): 사진 삭제·나만 보기와 같은 묶음에서
// 4) 후기 공개 범위 바꾸기: 후기·댓글·사진을 한 묶음으로, 사진은 후기와 같은 범위만
// 5) 카카오 가게 문서 이름 k+ID는 아우모비오만
// 6) 댓글 수(cc)는 같은 묶음에서 댓글을 실제로 쓰거나 지울 때만
// 7) 신고의 회사(co)는 신고한 글의 실제 회사
// 실행: npm i firebase-tools@14 @firebase/rules-unit-testing firebase@11 --legacy-peer-deps && npx firebase emulators:exec --only firestore --project demo-fix 'node scripts/rules-test-review-fixes.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {doc,setDoc,updateDoc,deleteDoc,writeBatch,increment} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-fix',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
await env.clearFirestore();
const S=(p,v)=>env.withSecurityRulesDisabled(c=>setDoc(doc(c.firestore(),p),v));
const th=c=>'data:image/jpeg;base64,'+c.repeat(40);
const co=(name,dom,admins)=>({name,origin:'본사',lat:36.5,lng:127.3,domains:[dom],uid:'x',ts:1,admins});
const place={co:'aumovio',cat:'한식',lat:36.5,lng:127.3,price:'',reserve:false,by:'개발 · 김가',ts:1,uid:'u_a',name:'시험식당'};
const rev=(o={})=>({pid:'p1',n:'개발 · 김가',s:4,t:'맛있어요',d:'12.19',ts:1,uid:'u_a',co:'aumovio',vis:'all',likes:[],lc:0,cc:0,...o});
const ph=(o={})=>({pid:'p1',th:th('A'),uid:'u_a',by:'개발 · 김가',ts:1,likes:[],lc:0,co:'aumovio',vis:'all',...o});
const cmt=(o={})=>({rid:'r1',co:'aumovio',vis:'all',uid:'u_a2',n:'기획 · 박가',t:'댓글',ts:1,...o});

await S('domains/aumovio.com',{co:'aumovio'});await S('domains/ahnlab.com',{co:'ahnlab'});
await S('companies/aumovio',co('A','aumovio.com',['adm_a']));await S('companies/ahnlab',co('B','ahnlab.com',['adm_b']));
for(const [u,t,c] of [['u_a','개발 · 김가','aumovio'],['u_a2','기획 · 박가','aumovio'],['adm_a','관리 · 최가','aumovio'],['u_b','보안 · 이가','ahnlab']])
 await S('users/'+u,{team:t,nm:t.split(' · ')[1],dept:t.split(' · ')[0],co:c,agree:1,ts:1});
await S('places/p1',place);
await S('places/pb',{...place,co:'ahnlab',uid:'u_b',by:'보안 · 이가'});

const ctx=(uid,email)=>env.authenticatedContext(uid,{email,email_verified:true}).firestore();
const A=ctx('u_a','kim@aumovio.com'),A2=ctx('u_a2','park@aumovio.com'),AD=ctx('adm_a','choi@aumovio.com'),B=ctx('u_b','lee@ahnlab.com');
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,160))}};

// ---------- 1) 예전 사진을 후기에 붙이기 ----------
await S('reviews/rme',rev({vis:'me'}));
await S('reviews/rall',rev({vis:'all'}));
await S('photos/loose',ph({vis:'all'}));
await T('1 다른 사람이 남의 사진을 후기에 붙이기 ✗',updateDoc(doc(A2,'photos/loose'),{rid:'rall'}),false);
await T('1 주인: 공개 범위가 다른 후기(나만 보기)에 붙이기 ✗',updateDoc(doc(A,'photos/loose'),{rid:'rme'}),false);
await T('1 주인: 같은 범위 후기에 붙이기',updateDoc(doc(A,'photos/loose'),{rid:'rall'}),true);

// ---------- 2) 알림 ----------
await S('reviews/r1',rev({vis:'all'}));
await S('reviews/rco',rev({vis:'co'}));
const nt=(k,rid,o={})=>({to:'u_a',from:'u_a2',n:'기획 · 박가',k,rid,t:'',ts:1,read:false,...o});
await T('2 좋아요 알림 아무 이름으로 ✗',setDoc(doc(A2,'notifs','rand1'),nt('like','r1')),false);
await T('2 좋아요 안 눌렀는데 좋아요 알림 ✗',setDoc(doc(A2,'notifs','l_u_a2_r1'),nt('like','r1')),false);
await updateDoc(doc(A2,'reviews/r1'),{likes:['u_a2'],lc:1});
await T('2 좋아요 누른 뒤 좋아요 알림',setDoc(doc(A2,'notifs','l_u_a2_r1'),nt('like','r1')),true);
await T('2 같은 좋아요 알림 또 만들기 ✗',setDoc(doc(A2,'notifs','l_u_a2_r1'),nt('like','r1',{ts:2})),false);
await T('2 보낸 사람이 좋아요 알림 지우기 ✗ (지우고 다시 보내기 막음)',deleteDoc(doc(A2,'notifs','l_u_a2_r1')),false);
await S('reviews/rco2',rev({vis:'co',likes:['u_b'],lc:1}));
await T('2 다른 회사 사람: 못 보는 후기(우리 회사만)에 좋아요 알림 ✗',setDoc(doc(B,'notifs','l_u_b_rco2'),nt('like','rco2',{from:'u_b',n:'보안 · 이가'})),false);
await T('2 댓글 없이 댓글 알림 ✗',setDoc(doc(A2,'notifs','c_nope'),nt('comment','r1',{cid:'nope'})),false);
await T('2 댓글 알림 아무 이름으로 ✗',setDoc(doc(A2,'notifs','rand2'),nt('comment','r1')),false);
await S('comments/cA',cmt({uid:'u_a'}));
await T('2 남이 쓴 댓글로 댓글 알림 ✗',setDoc(doc(A2,'notifs','c_cA'),nt('comment','r1',{cid:'cA'})),false);
await S('comments/cB',cmt());
await T('2 다른 후기 번호로 댓글 알림 ✗',setDoc(doc(A2,'notifs','c_cB'),nt('comment','rco',{cid:'cB'})),false);
await T('2 내가 쓴 댓글로 댓글 알림',setDoc(doc(A2,'notifs','c_cB'),nt('comment','r1',{cid:'cB'})),true);
await S('comments/cC',cmt({uid:'u_a'}));
await T('2 댓글 좋아요(clike) 알림 ✗',setDoc(doc(A2,'notifs','x1'),nt('clike','cC')),false);

// ---------- 6) 댓글 수 ----------
await S('reviews/rc',rev({vis:'all',cc:1}));
await S('comments/old1',cmt({rid:'rc'}));
await T('6 댓글 없이 댓글 수 +1 ✗',updateDoc(doc(A2,'reviews/rc'),{cc:increment(1)}),false);
await T('6 댓글 없이 댓글 수 -1 ✗',updateDoc(doc(A2,'reviews/rc'),{cc:increment(-1),lcm:'old1'}),false);
await T('6 이미 있는 댓글 번호로 +1 ✗',updateDoc(doc(A2,'reviews/rc'),{cc:increment(1),lcm:'old1'}),false);
{const b=writeBatch(A2);b.set(doc(A2,'comments/new1'),cmt({rid:'r1'}));b.update(doc(A2,'reviews/rc'),{cc:increment(1),lcm:'new1'});
 await T('6 다른 후기의 댓글로 +1 ✗',b.commit(),false)}
{const b=writeBatch(A2);b.set(doc(A2,'comments/new2'),cmt({rid:'rc'}));b.update(doc(A2,'reviews/rc'),{cc:increment(1),lcm:'new2'});
 await T('6 댓글 쓰기 + 댓글 수 +1 (한 묶음)',b.commit(),true)}
{const b=writeBatch(A2);b.delete(doc(A2,'comments/new2'));b.update(doc(A2,'reviews/rc'),{cc:increment(-1),lcm:'new2'});
 await T('6 댓글 지우기 + 댓글 수 -1 (한 묶음)',b.commit(),true)}
{const b=writeBatch(A2);b.set(doc(A2,'comments/new3'),cmt({rid:'rc'}));b.update(doc(A2,'reviews/rc'),{cc:increment(2),lcm:'new3'});
 await T('6 댓글 하나에 댓글 수 +2 ✗',b.commit(),false)}

// ---------- 4) 후기 공개 범위 바꾸기 (한 묶음) ----------
await S('reviews/rv',rev({vis:'all'}));
await S('photos/pv',ph({vis:'all',rid:'rv'}));
await S('comments/cv',cmt({rid:'rv'}));
await T('4 후기는 그대로 두고 사진만 나만 보기로 ✗ (후기와 범위가 달라짐)',updateDoc(doc(A,'photos/pv'),{vis:'me',uid:'u_a'}),false);
await T('4 후기는 그대로 두고 댓글만 나만 보기로 ✗',updateDoc(doc(A,'comments/cv'),{vis:'me',ru:'u_a'}),false);
{const b=writeBatch(A);b.update(doc(A,'reviews/rv'),{vis:'me'});b.update(doc(A,'photos/pv'),{vis:'co',uid:'u_a'});
 await T('4 후기는 나만 보기, 사진은 우리 회사만 ✗',b.commit(),false)}
{const b=writeBatch(A);b.update(doc(A,'reviews/rv'),{vis:'me'});b.update(doc(A,'photos/pv'),{vis:'me',uid:'u_a'});b.update(doc(A,'comments/cv'),{vis:'me',ru:'u_a'});
 await T('4 후기·사진·댓글을 한 묶음으로 나만 보기',b.commit(),true)}

// ---------- 3) 대표 사진 비우기 ----------
await S('photos/cv1',ph({vis:'all',th:th('C')}));await S('photoData/cv1',{img:th('X'),uid:'u_a'});await S('photoMd/cv1',{img:th('X'),uid:'u_a'});
await S('places/p1',{...place,cover:th('C'),coverId:'cv1'});
await T('3 아직 쓸 수 있는 대표 사진 비우기: 다른 회사 사람 ✗',updateDoc(doc(B,'places/p1'),{cover:'',coverId:''}),false);
{const b=writeBatch(A);b.delete(doc(A,'photoData/cv1'));b.delete(doc(A,'photoMd/cv1'));b.delete(doc(A,'photos/cv1'));b.update(doc(A,'places/p1'),{cover:'',coverId:''});
 await T('3 대표 사진 지우기 + 대표 사진 비우기 (한 묶음)',b.commit(),true)}
await S('photos/cv2',ph({vis:'all',th:th('D'),rid:'rall'}));
await S('places/p1',{...place,cover:th('D'),coverId:'cv2',cpin:'cv2'});
{const b=writeBatch(A);b.update(doc(A,'places/p1'),{cover:'',coverId:'',cpin:''});
 await T('3 고정된 대표 사진이 그대로인데 비우기 ✗',b.commit(),false)}
{const b=writeBatch(A);b.update(doc(A,'reviews/rall'),{vis:'me'});b.update(doc(A,'photos/cv2'),{vis:'me',uid:'u_a'});b.update(doc(A,'places/p1'),{cover:'',coverId:'',cpin:''});
 await T('3 고정된 대표 사진을 나만 보기로 + 대표·고정 비우기 (한 묶음)',b.commit(),true)}
await S('photos/cv3',ph({vis:'all',th:th('E')}));
await S('places/pb',{...place,co:'ahnlab',uid:'u_b',by:'보안 · 이가',cover:th('E'),coverId:'cv3'});
{const b=writeBatch(AD);b.update(doc(AD,'photos/cv3'),{hid:true});b.update(doc(AD,'places/pb'),{cover:'',coverId:''});
 await T('3 관리자: 사진 숨기기 + 다른 회사 가게의 대표 사진 비우기',b.commit(),true)}
await T('3 비우면서 다른 칸도 바꾸기 ✗',updateDoc(doc(A,'places/p1'),{cover:'',coverId:'',memo:'x'}),false);

// ---------- 5) 카카오 가게 문서 이름 ----------
// 카카오 가게는 이름을 저장하지 않음
const kpl=(c,u,by)=>{const x={...place,co:c,uid:u,by,kid:'12345',kurl:'https://place.map.kakao.com/12345'};delete x.name;return x};
await T('5 다른 회사가 k+ID로 만들기 ✗',setDoc(doc(B,'places/k12345'),kpl('ahnlab','u_b','보안 · 이가')),false);
await T('5 다른 회사는 회사번호_k+ID',setDoc(doc(B,'places/ahnlab_k12345'),kpl('ahnlab','u_b','보안 · 이가')),true);
await T('5 아우모비오는 k+ID',setDoc(doc(A,'places/k12345'),kpl('aumovio','u_a','개발 · 김가')),true);

// ---------- 7) 신고 ----------
const rp=(t,id,c,u)=>({t,id,uid:u,why:'기타',ts:1,co:c});
await T('7 후기 신고: 실제 회사와 다른 회사로 ✗',setDoc(doc(A2,'reports','review_r1_u_a2'),rp('review','r1','ahnlab','u_a2')),false);
await T('7 후기 신고: 실제 회사로',setDoc(doc(A2,'reports','review_r1_u_a2'),rp('review','r1','aumovio','u_a2')),true);
await T('7 다른 회사 사람: 못 보는 후기(우리 회사만) 신고 ✗',setDoc(doc(B,'reports','review_rco_u_b'),rp('review','rco','aumovio','u_b')),false);
await T('7 다른 회사 사람: 전체 공개 후기 신고',setDoc(doc(B,'reports','review_r1_u_b'),rp('review','r1','aumovio','u_b')),true);
await T('7 가게 신고: 다른 회사로 ✗',setDoc(doc(A2,'reports','place_p1_u_a2'),rp('place','p1','ahnlab','u_a2')),false);
await T('7 가게 신고: 실제 회사로',setDoc(doc(B,'reports','place_p1_u_b'),rp('place','p1','aumovio','u_b')),true);
await T('7 사진 신고: 실제 회사로',setDoc(doc(B,'reports','photo_loose_u_b'),rp('photo','loose','aumovio','u_b')),true);
await T('7 댓글 신고: 다른 회사로 ✗',setDoc(doc(A,'reports','comment_cB_u_a'),rp('comment','cB','ahnlab','u_a')),false);
await T('7 댓글 신고: 실제 회사로',setDoc(doc(A,'reports','comment_cB_u_a'),rp('comment','cB','aumovio','u_a')),true);
await T('7 사용자 신고: 실제 회사로',setDoc(doc(A,'reports','user_u_b_u_a'),rp('user','u_b','ahnlab','u_a')),true);
await T('7 사용자 신고: 다른 회사로 ✗',setDoc(doc(B,'reports','user_u_a_u_b'),rp('user','u_a','ahnlab','u_b')),false);

await env.cleanup();
console.log(fail?`${fail} FAIL`:'ALL PASS');process.exit(fail?1:0);
