# 부강 점심지도

아우모비오 일렉트로닉스 세종공장 기준 맛집 지도.

- 지도: OpenFreeMap (OpenStreetMap)
- 길찾기: routing.openstreetmap.de (OSRM)
- 화면: index.html 한 파일
- 식당 검색: 카카오 장소 검색(JavaScript 키). `index.html`의 `KAKAO_JS_KEY`에 키를 넣고, 카카오 디벨로퍼스 앱의 Web 플랫폼에 이 사이트 주소를 등록해야 켜집니다. 카카오 정책상 검색 결과의 주소·좌표는 저장하지 않고 장소 ID와 링크만 저장합니다.
- 동료 공유: Firebase Firestore(무료 Spark 요금제). `index.html`의 `FIREBASE_CONFIG`가 연결 정보이고, 보안 규칙은 `firestore.rules`를 Firebase 콘솔 > Firestore > 규칙에 붙여 넣어 게시합니다. 글을 쓰려면 Firebase 익명 로그인이 켜져 있어야 합니다(콘솔 > Authentication > 로그인 방법 > 익명). 사이트가 자동으로 로그인하므로 사용자는 아무것도 하지 않습니다.
- 수정·삭제: 가게와 리뷰는 그 글을 쓴 브라우저(같은 익명 계정)에서만 고치거나 지울 수 있습니다. 브라우저 데이터를 지웠거나 이전 버전에서 쓴 글은 Firebase 콘솔에서 직접 삭제합니다.
- 중복 등록 막기: 카카오에서 고른 가게는 문서 이름이 `k+카카오 장소 ID`라 같은 가게를 두 번 등록할 수 없고, 직접 등록할 때는 이름이 같고 150m 안에 있는 가게가 있으면 먼저 알려 줍니다.
