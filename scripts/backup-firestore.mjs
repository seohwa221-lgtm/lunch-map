// Firestore 전체를 JSON 파일로 내려받습니다 (서화님 계정 권한, 읽기만 함).
// 사용: gcloud auth login 후  node scripts/backup-firestore.mjs
// 결과 파일에는 개인정보가 있으니 저장소에 올리지 말고 구글 드라이브 '부강 점심지도 백업' 폴더로 옮기세요.
import {execSync} from 'child_process';
import {writeFileSync} from 'fs';
const PROJECT='bugangmatjip';
const token=execSync('gcloud auth print-access-token',{encoding:'utf8'}).trim();
const base=`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;
const H={Authorization:`Bearer ${token}`,'x-goog-user-project':PROJECT,'Content-Type':'application/json'};
async function api(url,opt){const r=await fetch(url,{headers:H,...opt});if(!r.ok)throw new Error(r.status+' '+url+' '+(await r.text()).slice(0,200));return r.json()}
// parent 아래 컬렉션 이름들
async function colIds(parent){const ids=[];let t;do{const j=await api(`${parent}:listCollectionIds`,{method:'POST',body:JSON.stringify({pageSize:100,pageToken:t})});ids.push(...(j.collectionIds||[]));t=j.nextPageToken}while(t);return ids}
const out={};let total=0;
async function dump(parent,col,key){
  const docs=[];let t;
  do{const j=await api(`${parent}/${col}?pageSize=300${t?'&pageToken='+encodeURIComponent(t):''}`);docs.push(...(j.documents||[]));t=j.nextPageToken}while(t);
  out[key]=docs;total+=docs.length;
  console.log(`${key}: ${docs.length}`);
  // 하위 컬렉션(예: dms/{id}/m)도 따라 내려갑니다
  for(const d of docs){const p=base+d.name.split('/documents')[1];for(const c of await colIds(p))await dump(p,c,key+'/'+d.name.split('/').pop()+'/'+c)}
}
for(const c of await colIds(base))await dump(base,c,c);
const f=`backup-${new Date().toISOString().slice(0,10)}.json`;
writeFileSync(f,JSON.stringify(out));
console.log(`완료: ${f} (문서 ${total}개). 드라이브 폴더로 옮기고 이 파일은 지우세요.`);
