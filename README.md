# 부강 점심지도

아우모비오 일렉트로닉스 세종공장 동료들이 함께 만드는 점심 맛집 지도입니다.
회사 메일로 로그인한 사람은 누구나 가게를 등록하고, 정보를 고치고, 리뷰를 남길 수 있습니다.

- 사이트: https://seohwa221-lgtm.github.io/lunch-map/
- 비용: 0원 (모든 서비스를 무료 요금제 안에서 사용)

---

## 

```mermaid
flowchart LR
  U["사용자<br/>(휴대폰·PC 브라우저)"]

  subgraph FE["프론트엔드 · index.html 한 파일"]
    UI["화면<br/>목록·상세·등록·마이페이지"]
    MAP["지도 표시<br/>MapLibre GL"]
  end

  subgraph HOST["호스팅"]
    GP["GitHub Pages<br/>index.html 배포"]
  end

  subgraph BE["백엔드 · Firebase (Spark 무료)"]
    AUTH["Authentication<br/>회사 메일 로그인·인증 메일"]
    DB["Firestore<br/>가게·리뷰·팀 이름"]
    RULES["보안 규칙<br/>firestore.rules"]
  end

  subgraph EXT["외부 지도·장소 서비스 (무료)"]
    OFM["OpenFreeMap<br/>지도 그림(타일)"]
    OSRM["OSRM<br/>차·도보 이동 시간"]
    KAKAO["카카오 장소 API<br/>식당 검색·주변 식당 점"]
  end

  U --> GP --> FE
  UI <--> AUTH
  UI <--> DB
  RULES -. 읽기·쓰기 검사 .-> DB
  MAP --> OFM
  UI --> OSRM
  UI --> KAKAO
```

서버 프로그램을 따로 두지 않았습니다. 화면(프론트엔드)이 Firebase(백엔드)와 외부 서비스에 직접 요청하고,
"누가 무엇을 쓸 수 있는지"는 Firebase 보안 규칙이 서버 쪽에서 검사합니다.

---

## 프론트엔드

| 항목 | 내용 |
|---|---|
| 파일 | `index.html` 하나 (HTML·CSS·JavaScript가 모두 들어 있음, 빌드 과정 없음) |
| 배포 | GitHub `main` 브랜치에 합치면 GitHub Pages가 몇 분 안에 자동 배포 |
| 지도 | [MapLibre GL](https://maplibre.org/) 4.7.1 + [OpenFreeMap](https://openfreemap.org/) `liberty` 스타일 |
| 글꼴 | Pretendard |
| 주요 화면 | 목록(가까운 순) · 가게 상세 · 등록/수정 · 카카오 가게 미리보기 · 출발지 · 마이페이지 · 로그인 |

### 주요 기능

- **상단 검색창**: 등록된 가게(이름·종류·메뉴·한마디)를 찾고, 그 아래에 카카오에서 찾은 가게를 "눌러서 등록" 목록으로 보여 줌. 카카오에도 없으면 지도에서 위치를 찍어 직접 등록.
- **지도 위 주변 식당**: 지도를 줌 14 이상으로 보면 카카오 음식점(주황 점)·카페(보라 점)와 이름을 표시. 누르면 미리보기와 [맛집으로 등록하기].
- **이동 시간**: 공장 입구에서 차·도보 시간을 OSRM으로 계산(차는 주차 2분 추가). 결과는 브라우저에 저장해 다시 계산하지 않음.
- **함께 고치는 가게 정보**: 이름·종류·가격대·예약 가능·위치·영업시간·대표 메뉴·주차·예약/대기·한마디를 누구나 수정. 상세 화면에 마지막 수정자(팀)와 시각 표시.
- **리뷰**: 별점 + 글. 본인 리뷰만 수정·삭제.
- **사진**: 가게마다 누구나 사진을 올리고 좋아요를 누름. 좋아요가 가장 많은 사진(같으면 먼저 올린 사진)이 목록 그림이 됨. 삭제는 올린 사람만.
- **예약·공유**: 예약 가능 가게는 카카오 전화번호·카카오맵·네이버 지도로 연결. 공유는 `#p=가게ID` 링크.
- **오늘 뭐 먹지?**: 지금 필터에 맞는 가게 중 하나를 무작위로 골라 줌.

---

## 백엔드 (Firebase 프로젝트 `bugangmatjip`, Spark 무료 요금제)

### 로그인 (Authentication)

- 방식: 이메일/비밀번호 + 인증 메일
- 허용 도메인: `@aumovio.com`, `@automotive-wan.com`
  (화면은 `index.html`의 `COMPANY_DOMAINS`, 서버 검사는 `firestore.rules`의 `signedIn()`에서 함께 바꿔야 함)
- 인증 메일을 확인하기 전에는 아무것도 읽거나 쓸 수 없음

### 데이터 (Firestore)

| 컬렉션 | 문서 ID | 주요 필드 | 누가 쓰나 |
|---|---|---|---|
| `places` (가게) | 카카오 가게는 `k+카카오 장소 ID`, 직접 등록은 `c+시각` | `name` `cat` `lat` `lng` `price` `reserve` `hours` `menu` `parking` `rinfo` `memo` · 등록자 `by` `uid` `ts` · 카카오 `kid` `kurl` · 마지막 수정 `eby` `euid` `ets` | 등록: 누구나 / 수정: 누구나 / 삭제: 등록자만 |
| `reviews` (리뷰) | 자동 | `pid`(가게) `n`(팀 이름) `s`(별점) `t`(내용) `d`(날짜) `uid` `ts` | 작성: 누구나 / 수정·삭제: 작성자만 |
| `photos` (사진 정보) | 자동 | `pid`(가게) `th`(작은 사진 240px, 약 10~25KB) `likes`(좋아요 누른 계정) `lc`(좋아요 수) `by` `uid` `ts` | 올리기·좋아요: 누구나 / 삭제: 올린 사람만 |
| `photoData` (큰 사진) | `photos`와 같은 ID | `img`(긴 쪽 1280px JPEG, 약 400KB 이하) `uid` | 올리기: 누구나 / 삭제: 올린 사람만 |
| `users` (내 정보) | 로그인 계정 ID | `team`(팀 이름) | 본인만 |

가게 문서의 `cover`·`coverId`는 좋아요 1등 사진의 작은 사진입니다. 상세 화면을 연 사람의 브라우저가 1등 사진과 다르면 맞춰 두고, 규칙은 그 값이 그 가게의 실제 사진과 똑같은지 검사합니다.

**사진을 Firestore에 저장하는 이유**: Firebase Storage(파일 저장소)는 2024년 10월부터 새 프로젝트에서 결제 수단을 등록한 Blaze 요금제가 필요합니다. 그래서 사진을 브라우저에서 줄여 글자(base64)로 Firestore에 넣습니다. Spark 무료 저장 용량 1GiB 기준 사진 약 2,500~4,000장까지 넣을 수 있습니다. 목록에는 작은 사진만 쓰고, 큰 사진은 눌렀을 때만 불러옵니다.

### 보안 규칙 (`firestore.rules`)

- 회사 메일 + 메일 인증을 마친 사람만 읽기·쓰기
- 필드 종류·글자 수·좌표 범위(세종·대전 근처) 검사
- 작성자·마지막 수정자 이름은 본인 `users` 문서의 팀 이름과 같아야 하고, 수정 시각은 서버 시각이어야 함 (다른 사람인 척 불가)
- 바꾼 규칙은 Firebase 콘솔 > Firestore Database > 규칙에 붙여 넣고 [게시]해야 적용됨 (앱 배포보다 먼저)

---

## 외부 서비스와 무료 사용량

| 서비스 | 용도 | 무료 한도·주의 |
|---|---|---|
| GitHub Pages | 사이트 호스팅 | 공개 저장소 무료 |
| Firebase Spark | 로그인·데이터·사진 | Firestore 저장 1GiB, 하루 읽기 5만·쓰기 2만, 인증 메일 하루 약 1,000통 |
| 카카오 장소 API (JavaScript 키) | 식당 검색, 주변 식당 점, 가게 전화·주소 | 키워드·카테고리 검색 하루 10만 건. 초과 시 요금이 아니라 오류. 지도를 약 500m 칸으로 나눠 처음 보는 칸만 불러와 호출을 줄임 |
| OpenFreeMap | 지도 그림 | 무료, 가입 불필요 |
| OSRM (routing.openstreetmap.de) | 이동 시간·경로 | 무료 공개 서버 |

**카카오 정책**: 카카오 검색 결과의 주소·좌표는 DB에 저장하지 않습니다. 가게 이름, 장소 ID, 카카오맵 링크만 저장합니다.
주소·전화번호·주변 식당 점은 볼 때마다 새로 불러와 화면에만 보여 줍니다. 가게 위치는 사용자가 지도에서 확인한 핀 좌표를 저장합니다.
(카카오 운영진 답변상 가게 이름 저장도 문제가 될 수 있어, 사내 서비스를 넘어 넓게 쓸 때는 다시 확인이 필요합니다.)

---

## 파일

```
lunch-map/
├─ index.html        화면 전체 (프론트엔드)
├─ firestore.rules   Firestore 보안 규칙 (백엔드 권한)
└─ README.md         이 문서
```

## 설정값 위치 (`index.html`)

| 이름 | 뜻 |
|---|---|
| `KAKAO_JS_KEY` | 카카오 JavaScript 키 (카카오 디벨로퍼스 앱에 사이트 주소 등록 필요) |
| `FIREBASE_CONFIG` | Firebase 웹 앱 연결 정보 |
| `COMPANY_DOMAINS` | 가입 가능한 회사 메일 도메인 |
| `HQ_DEFAULT`, `ORIGIN_NAME` | 출발지(공장 입구) 좌표와 이름 |

## 바꾸고 배포하는 순서

1. 작업 브랜치에서 `index.html`·`firestore.rules` 수정
2. 규칙이 바뀌었으면 Firebase 콘솔에 먼저 게시
3. Pull Request를 `main`에 합치기 → GitHub Pages 자동 배포 (휴대폰은 새로고침 필요할 수 있음)
