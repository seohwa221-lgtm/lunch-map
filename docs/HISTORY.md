# 작업 기록

2026년 12월 15일 밤부터 12월 17일 저녁까지 `main`에 합친 Pull Request **76개**를 정리했습니다. 각 번호를 누르면 GitHub의 해당 PR(바뀐 코드와 설명)로 갑니다.

- 시간은 한국 시간(KST) 기준, PR이 `main`에 합쳐진 시각입니다.
- 같은 PR을 두 분류에 넣지 않고, 가장 가까운 분류 하나에만 넣었습니다.
- 아직 합치지 않은 PR은 [열린 PR 목록](https://github.com/seohwa221-lgtm/lunch-map/pulls)에서 볼 수 있습니다.

## 한눈에 보기

```mermaid
timeline
  title 점심지도 작업 흐름 (2026-12-15 ~ 12-17)
  12월 15일 밤 : 첫 공유 버전 : PR 1~3 (3개)
  12월 16일 새벽 : 지도·길찾기 다듬기 : PR 4~12 (9개)
  12월 16일 낮 : 회사 메일 로그인·사진·누구나 고치는 가게 정보 : PR 13~34 (22개)
  12월 16일 밤 : 회사별 지도·피드·팔로우·관리자(큰 개편) : PR 35~40 (6개)
  12월 17일 새벽~아침 : 운영자·지도 묶기 : PR 41~47 (7개)
  12월 17일 오전 : 보안 점검·회사 고르기·명함/초대 가입·역할 나누기·규칙 자동 게시 : PR 48~60 (13개)
  12월 17일 오후 : 알림·푸시·소속 고정·지도 정리 : PR 61~77 (16개)
```

```mermaid
pie showData
  title 분류별 PR 수
  "지도·위치·길찾기" : 19
  "맛집 등록·검색·가게 정보" : 14
  "사진·후기·피드·댓글·팔로우" : 7
  "로그인·가입·회사 인증" : 11
  "운영자·회사 관리자" : 8
  "알림·휴대폰 푸시" : 1
  "데이터 저장·보안·정책·규칙 자동 게시" : 6
  "화면 다듬기·문서" : 10
```

| 분류 | PR 수 | PR 번호 |
|---|---:|---|
| 🗺️ 지도·위치·길찾기 | 19 | [#4](https://github.com/seohwa221-lgtm/lunch-map/pull/4), [#5](https://github.com/seohwa221-lgtm/lunch-map/pull/5), [#6](https://github.com/seohwa221-lgtm/lunch-map/pull/6), [#9](https://github.com/seohwa221-lgtm/lunch-map/pull/9), [#10](https://github.com/seohwa221-lgtm/lunch-map/pull/10), [#11](https://github.com/seohwa221-lgtm/lunch-map/pull/11), [#12](https://github.com/seohwa221-lgtm/lunch-map/pull/12), [#22](https://github.com/seohwa221-lgtm/lunch-map/pull/22), [#23](https://github.com/seohwa221-lgtm/lunch-map/pull/23), [#24](https://github.com/seohwa221-lgtm/lunch-map/pull/24), [#27](https://github.com/seohwa221-lgtm/lunch-map/pull/27), [#46](https://github.com/seohwa221-lgtm/lunch-map/pull/46), [#47](https://github.com/seohwa221-lgtm/lunch-map/pull/47), [#52](https://github.com/seohwa221-lgtm/lunch-map/pull/52), [#65](https://github.com/seohwa221-lgtm/lunch-map/pull/65), [#71](https://github.com/seohwa221-lgtm/lunch-map/pull/71), [#72](https://github.com/seohwa221-lgtm/lunch-map/pull/72), [#76](https://github.com/seohwa221-lgtm/lunch-map/pull/76), [#77](https://github.com/seohwa221-lgtm/lunch-map/pull/77) |
| 🍽️ 맛집 등록·검색·가게 정보 | 14 | [#1](https://github.com/seohwa221-lgtm/lunch-map/pull/1), [#3](https://github.com/seohwa221-lgtm/lunch-map/pull/3), [#13](https://github.com/seohwa221-lgtm/lunch-map/pull/13), [#18](https://github.com/seohwa221-lgtm/lunch-map/pull/18), [#20](https://github.com/seohwa221-lgtm/lunch-map/pull/20), [#21](https://github.com/seohwa221-lgtm/lunch-map/pull/21), [#32](https://github.com/seohwa221-lgtm/lunch-map/pull/32), [#33](https://github.com/seohwa221-lgtm/lunch-map/pull/33), [#43](https://github.com/seohwa221-lgtm/lunch-map/pull/43), [#44](https://github.com/seohwa221-lgtm/lunch-map/pull/44), [#66](https://github.com/seohwa221-lgtm/lunch-map/pull/66), [#68](https://github.com/seohwa221-lgtm/lunch-map/pull/68), [#73](https://github.com/seohwa221-lgtm/lunch-map/pull/73), [#74](https://github.com/seohwa221-lgtm/lunch-map/pull/74) |
| 📸 사진·후기·피드·댓글·팔로우 | 7 | [#26](https://github.com/seohwa221-lgtm/lunch-map/pull/26), [#28](https://github.com/seohwa221-lgtm/lunch-map/pull/28), [#35](https://github.com/seohwa221-lgtm/lunch-map/pull/35), [#37](https://github.com/seohwa221-lgtm/lunch-map/pull/37), [#45](https://github.com/seohwa221-lgtm/lunch-map/pull/45), [#62](https://github.com/seohwa221-lgtm/lunch-map/pull/62), [#63](https://github.com/seohwa221-lgtm/lunch-map/pull/63) |
| 🔐 로그인·가입·회사 인증 | 11 | [#15](https://github.com/seohwa221-lgtm/lunch-map/pull/15), [#16](https://github.com/seohwa221-lgtm/lunch-map/pull/16), [#34](https://github.com/seohwa221-lgtm/lunch-map/pull/34), [#38](https://github.com/seohwa221-lgtm/lunch-map/pull/38), [#40](https://github.com/seohwa221-lgtm/lunch-map/pull/40), [#49](https://github.com/seohwa221-lgtm/lunch-map/pull/49), [#50](https://github.com/seohwa221-lgtm/lunch-map/pull/50), [#51](https://github.com/seohwa221-lgtm/lunch-map/pull/51), [#64](https://github.com/seohwa221-lgtm/lunch-map/pull/64), [#67](https://github.com/seohwa221-lgtm/lunch-map/pull/67), [#69](https://github.com/seohwa221-lgtm/lunch-map/pull/69) |
| 🛠️ 운영자·회사 관리자 | 8 | [#39](https://github.com/seohwa221-lgtm/lunch-map/pull/39), [#41](https://github.com/seohwa221-lgtm/lunch-map/pull/41), [#42](https://github.com/seohwa221-lgtm/lunch-map/pull/42), [#53](https://github.com/seohwa221-lgtm/lunch-map/pull/53), [#54](https://github.com/seohwa221-lgtm/lunch-map/pull/54), [#58](https://github.com/seohwa221-lgtm/lunch-map/pull/58), [#59](https://github.com/seohwa221-lgtm/lunch-map/pull/59), [#70](https://github.com/seohwa221-lgtm/lunch-map/pull/70) |
| 🔔 알림·휴대폰 푸시 | 1 | [#61](https://github.com/seohwa221-lgtm/lunch-map/pull/61) |
| 🛡️ 데이터 저장·보안·정책·규칙 자동 게시 | 6 | [#2](https://github.com/seohwa221-lgtm/lunch-map/pull/2), [#30](https://github.com/seohwa221-lgtm/lunch-map/pull/30), [#36](https://github.com/seohwa221-lgtm/lunch-map/pull/36), [#48](https://github.com/seohwa221-lgtm/lunch-map/pull/48), [#55](https://github.com/seohwa221-lgtm/lunch-map/pull/55), [#56](https://github.com/seohwa221-lgtm/lunch-map/pull/56) |
| ✨ 화면 다듬기·문서 | 10 | [#7](https://github.com/seohwa221-lgtm/lunch-map/pull/7), [#8](https://github.com/seohwa221-lgtm/lunch-map/pull/8), [#14](https://github.com/seohwa221-lgtm/lunch-map/pull/14), [#17](https://github.com/seohwa221-lgtm/lunch-map/pull/17), [#19](https://github.com/seohwa221-lgtm/lunch-map/pull/19), [#25](https://github.com/seohwa221-lgtm/lunch-map/pull/25), [#29](https://github.com/seohwa221-lgtm/lunch-map/pull/29), [#31](https://github.com/seohwa221-lgtm/lunch-map/pull/31), [#57](https://github.com/seohwa221-lgtm/lunch-map/pull/57), [#60](https://github.com/seohwa221-lgtm/lunch-map/pull/60) |

## 날짜별 기록

### 12월 15일 밤 · 첫 공유 버전

| PR | 합친 시각 | 내용 |
|---|---|---|
| [#1](https://github.com/seohwa221-lgtm/lunch-map/pull/1) | 12-15 22:48 | 맛집 등록에 카카오 장소 검색 추가 |
| [#2](https://github.com/seohwa221-lgtm/lunch-map/pull/2) | 12-15 23:27 | 동료 공유: 맛집·리뷰를 Firebase에 저장 |
| [#3](https://github.com/seohwa221-lgtm/lunch-map/pull/3) | 12-15 23:57 | 예시 식당 정리, 중복 등록 막기, 내가 쓴 글 수정·삭제 |

### 12월 16일 새벽 · 지도·길찾기 다듬기

| PR | 합친 시각 | 내용 |
|---|---|---|
| [#4](https://github.com/seohwa221-lgtm/lunch-map/pull/4) | 12-16 00:09 | 카카오맵 길찾기 출발지 자동 지정, 핀 위치 유지, 카카오 가게 정보 표시 |
| [#5](https://github.com/seohwa221-lgtm/lunch-map/pull/5) | 12-16 00:18 | 핀을 지도에 고정, 휴대폰 길찾기 출발지 지정 |
| [#6](https://github.com/seohwa221-lgtm/lunch-map/pull/6) | 12-16 00:22 | 휴대폰 길찾기도 카카오 공식 링크 사용 |
| [#7](https://github.com/seohwa221-lgtm/lunch-map/pull/7) | 12-16 00:31 | 목록 패널 열기 편하게, 필터 줄 끝 흐리게, 검색창 간격 |
| [#8](https://github.com/seohwa221-lgtm/lunch-map/pull/8) | 12-16 00:34 | 휴대폰 목록 제목 끌 때 글자 선택 막기 |
| [#9](https://github.com/seohwa221-lgtm/lunch-map/pull/9) | 12-16 00:37 | 위치 찍기 시작 시 핀이 회사로 가지 않게 |
| [#10](https://github.com/seohwa221-lgtm/lunch-map/pull/10) | 12-16 00:40 | 가게 위치의 건물을 지도에 테두리로 표시 |
| [#11](https://github.com/seohwa221-lgtm/lunch-map/pull/11) | 12-16 00:43 | 건물 강조가 모든 건물에 칠해지던 문제 수정 |
| [#12](https://github.com/seohwa221-lgtm/lunch-map/pull/12) | 12-16 00:48 | 건물 강조를 핀이 있는 건물 하나로 제한 |

### 12월 16일 낮 · 회사 메일 로그인·사진·누구나 고치는 가게 정보

| PR | 합친 시각 | 내용 |
|---|---|---|
| [#13](https://github.com/seohwa221-lgtm/lunch-map/pull/13) | 12-16 08:22 | 가게 검색을 음식점·카페만 나오게 제한 |
| [#14](https://github.com/seohwa221-lgtm/lunch-map/pull/14) | 12-16 08:42 | 목록 머리 주황 점 잘림 수정 |
| [#15](https://github.com/seohwa221-lgtm/lunch-map/pull/15) | 12-16 08:56 | 회사 메일로만 로그인하게 변경 |
| [#16](https://github.com/seohwa221-lgtm/lunch-map/pull/16) | 12-16 09:17 | 자동 로그인, 마이페이지, 작성자 팀 이름 고정 |
| [#17](https://github.com/seohwa221-lgtm/lunch-map/pull/17) | 12-16 09:40 | 목록 출발 문구를 회사 이름으로 |
| [#18](https://github.com/seohwa221-lgtm/lunch-map/pull/18) | 12-16 09:41 | 예약·공유 버튼 구현 |
| [#19](https://github.com/seohwa221-lgtm/lunch-map/pull/19) | 12-16 09:43 | 목록 머리 출발 문구 한 줄로, 동료와 공유 중 제거 |
| [#20](https://github.com/seohwa221-lgtm/lunch-map/pull/20) | 12-16 09:56 | 가게 정보를 누구나 수정 (마지막 수정자 표시) |
| [#21](https://github.com/seohwa221-lgtm/lunch-map/pull/21) | 12-16 10:09 | 가게 추가 정보 누구나 편집 · 지도에 주변 식당 표시 · 검색창으로 등록 |
| [#22](https://github.com/seohwa221-lgtm/lunch-map/pull/22) | 12-16 10:14 | 지도 준비 코드가 중간에 멈추던 문제 수정 (카카오 점·반경 링 표시) |
| [#23](https://github.com/seohwa221-lgtm/lunch-map/pull/23) | 12-16 10:38 | 도로 번호 표지가 빈 네모로 보이던 문제 수정 |
| [#24](https://github.com/seohwa221-lgtm/lunch-map/pull/24) | 12-16 10:45 | 도로 번호 표지 숨김, 식당 점을 덜 확대해도 보이게 |
| [#25](https://github.com/seohwa221-lgtm/lunch-map/pull/25) | 12-16 10:48 | README에 앱 구조(프론트·백엔드·외부 서비스) 정리 |
| [#26](https://github.com/seohwa221-lgtm/lunch-map/pull/26) | 12-16 11:34 | 가게 사진 올리기·좋아요, 좋아요 1등 사진을 목록 그림으로 |
| [#27](https://github.com/seohwa221-lgtm/lunch-map/pull/27) | 12-16 11:51 | 지도 핀에도 대표 사진 표시 |
| [#28](https://github.com/seohwa221-lgtm/lunch-map/pull/28) | 12-16 13:29 | 건물 하나만 칠하기 · 리뷰에 사진 첨부 |
| [#29](https://github.com/seohwa221-lgtm/lunch-map/pull/29) | 12-16 14:03 | 로그인 전 첫 화면: 사내 전용·회사 인증 안내 |
| [#30](https://github.com/seohwa221-lgtm/lunch-map/pull/30) | 12-16 15:01 | 카카오 정책 맞추기 + 가게·리뷰·사진 신고 |
| [#31](https://github.com/seohwa221-lgtm/lunch-map/pull/31) | 12-16 15:09 | 로그인 화면 Enter 시 비밀번호 사라짐 수정 |
| [#32](https://github.com/seohwa221-lgtm/lunch-map/pull/32) | 12-16 15:14 | 검색창: 업종어로 주변 가게 여러 곳, 입력 중 자동 검색 |
| [#33](https://github.com/seohwa221-lgtm/lunch-map/pull/33) | 12-16 18:50 | 가게 등록·수정: 세부정보 원클릭 버튼, 영업시간 시·분 선택 |
| [#34](https://github.com/seohwa221-lgtm/lunch-map/pull/34) | 12-16 19:26 | 로그인 없이 맛집 둘러보기, 쓸 때만 로그인 |

### 12월 16일 밤 · 회사별 지도·피드·팔로우·관리자(큰 개편)

| PR | 합친 시각 | 내용 |
|---|---|---|
| [#35](https://github.com/seohwa221-lgtm/lunch-map/pull/35) | 12-16 22:26 | 회사별 지도·피드·프로필·팔로우·알림·관리자 화면 |
| [#36](https://github.com/seohwa221-lgtm/lunch-map/pull/36) | 12-16 22:33 | 기존 사용자 동의 화면, 없어진 가게 표시 |
| [#37](https://github.com/seohwa221-lgtm/lunch-map/pull/37) | 12-16 22:38 | 피드의 카카오 가게 이름 바로 표시 |
| [#38](https://github.com/seohwa221-lgtm/lunch-map/pull/38) | 12-16 23:45 | 비로그인 정보 수정: 로그인 창 대신 안내 문구 |
| [#39](https://github.com/seohwa221-lgtm/lunch-map/pull/39) | 12-16 23:47 | 다른 회사 가입 점검용 시험 계정 |
| [#40](https://github.com/seohwa221-lgtm/lunch-map/pull/40) | 12-16 23:48 | 비로그인 쓰기 버튼: 로그인 창 대신 안내 문구 |

### 12월 17일 새벽~아침 · 운영자·지도 묶기

| PR | 합친 시각 | 내용 |
|---|---|---|
| [#41](https://github.com/seohwa221-lgtm/lunch-map/pull/41) | 12-17 00:23 | 앱 전체 운영자: 모든 회사 보기·관리 |
| [#42](https://github.com/seohwa221-lgtm/lunch-map/pull/42) | 12-17 00:38 | 운영자: 모든 회사 후기 보기('우리 회사만' 포함), 회사 골라 보기 |
| [#43](https://github.com/seohwa221-lgtm/lunch-map/pull/43) | 12-17 01:00 | 영업시간 줄 나눠 쓰기 |
| [#44](https://github.com/seohwa221-lgtm/lunch-map/pull/44) | 12-17 12:57 | 영업시간 칸 높이 늘리기 |
| [#45](https://github.com/seohwa221-lgtm/lunch-map/pull/45) | 12-17 01:04 | 팔로우 후 팔로워·팔로잉 숫자가 '-'로 바뀌던 문제 고침 |
| [#46](https://github.com/seohwa221-lgtm/lunch-map/pull/46) | 12-17 01:13 | 지도 핀 묶기: 같은 건물은 핀 하나, 축소하면 가까운 핀 합치기 |
| [#47](https://github.com/seohwa221-lgtm/lunch-map/pull/47) | 12-17 07:08 | 지도 주변 식당 점을 숫자 동그라미로 묶기 |

### 12월 17일 오전 · 보안 점검·회사 고르기·명함/초대 가입·역할 나누기·규칙 자동 게시

| PR | 합친 시각 | 내용 |
|---|---|---|
| [#48](https://github.com/seohwa221-lgtm/lunch-map/pull/48) | 12-17 07:36 | 보안 점검: 화면 코드 끼워 넣기·사진/신고 노출·가짜 알림·일회용 메일 차단 |
| [#49](https://github.com/seohwa221-lgtm/lunch-map/pull/49) | 12-17 10:43 | 비로그인 둘러보기: 회사 고르기 + 맛집 정보만 공개 |
| [#50](https://github.com/seohwa221-lgtm/lunch-map/pull/50) | 12-17 10:46 | 처음 화면 회사 고르기: 예전 익명 계정이 남은 기기에서도 뜨게 |
| [#51](https://github.com/seohwa221-lgtm/lunch-map/pull/51) | 12-17 11:01 | 명함 인증·동료 초대로 가입 (회사 메일 인증이 안 될 때) |
| [#52](https://github.com/seohwa221-lgtm/lunch-map/pull/52) | 12-17 11:06 | 지도에 역·터미널·랜드마크 표시 |
| [#53](https://github.com/seohwa221-lgtm/lunch-map/pull/53) | 12-17 11:13 | 관리자는 서화 한 명뿐: 회사 등록자가 관리자 되던 문제 수정 |
| [#54](https://github.com/seohwa221-lgtm/lunch-map/pull/54) | 12-17 11:26 | 운영자·회사 관리자 역할 나누기, 엑셀로 회사 멤버 미리 등록 |
| [#55](https://github.com/seohwa221-lgtm/lunch-map/pull/55) | 12-17 11:41 | Firestore 규칙 GitHub 자동 게시 |
| [#56](https://github.com/seohwa221-lgtm/lunch-map/pull/56) | 12-17 11:48 | 규칙 자동 게시: 열쇠 파일 없이 Google 인증 |
| [#57](https://github.com/seohwa221-lgtm/lunch-map/pull/57) | 12-17 12:28 | 관리자 화면 탭 가로 스크롤·멤버 등록 여백 정리 |
| [#58](https://github.com/seohwa221-lgtm/lunch-map/pull/58) | 12-17 12:32 | 운영자 [관리하기] 버튼 반응 없음 수정 |
| [#59](https://github.com/seohwa221-lgtm/lunch-map/pull/59) | 12-17 12:44 | 운영자: 명함 승인 때 회사 고르기, 가입자 소속·정보 바꾸기 |
| [#60](https://github.com/seohwa221-lgtm/lunch-map/pull/60) | 12-17 12:56 | 프로필의 운영자 정보 바꾸기 버튼 없애기 |

### 12월 17일 오후 · 알림·푸시·소속 고정·지도 정리

| PR | 합친 시각 | 내용 |
|---|---|---|
| [#61](https://github.com/seohwa221-lgtm/lunch-map/pull/61) | 12-17 12:59 | 알림 설정(좋아요·댓글·팔로우)과 휴대폰 푸시 알림 |
| [#62](https://github.com/seohwa221-lgtm/lunch-map/pull/62) | 12-17 13:01 | 후기 공개 범위에 '나만 보기' 추가 (전체·회사 안·나만 보기) |
| [#63](https://github.com/seohwa221-lgtm/lunch-map/pull/63) | 12-17 13:19 | 내 후기 고치기 버튼, 운영자의 예전 계정 글도 고치기 |
| [#64](https://github.com/seohwa221-lgtm/lunch-map/pull/64) | 12-17 13:24 | 회사 메일로 가입하면 회사 고르기 없이 바로 그 회사로 |
| [#65](https://github.com/seohwa221-lgtm/lunch-map/pull/65) | 12-17 13:29 | 회사를 바꾸면 이동 시간·길도 새 회사 출발지 기준으로 |
| [#66](https://github.com/seohwa221-lgtm/lunch-map/pull/66) | 12-17 13:37 | 검색어 쉽게 지우기 (× 버튼, 지도 위 '검색 중 · 지우기') |
| [#67](https://github.com/seohwa221-lgtm/lunch-map/pull/67) | 12-17 13:37 | 회사 메일 계정은 소속을 그 회사로 고정 |
| [#68](https://github.com/seohwa221-lgtm/lunch-map/pull/68) | 12-17 13:38 | 필터 칩 다시 누르면 '전체'로 |
| [#69](https://github.com/seohwa221-lgtm/lunch-map/pull/69) | 12-17 14:53 | 소속 고정 계정은 다른 회사 지도 둘러보기 없음 |
| [#70](https://github.com/seohwa221-lgtm/lunch-map/pull/70) | 12-17 15:18 | 회사마다 보기 전용 시험 계정 + 관리자 화면에서 일반 화면 보기 |
| [#71](https://github.com/seohwa221-lgtm/lunch-map/pull/71) | 12-17 16:52 | 지도 숫자 동그라미: 확대·축소에 맞춰 넉넉하게 합치고 나누기 |
| [#72](https://github.com/seohwa221-lgtm/lunch-map/pull/72) | 12-17 17:05 | 지도 화면 정리: 주변 식당은 버튼으로, 도보 원은 필터 때만, 등록 맛집 핀 강조 |
| [#73](https://github.com/seohwa221-lgtm/lunch-map/pull/73) | 12-17 17:06 | 맛집 상세: 차·도보 버튼 자리에 사진, 버튼은 작게 아래로 |
| [#74](https://github.com/seohwa221-lgtm/lunch-map/pull/74) | 12-17 17:22 | 맛집 상세: 차로·걸어서 버튼이 너무 크게 늘어나던 문제 고침 |
| [#76](https://github.com/seohwa221-lgtm/lunch-map/pull/76) | 12-17 17:38 | 지도 묶음 원 누르면 식당 목록 보여 주기 |
| [#77](https://github.com/seohwa221-lgtm/lunch-map/pull/77) | 12-17 17:40 | 묶음 원 목록: 아이콘 늘어남 수정 |

## 기능별 기록

### 🗺️ 지도·위치·길찾기

- [#4](https://github.com/seohwa221-lgtm/lunch-map/pull/4) 카카오맵 길찾기 출발지 자동 지정, 핀 위치 유지, 카카오 가게 정보 표시 · 12-16 00:09
- [#5](https://github.com/seohwa221-lgtm/lunch-map/pull/5) 핀을 지도에 고정, 휴대폰 길찾기 출발지 지정 · 12-16 00:18
- [#6](https://github.com/seohwa221-lgtm/lunch-map/pull/6) 휴대폰 길찾기도 카카오 공식 링크 사용 · 12-16 00:22
- [#9](https://github.com/seohwa221-lgtm/lunch-map/pull/9) 위치 찍기 시작 시 핀이 회사로 가지 않게 · 12-16 00:37
- [#10](https://github.com/seohwa221-lgtm/lunch-map/pull/10) 가게 위치의 건물을 지도에 테두리로 표시 · 12-16 00:40
- [#11](https://github.com/seohwa221-lgtm/lunch-map/pull/11) 건물 강조가 모든 건물에 칠해지던 문제 수정 · 12-16 00:43
- [#12](https://github.com/seohwa221-lgtm/lunch-map/pull/12) 건물 강조를 핀이 있는 건물 하나로 제한 · 12-16 00:48
- [#22](https://github.com/seohwa221-lgtm/lunch-map/pull/22) 지도 준비 코드가 중간에 멈추던 문제 수정 (카카오 점·반경 링 표시) · 12-16 10:14
- [#23](https://github.com/seohwa221-lgtm/lunch-map/pull/23) 도로 번호 표지가 빈 네모로 보이던 문제 수정 · 12-16 10:38
- [#24](https://github.com/seohwa221-lgtm/lunch-map/pull/24) 도로 번호 표지 숨김, 식당 점을 덜 확대해도 보이게 · 12-16 10:45
- [#27](https://github.com/seohwa221-lgtm/lunch-map/pull/27) 지도 핀에도 대표 사진 표시 · 12-16 11:51
- [#46](https://github.com/seohwa221-lgtm/lunch-map/pull/46) 지도 핀 묶기: 같은 건물은 핀 하나, 축소하면 가까운 핀 합치기 · 12-17 01:13
- [#47](https://github.com/seohwa221-lgtm/lunch-map/pull/47) 지도 주변 식당 점을 숫자 동그라미로 묶기 · 12-17 07:08
- [#52](https://github.com/seohwa221-lgtm/lunch-map/pull/52) 지도에 역·터미널·랜드마크 표시 · 12-17 11:06
- [#65](https://github.com/seohwa221-lgtm/lunch-map/pull/65) 회사를 바꾸면 이동 시간·길도 새 회사 출발지 기준으로 · 12-17 13:29
- [#71](https://github.com/seohwa221-lgtm/lunch-map/pull/71) 지도 숫자 동그라미: 확대·축소에 맞춰 넉넉하게 합치고 나누기 · 12-17 16:52
- [#72](https://github.com/seohwa221-lgtm/lunch-map/pull/72) 지도 화면 정리: 주변 식당은 버튼으로, 도보 원은 필터 때만, 등록 맛집 핀 강조 · 12-17 17:05
- [#76](https://github.com/seohwa221-lgtm/lunch-map/pull/76) 지도 묶음 원 누르면 식당 목록 보여 주기 · 12-17 17:38
- [#77](https://github.com/seohwa221-lgtm/lunch-map/pull/77) 묶음 원 목록: 아이콘 늘어남 수정 · 12-17 17:40

### 🍽️ 맛집 등록·검색·가게 정보

- [#1](https://github.com/seohwa221-lgtm/lunch-map/pull/1) 맛집 등록에 카카오 장소 검색 추가 · 12-15 22:48
- [#3](https://github.com/seohwa221-lgtm/lunch-map/pull/3) 예시 식당 정리, 중복 등록 막기, 내가 쓴 글 수정·삭제 · 12-15 23:57
- [#13](https://github.com/seohwa221-lgtm/lunch-map/pull/13) 가게 검색을 음식점·카페만 나오게 제한 · 12-16 08:22
- [#18](https://github.com/seohwa221-lgtm/lunch-map/pull/18) 예약·공유 버튼 구현 · 12-16 09:41
- [#20](https://github.com/seohwa221-lgtm/lunch-map/pull/20) 가게 정보를 누구나 수정 (마지막 수정자 표시) · 12-16 09:56
- [#21](https://github.com/seohwa221-lgtm/lunch-map/pull/21) 가게 추가 정보 누구나 편집 · 지도에 주변 식당 표시 · 검색창으로 등록 · 12-16 10:09
- [#32](https://github.com/seohwa221-lgtm/lunch-map/pull/32) 검색창: 업종어로 주변 가게 여러 곳, 입력 중 자동 검색 · 12-16 15:14
- [#33](https://github.com/seohwa221-lgtm/lunch-map/pull/33) 가게 등록·수정: 세부정보 원클릭 버튼, 영업시간 시·분 선택 · 12-16 18:50
- [#43](https://github.com/seohwa221-lgtm/lunch-map/pull/43) 영업시간 줄 나눠 쓰기 · 12-17 01:00
- [#44](https://github.com/seohwa221-lgtm/lunch-map/pull/44) 영업시간 칸 높이 늘리기 · 12-17 12:57
- [#66](https://github.com/seohwa221-lgtm/lunch-map/pull/66) 검색어 쉽게 지우기 (× 버튼, 지도 위 '검색 중 · 지우기') · 12-17 13:37
- [#68](https://github.com/seohwa221-lgtm/lunch-map/pull/68) 필터 칩 다시 누르면 '전체'로 · 12-17 13:38
- [#73](https://github.com/seohwa221-lgtm/lunch-map/pull/73) 맛집 상세: 차·도보 버튼 자리에 사진, 버튼은 작게 아래로 · 12-17 17:06
- [#74](https://github.com/seohwa221-lgtm/lunch-map/pull/74) 맛집 상세: 차로·걸어서 버튼이 너무 크게 늘어나던 문제 고침 · 12-17 17:22

### 📸 사진·후기·피드·댓글·팔로우

- [#26](https://github.com/seohwa221-lgtm/lunch-map/pull/26) 가게 사진 올리기·좋아요, 좋아요 1등 사진을 목록 그림으로 · 12-16 11:34
- [#28](https://github.com/seohwa221-lgtm/lunch-map/pull/28) 건물 하나만 칠하기 · 리뷰에 사진 첨부 · 12-16 13:29
- [#35](https://github.com/seohwa221-lgtm/lunch-map/pull/35) 회사별 지도·피드·프로필·팔로우·알림·관리자 화면 · 12-16 22:26
- [#37](https://github.com/seohwa221-lgtm/lunch-map/pull/37) 피드의 카카오 가게 이름 바로 표시 · 12-16 22:38
- [#45](https://github.com/seohwa221-lgtm/lunch-map/pull/45) 팔로우 후 팔로워·팔로잉 숫자가 '-'로 바뀌던 문제 고침 · 12-17 01:04
- [#62](https://github.com/seohwa221-lgtm/lunch-map/pull/62) 후기 공개 범위에 '나만 보기' 추가 (전체·회사 안·나만 보기) · 12-17 13:01
- [#63](https://github.com/seohwa221-lgtm/lunch-map/pull/63) 내 후기 고치기 버튼, 운영자의 예전 계정 글도 고치기 · 12-17 13:19

### 🔐 로그인·가입·회사 인증

- [#15](https://github.com/seohwa221-lgtm/lunch-map/pull/15) 회사 메일로만 로그인하게 변경 · 12-16 08:56
- [#16](https://github.com/seohwa221-lgtm/lunch-map/pull/16) 자동 로그인, 마이페이지, 작성자 팀 이름 고정 · 12-16 09:17
- [#34](https://github.com/seohwa221-lgtm/lunch-map/pull/34) 로그인 없이 맛집 둘러보기, 쓸 때만 로그인 · 12-16 19:26
- [#38](https://github.com/seohwa221-lgtm/lunch-map/pull/38) 비로그인 정보 수정: 로그인 창 대신 안내 문구 · 12-16 23:45
- [#40](https://github.com/seohwa221-lgtm/lunch-map/pull/40) 비로그인 쓰기 버튼: 로그인 창 대신 안내 문구 · 12-16 23:48
- [#49](https://github.com/seohwa221-lgtm/lunch-map/pull/49) 비로그인 둘러보기: 회사 고르기 + 맛집 정보만 공개 · 12-17 10:43
- [#50](https://github.com/seohwa221-lgtm/lunch-map/pull/50) 처음 화면 회사 고르기: 예전 익명 계정이 남은 기기에서도 뜨게 · 12-17 10:46
- [#51](https://github.com/seohwa221-lgtm/lunch-map/pull/51) 명함 인증·동료 초대로 가입 (회사 메일 인증이 안 될 때) · 12-17 11:01
- [#64](https://github.com/seohwa221-lgtm/lunch-map/pull/64) 회사 메일로 가입하면 회사 고르기 없이 바로 그 회사로 · 12-17 13:24
- [#67](https://github.com/seohwa221-lgtm/lunch-map/pull/67) 회사 메일 계정은 소속을 그 회사로 고정 · 12-17 13:37
- [#69](https://github.com/seohwa221-lgtm/lunch-map/pull/69) 소속 고정 계정은 다른 회사 지도 둘러보기 없음 · 12-17 14:53

### 🛠️ 운영자·회사 관리자

- [#39](https://github.com/seohwa221-lgtm/lunch-map/pull/39) 다른 회사 가입 점검용 시험 계정 · 12-16 23:47
- [#41](https://github.com/seohwa221-lgtm/lunch-map/pull/41) 앱 전체 운영자: 모든 회사 보기·관리 · 12-17 00:23
- [#42](https://github.com/seohwa221-lgtm/lunch-map/pull/42) 운영자: 모든 회사 후기 보기('우리 회사만' 포함), 회사 골라 보기 · 12-17 00:38
- [#53](https://github.com/seohwa221-lgtm/lunch-map/pull/53) 관리자는 서화 한 명뿐: 회사 등록자가 관리자 되던 문제 수정 · 12-17 11:13
- [#54](https://github.com/seohwa221-lgtm/lunch-map/pull/54) 운영자·회사 관리자 역할 나누기, 엑셀로 회사 멤버 미리 등록 · 12-17 11:26
- [#58](https://github.com/seohwa221-lgtm/lunch-map/pull/58) 운영자 [관리하기] 버튼 반응 없음 수정 · 12-17 12:32
- [#59](https://github.com/seohwa221-lgtm/lunch-map/pull/59) 운영자: 명함 승인 때 회사 고르기, 가입자 소속·정보 바꾸기 · 12-17 12:44
- [#70](https://github.com/seohwa221-lgtm/lunch-map/pull/70) 회사마다 보기 전용 시험 계정 + 관리자 화면에서 일반 화면 보기 · 12-17 15:18

### 🔔 알림·휴대폰 푸시

- [#61](https://github.com/seohwa221-lgtm/lunch-map/pull/61) 알림 설정(좋아요·댓글·팔로우)과 휴대폰 푸시 알림 · 12-17 12:59

### 🛡️ 데이터 저장·보안·정책·규칙 자동 게시

- [#2](https://github.com/seohwa221-lgtm/lunch-map/pull/2) 동료 공유: 맛집·리뷰를 Firebase에 저장 · 12-15 23:27
- [#30](https://github.com/seohwa221-lgtm/lunch-map/pull/30) 카카오 정책 맞추기 + 가게·리뷰·사진 신고 · 12-16 15:01
- [#36](https://github.com/seohwa221-lgtm/lunch-map/pull/36) 기존 사용자 동의 화면, 없어진 가게 표시 · 12-16 22:33
- [#48](https://github.com/seohwa221-lgtm/lunch-map/pull/48) 보안 점검: 화면 코드 끼워 넣기·사진/신고 노출·가짜 알림·일회용 메일 차단 · 12-17 07:36
- [#55](https://github.com/seohwa221-lgtm/lunch-map/pull/55) Firestore 규칙 GitHub 자동 게시 · 12-17 11:41
- [#56](https://github.com/seohwa221-lgtm/lunch-map/pull/56) 규칙 자동 게시: 열쇠 파일 없이 Google 인증 · 12-17 11:48

### ✨ 화면 다듬기·문서

- [#7](https://github.com/seohwa221-lgtm/lunch-map/pull/7) 목록 패널 열기 편하게, 필터 줄 끝 흐리게, 검색창 간격 · 12-16 00:31
- [#8](https://github.com/seohwa221-lgtm/lunch-map/pull/8) 휴대폰 목록 제목 끌 때 글자 선택 막기 · 12-16 00:34
- [#14](https://github.com/seohwa221-lgtm/lunch-map/pull/14) 목록 머리 주황 점 잘림 수정 · 12-16 08:42
- [#17](https://github.com/seohwa221-lgtm/lunch-map/pull/17) 목록 출발 문구를 회사 이름으로 · 12-16 09:40
- [#19](https://github.com/seohwa221-lgtm/lunch-map/pull/19) 목록 머리 출발 문구 한 줄로, 동료와 공유 중 제거 · 12-16 09:43
- [#25](https://github.com/seohwa221-lgtm/lunch-map/pull/25) README에 앱 구조(프론트·백엔드·외부 서비스) 정리 · 12-16 10:48
- [#29](https://github.com/seohwa221-lgtm/lunch-map/pull/29) 로그인 전 첫 화면: 사내 전용·회사 인증 안내 · 12-16 14:03
- [#31](https://github.com/seohwa221-lgtm/lunch-map/pull/31) 로그인 화면 Enter 시 비밀번호 사라짐 수정 · 12-16 15:09
- [#57](https://github.com/seohwa221-lgtm/lunch-map/pull/57) 관리자 화면 탭 가로 스크롤·멤버 등록 여백 정리 · 12-17 12:28
- [#60](https://github.com/seohwa221-lgtm/lunch-map/pull/60) 프로필의 운영자 정보 바꾸기 버튼 없애기 · 12-17 12:56
