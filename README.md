# 부강 점심지도

아우모비오 일렉트로닉스 세종공장 기준 맛집 지도.

- 지도: OpenFreeMap (OpenStreetMap)
- 길찾기: routing.openstreetmap.de (OSRM)
- 화면: index.html 한 파일
- 식당 검색: 카카오 장소 검색(JavaScript 키). `index.html`의 `KAKAO_JS_KEY`에 키를 넣고, 카카오 디벨로퍼스 앱의 Web 플랫폼에 이 사이트 주소를 등록해야 켜집니다. 카카오 정책상 검색 결과의 주소·좌표는 저장하지 않고 장소 ID와 링크만 저장합니다.
- 동료 공유: Firebase Firestore(무료 Spark 요금제). `index.html`의 `FIREBASE_CONFIG`가 연결 정보이고, 보안 규칙은 `firestore.rules`를 Firebase 콘솔 > Firestore > 규칙에 붙여 넣어 게시합니다. 새 글 쓰기만 되고 수정·삭제는 콘솔에서만 할 수 있습니다.
