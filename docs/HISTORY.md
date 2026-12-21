# 작업 기록

`main`에 합친 Pull Request **281개**를 README의 [작업 뿌리](../README.md#-작업-뿌리)와 같은 테마·기능 순서로 모았습니다. 번호를 누르면 GitHub의 해당 PR(바뀐 코드와 설명)로 갑니다.

- 시간은 한국 시간(KST), PR이 `main`에 합쳐진 시각입니다. 2026년 12월 15일 밤에 시작했습니다.
- ✨ 새 기능 · 🎨 다듬기 · 🔧 고침 · 🗑️ 없앰 · 📝 문서
- 같은 일을 여러 번 고친 PR은 `#5·#6`처럼 한 줄로 묶었고, 시각은 마지막 PR 기준입니다.
- 아직 합치지 않은 PR은 [열린 PR 목록](https://github.com/seohwa221-lgtm/lunch-map/pulls)에서 볼 수 있습니다.

## 한눈에 보기

| 테마 | 세부 기능 수 | PR 수 |
|---|---:|---:|
| 🗺️ 지도 | 7 | 44 |
| 🍽️ 맛집 | 5 | 42 |
| 📸 후기·피드 | 4 | 15 |
| 🔐 로그인·가입 | 5 | 40 |
| 🛠️ 운영·관리 | 6 | 25 |
| 🔔 알림 | 1 | 2 |
| 🛡️ 보안·데이터 | 3 | 15 |
| 🤝 같이 먹어요 | 1 | 15 |
| 📱 안드로이드 앱 | 1 | 3 |
| ✨ 화면·문서 | 5 | 69 |
| 🗑️ 없앤 기능 | 4 | 11 |

## 🗺️ 지도

### 길찾기·출발지

*지금: 길찾기는 카카오맵 공식 링크로 열리고, 출발지는 지금 보는 근무지*

- ✨ [#4](https://github.com/seohwa221-lgtm/lunch-map/pull/4) 카카오맵 길찾기 출발지 자동 지정  · 12/16 00:09
- 🔧 [#5](https://github.com/seohwa221-lgtm/lunch-map/pull/5)·[#6](https://github.com/seohwa221-lgtm/lunch-map/pull/6) 휴대폰에서도 출발지가 들어가게 카카오 공식 링크로 바꿈  · 12/16 00:22
- ✨ [#65](https://github.com/seohwa221-lgtm/lunch-map/pull/65) 회사를 바꾸면 이동 시간·길도 새 출발지 기준으로  · 12/17 13:29
- ✨ [#189](https://github.com/seohwa221-lgtm/lunch-map/pull/189) 한 회사 여러 근무지: 근무지 바꿔 보기, 명단 CSV 근무지 열  · 12/19 15:44

### 핀·위치 찍기

*지금: 핀은 가운데 고정, 지도를 움직여 맞춤. 주소를 적으면 그 자리에서 시작하고 근처 회사 지점에 붙음*

- 🔧 [#9](https://github.com/seohwa221-lgtm/lunch-map/pull/9) 위치 찍기를 시작하면 핀이 회사로 돌아가던 것  · 12/16 00:37
- ✨ [#27](https://github.com/seohwa221-lgtm/lunch-map/pull/27) 지도 핀에 대표 사진  · 12/16 11:51
- ✨ [#111](https://github.com/seohwa221-lgtm/lunch-map/pull/111) 핀은 가운데 고정, 지도를 움직여 위치 찍기  · 12/17 23:46
- ✨ [#152](https://github.com/seohwa221-lgtm/lunch-map/pull/152) 주소를 적으면 핀이 그 주소에서 시작  · 12/18 11:38
- 🎨 [#153](https://github.com/seohwa221-lgtm/lunch-map/pull/153)·[#154](https://github.com/seohwa221-lgtm/lunch-map/pull/154) 안내를 토스트 대신 핀 찍기 막대에, 짧게  · 12/18 11:44
- ✨ [#200](https://github.com/seohwa221-lgtm/lunch-map/pull/200)·[#204](https://github.com/seohwa221-lgtm/lunch-map/pull/204) 핀 자리 건물 이름 표시, 주소에 핀 고정, 회사 지점에 핀 붙이기  · 12/19 17:15
- 🔧 [#209](https://github.com/seohwa221-lgtm/lunch-map/pull/209)·[#213](https://github.com/seohwa221-lgtm/lunch-map/pull/213) 위치 찍는 동안 설정 창·목록창이 지도를 가리던 것  · 12/19 17:55

### 건물 표시

*지금: 가게가 있는 건물 하나만 테두리, 3D 그림자는 약하게*

- ✨ [#10](https://github.com/seohwa221-lgtm/lunch-map/pull/10) 가게가 있는 건물에 테두리  · 12/16 00:40
- 🔧 [#11](https://github.com/seohwa221-lgtm/lunch-map/pull/11)·[#12](https://github.com/seohwa221-lgtm/lunch-map/pull/12)·[#28](https://github.com/seohwa221-lgtm/lunch-map/pull/28) 다른 건물까지 칠해지던 것을 핀 있는 건물 하나로 (#28에 후기 사진 첨부도 같이)  · 12/16 13:29
- 🎨 [#89](https://github.com/seohwa221-lgtm/lunch-map/pull/89) 3D 건물 그림자·명암 줄이기  · 12/17 19:51

### 주변 식당·묶음

*지금: 주변 식당은 버튼으로 켜고, 가까운 점은 숫자 동그라미로 묶이며 누르면 목록*

- ✨ [#22](https://github.com/seohwa221-lgtm/lunch-map/pull/22) 카카오 주변 식당 점·반경 링 (지도가 준비 단계에서 멈추던 것도 고침)  · 12/16 10:14
- 🎨 [#24](https://github.com/seohwa221-lgtm/lunch-map/pull/24) 식당 점을 덜 확대해도 보이게  · 12/16 10:45
- ✨ [#46](https://github.com/seohwa221-lgtm/lunch-map/pull/46)·[#47](https://github.com/seohwa221-lgtm/lunch-map/pull/47) 같은 건물 핀은 하나로, 주변 식당 점은 숫자 동그라미로 묶기  · 12/17 07:08
- 🎨 [#71](https://github.com/seohwa221-lgtm/lunch-map/pull/71) 확대·축소에 맞춰 넉넉하게 합치고 나누기  · 12/17 16:52
- 🎨 [#72](https://github.com/seohwa221-lgtm/lunch-map/pull/72) 주변 식당은 버튼으로, 도보 원은 '걸어서 10분' 필터 때만  · 12/17 17:05
- ✨ [#76](https://github.com/seohwa221-lgtm/lunch-map/pull/76) 묶음 동그라미를 누르면 식당 목록  · 12/17 17:38
- 🔧 [#77](https://github.com/seohwa221-lgtm/lunch-map/pull/77) 묶음 목록 아이콘이 늘어나던 것  · 12/17 17:40
- ✨ [#161](https://github.com/seohwa221-lgtm/lunch-map/pull/161) 전체 지도에서도 주변 식당 버튼  · 12/18 16:09
- 🔧 [#211](https://github.com/seohwa221-lgtm/lunch-map/pull/211) 검색 중 주변 식당 점도 목록과 같은 가게만  · 12/19 17:50

### 지도 그림

*지금: 역·터미널·랜드마크 표시, 차·기차 장식(설정에서 끄기)*

- 🔧 [#23](https://github.com/seohwa221-lgtm/lunch-map/pull/23) 도로 번호가 빈 네모로 보이던 것  · 12/16 10:38
- ✨ [#52](https://github.com/seohwa221-lgtm/lunch-map/pull/52) 역·터미널·랜드마크  · 12/17 11:06
- ✨ [#90](https://github.com/seohwa221-lgtm/lunch-map/pull/90) 귀여운 차·기차 장식  · 12/17 20:22
- 🎨 [#94](https://github.com/seohwa221-lgtm/lunch-map/pull/94) PC 지도 위쪽 여백 (핀이 칩 줄 밑에 가리지 않게)  · 12/17 21:23
- 🎨 [#156](https://github.com/seohwa221-lgtm/lunch-map/pull/156) 처음 열 때 주변 가게가 다 보이게 맞추기  · 12/18 13:01
- 🔧 [#241](https://github.com/seohwa221-lgtm/lunch-map/pull/241) 지도 핀 뒤 회색 네모  · 12/20 12:05

### 전체 지도

*지금: 우리 회사/전체 지도 전환, 회사 색 핀, 다른 회사 후기는 전체 공개만*

- ✨ [#92](https://github.com/seohwa221-lgtm/lunch-map/pull/92) 우리 회사/전체 지도 전환, 회사 색 마커  · 12/17 21:00
- 🔧 [#93](https://github.com/seohwa221-lgtm/lunch-map/pull/93) 핀 이름·필터·출발 이름표·사진 없음 칸 손보기  · 12/17 21:20

### 지도 위 도구

*지금: 버튼은 한 줄, 음식 종류는 여러 개 고르기, 검색하면 결과에 맞춰 지도가 움직임*

- ✨ [#96](https://github.com/seohwa221-lgtm/lunch-map/pull/96) 지도 위 버튼을 한 줄로, 음식 종류는 접기  · 12/17 21:40
- 🔧 [#97](https://github.com/seohwa221-lgtm/lunch-map/pull/97)·[#98](https://github.com/seohwa221-lgtm/lunch-map/pull/98)·[#116](https://github.com/seohwa221-lgtm/lunch-map/pull/116) 한 줄 도구가 안 보이거나 잘리거나 회색 바탕이 생기던 것  · 12/18 00:40
- ✨ [#99](https://github.com/seohwa221-lgtm/lunch-map/pull/99) 음식 종류 여러 개 고르기  · 12/17 21:54
- ✨ [#212](https://github.com/seohwa221-lgtm/lunch-map/pull/212) 검색하면 결과가 지도 화면에 들어오게  · 12/19 17:53

## 🍽️ 맛집

### 등록·검색

*지금: 카카오 검색으로 등록하면 주소·전화가 자동으로, 등록할 때 사진·첫 후기도 같이*

- ✨ [#1](https://github.com/seohwa221-lgtm/lunch-map/pull/1) 카카오 장소 검색으로 등록  · 12/15 22:48
- 🎨 [#13](https://github.com/seohwa221-lgtm/lunch-map/pull/13) 음식점·카페만 검색되게  · 12/16 08:22
- ✨ [#21](https://github.com/seohwa221-lgtm/lunch-map/pull/21) 검색창으로 등록, 가게 추가 정보 누구나 편집  · 12/16 10:09
- ✨ [#32](https://github.com/seohwa221-lgtm/lunch-map/pull/32) 업종어(카페·한식 등) 검색, 입력 중 자동 검색  · 12/16 15:14
- ✨ [#66](https://github.com/seohwa221-lgtm/lunch-map/pull/66) 검색어 쉽게 지우기  · 12/17 13:37
- 🎨 [#68](https://github.com/seohwa221-lgtm/lunch-map/pull/68) 고른 필터 칩을 다시 누르면 '전체'로  · 12/17 13:38
- ✨ [#100](https://github.com/seohwa221-lgtm/lunch-map/pull/100) 등록할 때 가게 사진·첫 후기 같이 올리기  · 12/17 22:30
- ✨ [#237](https://github.com/seohwa221-lgtm/lunch-map/pull/237) 등록할 때 카카오 가게 주소·전화 자동 표시  · 12/20 11:51
- 🔧 [#239](https://github.com/seohwa221-lgtm/lunch-map/pull/239) 등록 화면 카카오맵 링크 줄바꿈  · 12/20 11:56
- 🎨 [#243](https://github.com/seohwa221-lgtm/lunch-map/pull/243) 등록 화면 단순하게  · 12/20 12:25
- 🎨 [#276](https://github.com/seohwa221-lgtm/lunch-map/pull/276) 주변 식당: [맛집으로 등록하기]를 기본 버튼으로, 별점 등록은 보조  · 12/21 01:30
- 🎨 [#278](https://github.com/seohwa221-lgtm/lunch-map/pull/278) 카카오 가게는 위치 확인 없이 바로 등록 화면으로  · 12/21 01:45

### 가게 정보

*지금: 회사 사람 누구나 정보 수정, 새 맛집 빈칸은 AI가 채움([AI로 빈칸 채우기] 버튼으로 저장 전 확인), 상세에 도보 시간·위치 지도·네이버·구글·카카오 링크, 대표 사진은 관리자가 지정*

- ✨ [#3](https://github.com/seohwa221-lgtm/lunch-map/pull/3) 중복 등록 막기, 내가 쓴 글 수정·삭제  · 12/15 23:57
- ✨ [#20](https://github.com/seohwa221-lgtm/lunch-map/pull/20) 누구나 가게 정보 수정 (마지막 수정자 표시)  · 12/16 09:56
- ✨ [#33](https://github.com/seohwa221-lgtm/lunch-map/pull/33) 세부정보 원클릭 입력, 영업시간 시·분 고르기  · 12/16 18:50
- ✨ [#43](https://github.com/seohwa221-lgtm/lunch-map/pull/43) 영업시간 한 줄에 하나씩  · 12/17 01:00
- 🔧 [#44](https://github.com/seohwa221-lgtm/lunch-map/pull/44) 영업시간 칸 높이  · 12/17 12:57
- 🎨 [#73](https://github.com/seohwa221-lgtm/lunch-map/pull/73) 상세: 차·도보 버튼 자리에 사진, 버튼은 작게 아래로  · 12/17 17:06
- 🔧 [#74](https://github.com/seohwa221-lgtm/lunch-map/pull/74) 차로·걸어서 버튼이 크게 늘어나던 것  · 12/17 17:22
- 🎨 [#126](https://github.com/seohwa221-lgtm/lunch-map/pull/126) 가게 사진이 잘리지 않게  · 12/18 01:33
- ✨ [#148](https://github.com/seohwa221-lgtm/lunch-map/pull/148) 관리자가 대표 사진 지정·해제  · 12/18 11:25
- 🎨 [#150](https://github.com/seohwa221-lgtm/lunch-map/pull/150) 버튼 문구 '대표사진으로 지정'  · 12/18 11:32
- ✨ [#253](https://github.com/seohwa221-lgtm/lunch-map/pull/253) 도보 시간, 위치 확인 지도, 네이버·구글·카카오 링크, 사진 없음 안내  · 12/20 19:43
- 🎨 [#277](https://github.com/seohwa221-lgtm/lunch-map/pull/277) 가게 화면에서 겹치는 버튼 빼기(카카오맵 정보 보기, 빈 정보 채워 주세요)  · 12/21 01:40
- ✨ [#269](https://github.com/seohwa221-lgtm/lunch-map/pull/269) 새 맛집 빈칸(영업시간·메뉴·주차)을 AI가 찾아 채우기  · 12/21 00:30
- 🔧 [#270](https://github.com/seohwa221-lgtm/lunch-map/pull/270) AI 모델을 Gemini 3.1 Flash-Lite로 (2.5는 새 프로젝트에서 막힘)  · 12/21 00:35
- 🎨 [#271](https://github.com/seohwa221-lgtm/lunch-map/pull/271) AI가 찾은 영업시간도 앱처럼 한 줄에 하나씩  · 12/21 00:45
- ✨ [#272](https://github.com/seohwa221-lgtm/lunch-map/pull/272) AI가 가격대·예약도 채우기, 운영자가 기존 가게 빈칸 한 번에 채우기  · 12/21 00:55
- ✨ [#273](https://github.com/seohwa221-lgtm/lunch-map/pull/273) 등록·수정 화면에 [AI로 빈칸 채우기] 버튼, 저장 전에 보고 고치기  · 12/21 01:06
- 🔧 [#274](https://github.com/seohwa221-lgtm/lunch-map/pull/274) AI 표시 줄바꿈 막기, 알림 문구 을/를  · 12/21 01:20
- 🎨 [#275](https://github.com/seohwa221-lgtm/lunch-map/pull/275) AI 버튼은 등록·수정 화면에만, 오늘 남은 횟수, 코코넛 UI 느낌의 파란 AI 버튼·표시  · 12/21 01:30
- ✨ [#279](https://github.com/seohwa221-lgtm/lunch-map/pull/279) 메뉴판 사진으로 메뉴·가격대 채우기, 가게 화면 자잘한 글씨 정리  · 12/21 02:20
- 🎨 [#280](https://github.com/seohwa221-lgtm/lunch-map/pull/280) AI 표시를 알약 대신 칸 바탕의 은은한 하늘빛으로  · 12/21 02:15
- 🎨 [#281](https://github.com/seohwa221-lgtm/lunch-map/pull/281) AI 표시는 항목 이름 옆 작은 ✦와 아래 안내 한 줄로  · 12/21 02:25
- 🎨 [#282](https://github.com/seohwa221-lgtm/lunch-map/pull/282) 카카오맵 길찾기 버튼을 다른 지도 링크 줄로 합치고 예약·공유·정보 수정 한 줄로  · 12/21 02:30
- 🔧 [#283](https://github.com/seohwa221-lgtm/lunch-map/pull/283) 맨 아래 줄에 같은 사람 이름이 두 번 나오던 것  · 12/21 02:35
- 🎨 [#284](https://github.com/seohwa221-lgtm/lunch-map/pull/284) 네이버·구글·카카오 버튼 줄 대신 [다른 지도] 하나, 누르면 골라서 이동  · 12/21 02:40
- 🔧 [#285](https://github.com/seohwa221-lgtm/lunch-map/pull/285) [다른 지도] 버튼 아이콘이 글자 위로 올라가던 것  · 12/21 02:45
- 🎨 [#286](https://github.com/seohwa221-lgtm/lunch-map/pull/286) [다른 지도]를 팝업 대신 [예약]처럼 아래로 펼치기, 시험 계정에도 AI 버튼  · 12/21 07:10

### 예약·공유

- ✨ [#18](https://github.com/seohwa221-lgtm/lunch-map/pull/18) 예약·공유 버튼  · 12/16 09:41

### 구내식당

*지금: 관리자가 근무지별로 등록, 우리 회사 사람끼리 후기·별점·사진*

- ✨ [#118](https://github.com/seohwa221-lgtm/lunch-map/pull/118) 근무지별 구내식당, 우리 회사끼리 후기  · 12/18 00:49

### 주변 식당 둘러보기

*지금: 등록 안 된 근처 식당을 둘러보고 별점 한 번으로 '다녀왔어요' 등록*

- ✨ [#255](https://github.com/seohwa221-lgtm/lunch-map/pull/255) 주변 식당 둘러보기, 별점 한 번으로 '다녀왔어요', 오늘 뭐 먹지에 주변 식당 섞기  · 12/20 20:01

## 📸 후기·피드

### 사진·좋아요

*지금: 여러 장 한 번에 올리기, 아이폰 HEIC·갤럭시 큰 사진도 올라감, 좋아요 누른 사람 보기*

- ✨ [#26](https://github.com/seohwa221-lgtm/lunch-map/pull/26) 가게 사진·좋아요, 좋아요 1등 사진이 목록 그림  · 12/16 11:34
- ✨ [#112](https://github.com/seohwa221-lgtm/lunch-map/pull/112) 사진 여러 장 한 번에 고르기  · 12/18 00:06
- ✨ [#119](https://github.com/seohwa221-lgtm/lunch-map/pull/119) PC에서 ‹ › 로 넘기기, 누르면 크게 보기  · 12/18 00:53
- ✨ [#131](https://github.com/seohwa221-lgtm/lunch-map/pull/131) 좋아요 숫자를 누르면 누른 사람 목록  · 12/18 08:39
- 🎨 [#132](https://github.com/seohwa221-lgtm/lunch-map/pull/132)·[#133](https://github.com/seohwa221-lgtm/lunch-map/pull/133) 휴대폰에서 좋아요 N개 누르기 쉽게, 하트와 안 겹치게  · 12/18 08:56
- 🔧 [#252](https://github.com/seohwa221-lgtm/lunch-map/pull/252) 사진이 안 올라갈 때 이유 보이기, 아이폰 HEIC 사진 올리기  · 12/20 19:11
- 🔧 [#256](https://github.com/seohwa221-lgtm/lunch-map/pull/256) 갤럭시에서 큰 사진이 안 올라가던 것  · 12/20 20:45

### 피드·댓글

*지금: 회사별 피드·댓글, [전체 회사] 탭은 모든 회사의 전체 공개 후기 (팔로우는 12/20 없앰)*

- ✨ [#35](https://github.com/seohwa221-lgtm/lunch-map/pull/35) 회사별 피드·댓글·프로필 (팔로우도 이때 만듦)  · 12/16 22:26
- 🔧 [#37](https://github.com/seohwa221-lgtm/lunch-map/pull/37) 피드의 카카오 가게 이름이 늦게 바뀌던 것  · 12/16 22:38
- ✨ [#95](https://github.com/seohwa221-lgtm/lunch-map/pull/95) 피드 [전체 회사] 탭을 일반 계정에도  · 12/17 21:27
- ✨ [#124](https://github.com/seohwa221-lgtm/lunch-map/pull/124) 검색창에서 이름·팀으로 동료 프로필 찾기  · 12/18 01:25

### 후기 쓰기

*지금: 공개 범위는 전체·회사 안·나만 보기, 내 후기 고치기*

- ✨ [#62](https://github.com/seohwa221-lgtm/lunch-map/pull/62) 공개 범위에 '나만 보기'  · 12/17 13:01
- ✨ [#63](https://github.com/seohwa221-lgtm/lunch-map/pull/63) 내 후기 고치기 버튼  · 12/17 13:19

### 가고 싶은 곳

*지금: 가고 싶은 식당에 별표(본인만 봄)*

- ✨ [#247](https://github.com/seohwa221-lgtm/lunch-map/pull/247) 가고 싶은 식당 별표, 프로필 탭 3개로 정리  · 12/20 13:48

## 🔐 로그인·가입

### 회사 메일 로그인

*지금: 비밀번호로 로그인, 자동 로그인*

- ✨ [#15](https://github.com/seohwa221-lgtm/lunch-map/pull/15) 회사 메일로만 로그인  · 12/16 08:56
- ✨ [#16](https://github.com/seohwa221-lgtm/lunch-map/pull/16) 자동 로그인, 마이페이지  · 12/16 09:17
- 🔧 [#31](https://github.com/seohwa221-lgtm/lunch-map/pull/31) Enter를 누르면 비밀번호가 지워지던 것  · 12/16 15:09
- 🎨 [#143](https://github.com/seohwa221-lgtm/lunch-map/pull/143) 회사 메일 비밀번호를 넣지 말라는 안내  · 12/18 10:19

### 둘러보기

*지금: 로그인 안 하면 로그인·가입과 둘러보기(전체 지도, 맛집 정보만). 쓰기·피드는 로그인 안내*

- ✨ [#34](https://github.com/seohwa221-lgtm/lunch-map/pull/34) 로그인 없이 둘러보기, 쓸 때만 로그인  · 12/16 19:26
- 🎨 [#38](https://github.com/seohwa221-lgtm/lunch-map/pull/38)·[#40](https://github.com/seohwa221-lgtm/lunch-map/pull/40) 로그인 창 대신 안내 문구  · 12/16 23:48
- ✨ [#49](https://github.com/seohwa221-lgtm/lunch-map/pull/49) 회사 고르기, 손님에게는 맛집 정보만  · 12/17 10:43
- 🔧 [#50](https://github.com/seohwa221-lgtm/lunch-map/pull/50) 예전 기기에서 회사 고르기가 안 뜨던 것  · 12/17 10:46
- 🎨 [#102](https://github.com/seohwa221-lgtm/lunch-map/pull/102) 첫 화면 문구, 개인정보 [내용 보기] 고침  · 12/17 22:33
- ✨ [#184](https://github.com/seohwa221-lgtm/lunch-map/pull/184) 비로그인 첫 화면을 로그인·가입 + 둘러보기로  · 12/19 13:59
- 🎨 [#186](https://github.com/seohwa221-lgtm/lunch-map/pull/186) 비로그인 피드 탭은 로그인 안내 팝업  · 12/19 14:22
- ✨ [#185](https://github.com/seohwa221-lgtm/lunch-map/pull/185) 부강면 로고를 누르면 내 회사 지도로  · 12/19 14:08
- 🎨 [#198](https://github.com/seohwa221-lgtm/lunch-map/pull/198) 다른 계정 보기 중엔 그 회사 홈으로  · 12/19 16:44

### 소속·근무지

*지금: 회사 메일이면 그 회사로 고정, 근무지는 위치·회사 이름·카카오로 찾고 없으면 추가 요청, 이름은 '팀 · 이름'*

- ✨ [#64](https://github.com/seohwa221-lgtm/lunch-map/pull/64) 회사 메일로 가입하면 바로 그 회사로  · 12/17 13:24
- ✨ [#67](https://github.com/seohwa221-lgtm/lunch-map/pull/67) 회사 메일 계정은 소속 고정  · 12/17 13:37
- ✨ [#69](https://github.com/seohwa221-lgtm/lunch-map/pull/69) 고정 계정은 다른 회사 지도 둘러보기 없음  · 12/17 14:53
- ✨ [#85](https://github.com/seohwa221-lgtm/lunch-map/pull/85) 표시 이름을 '팀 · 이름'으로 통일  · 12/17 19:32
- 🎨 [#87](https://github.com/seohwa221-lgtm/lunch-map/pull/87)·[#163](https://github.com/seohwa221-lgtm/lunch-map/pull/163) '실명' 대신 '이름', 가입할 때는 팀만  · 12/18 17:04
- ✨ [#103](https://github.com/seohwa221-lgtm/lunch-map/pull/103) 근무지 고르기: 가까운 근무지 추천, 없으면 추가 요청  · 12/17 22:40
- 🔧 [#110](https://github.com/seohwa221-lgtm/lunch-map/pull/110) 가입 직후 로그인이 풀린 것처럼 보이던 것  · 12/17 23:35
- ✨ [#195](https://github.com/seohwa221-lgtm/lunch-map/pull/195) 회사 이름으로 근무지(지점) 찾기  · 12/19 16:37
- 🎨 [#197](https://github.com/seohwa221-lgtm/lunch-map/pull/197) 지점 찾기 빠른 버튼  · 12/19 16:42
- ✨ [#205](https://github.com/seohwa221-lgtm/lunch-map/pull/205) 근무지 찾기·회사 등록에 카카오 결과  · 12/19 17:31
- 🎨 [#202](https://github.com/seohwa221-lgtm/lunch-map/pull/202) 손님 화면에는 근무지 선택 숨기기  · 12/19 17:06

### 메일 링크·QR 입장

*지금: 메일 링크는 등록·초대받은 사람만, 입장 링크·QR로 바로 들어오기, 행사 QR 간편 가입(운영자가 켜고 끔)*

- ✨ [#134](https://github.com/seohwa221-lgtm/lunch-map/pull/134) 메일 링크로 로그인, PC에서 QR로 폰 로그인  · 12/18 08:59
- 🔧 [#136](https://github.com/seohwa221-lgtm/lunch-map/pull/136) 링크 로그인 창을 닫아도 다시 열리던 것  · 12/18 09:04
- ✨ [#164](https://github.com/seohwa221-lgtm/lunch-map/pull/164) 메일 링크 로그인은 미리 등록·초대받은 사람만  · 12/18 17:40
- ✨ [#166](https://github.com/seohwa221-lgtm/lunch-map/pull/166) 가입 방식 고르기, 명단 초대 링크·QR 입장  · 12/19 00:08
- ✨ [#190](https://github.com/seohwa221-lgtm/lunch-map/pull/190) 입장 링크 메일 보내기, 여러 명은 편지 병합 안내  · 12/19 16:10
- ✨ [#196](https://github.com/seohwa221-lgtm/lunch-map/pull/196) 입장 링크 QR, PC에서 열면 폰 QR 고르기  · 12/19 16:41
- ✨ [#259](https://github.com/seohwa221-lgtm/lunch-map/pull/259) 발표용 행사 QR 간편 가입 (메일 인증 없이 바로 입장)  · 12/20 21:32
- 🎨 [#261](https://github.com/seohwa221-lgtm/lunch-map/pull/261) QR 가입 단계 표시 '본인 확인'을 '근무지'로  · 12/20 22:44

### 첫 입장 흐름

*지금: 로그인·가입이 한 화면, 가입은 회사 메일 인증 또는 관리자 승인(증빙 사진)*

- ✨ [#51](https://github.com/seohwa221-lgtm/lunch-map/pull/51) 명함 인증·동료 초대로 가입 (동료 초대는 #182에서 없앰)  · 12/17 11:01
- ✨ [#181](https://github.com/seohwa221-lgtm/lunch-map/pull/181) 로그인·가입 한 화면, 인증 메일 없이 관리자 승인  · 12/19 12:59
- ✨ [#182](https://github.com/seohwa221-lgtm/lunch-map/pull/182) 가입은 두 가지로, 입장 링크로 바로 로그인  · 12/19 13:27
- ✨ [#183](https://github.com/seohwa221-lgtm/lunch-map/pull/183) 입장 링크 여러 번 쓰기, 카카오톡은 기본 브라우저로  · 12/19 13:52
- ✨ [#201](https://github.com/seohwa221-lgtm/lunch-map/pull/201) 입장 링크로 들어오면 비밀번호 정하기 팝업  · 12/19 17:04
- 🔧 [#206](https://github.com/seohwa221-lgtm/lunch-map/pull/206) 비밀번호 팝업이 안 뜨던 것  · 12/19 17:29

## 🛠️ 운영·관리

### 운영자

*지금: 운영자(서화)가 모든 회사를 보고 관리, 회사마다 회사 관리자, 엑셀로 멤버 미리 등록*

- ✨ [#41](https://github.com/seohwa221-lgtm/lunch-map/pull/41) 앱 전체 운영자: 모든 회사·가입자·신고 보기  · 12/17 00:23
- ✨ [#42](https://github.com/seohwa221-lgtm/lunch-map/pull/42) 운영자가 모든 회사 후기 보기  · 12/17 00:38
- 🔧 [#53](https://github.com/seohwa221-lgtm/lunch-map/pull/53) 회사 등록자가 관리자가 되던 것  · 12/17 11:13
- ✨ [#54](https://github.com/seohwa221-lgtm/lunch-map/pull/54) 운영자·회사 관리자·이용자 3단계, 엑셀로 멤버 미리 등록  · 12/17 11:26
- ✨ [#59](https://github.com/seohwa221-lgtm/lunch-map/pull/59) 명함 승인 때 회사 고르기, 가입자 정보 바꾸기  · 12/17 12:44
- 🎨 [#60](https://github.com/seohwa221-lgtm/lunch-map/pull/60) 프로필의 운영자 버튼 정리  · 12/17 12:56
- ✨ [#113](https://github.com/seohwa221-lgtm/lunch-map/pull/113) 회사 관리자가 관리자 지정, 본인 그만두기  · 12/17 23:51

### 관리자 화면

*지금: 맛집 공개·비공개, 후기·댓글 바로 삭제, 명단에 로그인 메일 보내기*

- 🎨 [#57](https://github.com/seohwa221-lgtm/lunch-map/pull/57) 관리자 탭 가로 스크롤·여백  · 12/17 12:28
- 🔧 [#58](https://github.com/seohwa221-lgtm/lunch-map/pull/58) [관리하기] 버튼이 반응 없던 것  · 12/17 12:32
- ✨ [#144](https://github.com/seohwa221-lgtm/lunch-map/pull/144) 맛집 공개·비공개, 후기·댓글 바로 삭제  · 12/18 10:25
- ✨ [#192](https://github.com/seohwa221-lgtm/lunch-map/pull/192) 아직 안 들어온 사람에게 로그인 메일 보내기  · 12/19 16:26

### 시험 계정

*지금: 회사마다 보기 전용 시험 계정, 가상 휴대폰 시험 화면*

- ✨ [#39](https://github.com/seohwa221-lgtm/lunch-map/pull/39) 다른 회사 가입 점검용 시험 계정  · 12/16 23:47
- ✨ [#70](https://github.com/seohwa221-lgtm/lunch-map/pull/70) 회사마다 보기 전용 시험 계정, 일반 화면 보기  · 12/17 15:18
- ✨ [#165](https://github.com/seohwa221-lgtm/lunch-map/pull/165) 가상 아이폰·안드로이드 시험 화면  · 12/18 23:14

### 관리자 화면 보기

*지금: 운영자가 회사별 관리자 화면을 그 회사 관리자가 보는 그대로 봄*

- ✨ [#135](https://github.com/seohwa221-lgtm/lunch-map/pull/135) 회사별 관리자 화면 보기  · 12/18 09:00
- ✨ [#137](https://github.com/seohwa221-lgtm/lunch-map/pull/137) 앱 전체에 적용  · 12/18 09:12
- 🔧 [#138](https://github.com/seohwa221-lgtm/lunch-map/pull/138)·[#140](https://github.com/seohwa221-lgtm/lunch-map/pull/140)·[#141](https://github.com/seohwa221-lgtm/lunch-map/pull/141)·[#142](https://github.com/seohwa221-lgtm/lunch-map/pull/142) 새로고침 직후 정보, 내 프로필, 탈퇴 숨김, 로그아웃 뒤 복구  · 12/18 09:46

### 오류 신고

*지금: 오류·불편 신고를 운영자가 모아 보고 Claude에게 넘기기*

- ✨ [#162](https://github.com/seohwa221-lgtm/lunch-map/pull/162) 오류·불편 신고, 운영자 모아 보기  · 12/18 16:27

### 점검·현황 숫자

*지금: 현황 숫자는 매일 계산, 시험 계정은 따로 셈*

- ✨ [#177](https://github.com/seohwa221-lgtm/lunch-map/pull/177) 점검 계정, 현황 숫자 매일 계산  · 12/19 11:49
- 🔧 [#178](https://github.com/seohwa221-lgtm/lunch-map/pull/178) 시험 계정을 가입자 수에서 빼기  · 12/19 11:53
- ✨ [#179](https://github.com/seohwa221-lgtm/lunch-map/pull/179) 점검 계정 인식, 시험 데이터 자동 정리  · 12/19 12:08
- ✨ [#180](https://github.com/seohwa221-lgtm/lunch-map/pull/180) 탈퇴 본인 확인, 숨김 회사 글 빼기, 현황 숫자 화면  · 12/19 12:18

## 🔔 알림

### 알림

*지금: 앱 안 알림만 (휴대폰 푸시는 12/19 없앰)*

- ✨ [#61](https://github.com/seohwa221-lgtm/lunch-map/pull/61) 알림 설정(좋아요·댓글), 휴대폰 푸시  · 12/17 12:59
- 🎨 [#139](https://github.com/seohwa221-lgtm/lunch-map/pull/139) 알림 버튼 따로 두기, 공유 아이콘 모양  · 12/18 09:15

## 🛡️ 보안·데이터

### 저장

*지금: 맛집·후기는 Firebase에 저장. 읽은 문서는 기기에 남겨 두고, 회사 후기는 최근 300개만 실시간으로 받음*

- ✨ [#2](https://github.com/seohwa221-lgtm/lunch-map/pull/2) 맛집·후기를 Firebase에 저장해 동료와 공유  · 12/15 23:27
- 🎨 [#265](https://github.com/seohwa221-lgtm/lunch-map/pull/265)·[#267](https://github.com/seohwa221-lgtm/lunch-map/pull/267) Firestore 읽기 줄이기: 기기에 남겨 두기, 후기는 최근 300개만, 길찾기 저장이 저장 공간을 채우지 않게  · 12/20 23:52

### 정책·신고

*지금: 카카오 정책에 맞춰 가게 이름은 저장하지 않고 그때그때 불러옴, 가게·후기·사진 신고(관리자에게 앱 알림), 남의 후기 있는 가게는 지울 수 없고 탈퇴해도 가게는 남음*

- ✨ [#30](https://github.com/seohwa221-lgtm/lunch-map/pull/30) 카카오 정책 맞추기, 가게·후기·사진 신고  · 12/16 15:01
- ✨ [#36](https://github.com/seohwa221-lgtm/lunch-map/pull/36) 기존 사용자 동의 화면, 없어진 가게 표시  · 12/16 22:33
- ✨ [#128](https://github.com/seohwa221-lgtm/lunch-map/pull/128) 개인정보 처리방침 보강, 탈퇴 때 모임·신고 기록도 지우기  · 12/18 07:42
- ✨ [#262](https://github.com/seohwa221-lgtm/lunch-map/pull/262) 신고 들어오면 관리자에게 앱 알림, 남의 후기 있는 가게 삭제 막기, 탈퇴해도 가게 남기기  · 12/20 23:34
- 🔧 [#264](https://github.com/seohwa221-lgtm/lunch-map/pull/264) 실수로 같이 올라간 시험 기록 파일 지우기  · 12/20 23:43
- 📝 [#268](https://github.com/seohwa221-lgtm/lunch-map/pull/268) 매일 자동 백업(7일 보관) 켜고 백업 문서에 적기  · 12/21 00:02

### 보안 규칙

*지금: 규칙은 GitHub에서 자동 게시, PR마다 규칙 시험 자동 실행*

- 🔧 [#48](https://github.com/seohwa221-lgtm/lunch-map/pull/48) 보안 점검 (코드 끼워 넣기·사진 노출 등 막기)  · 12/17 07:36
- ✨ [#55](https://github.com/seohwa221-lgtm/lunch-map/pull/55) Firestore 규칙 GitHub 자동 게시  · 12/17 11:41
- 🎨 [#56](https://github.com/seohwa221-lgtm/lunch-map/pull/56) 열쇠 파일 없이 Google 인증으로  · 12/17 11:48
- 🔧 [#170](https://github.com/seohwa221-lgtm/lunch-map/pull/170) 사진 원본을 공개 범위대로 막기  · 12/19 01:24
- ✨ [#171](https://github.com/seohwa221-lgtm/lunch-map/pull/171) PR마다 규칙 시험 자동 실행, PR 점검표, 백업 문서  · 12/19 01:32
- 🔧 [#216](https://github.com/seohwa221-lgtm/lunch-map/pull/216) 코드 리뷰 보안·버그 8건  · 12/19 18:22

## 🤝 같이 먹어요

### 모집·초대

*지금: 위 버튼 하나로 새 화면에서 모집/초대를 고르고, 한 목록에 '모집'/'초대' 표시. 지도 위에 누가·몇 시·어디서 모이는지 띠*

- ✨ [#115](https://github.com/seohwa221-lgtm/lunch-map/pull/115) 점심 같이 먹을 사람 모으기 ('점심 같이 가요')  · 12/18 00:34
- ✨ [#121](https://github.com/seohwa221-lgtm/lunch-map/pull/121) 지난 모임은 마이페이지로, 장소에 일반 가게도  · 12/18 01:07
- 🎨 [#145](https://github.com/seohwa221-lgtm/lunch-map/pull/145) 모집 글 버튼 색  · 12/18 10:26
- ✨ [#208](https://github.com/seohwa221-lgtm/lunch-map/pull/208) 시간 고르기 시계 창  · 12/19 17:35
- 🎨 [#210](https://github.com/seohwa221-lgtm/lunch-map/pull/210) 시간 고르기 창 다듬기  · 12/19 17:40
- 🎨 [#224](https://github.com/seohwa221-lgtm/lunch-map/pull/224) 이름을 '같이 먹어요'로 바꿈  · 12/19 22:50
- ✨ [#225](https://github.com/seohwa221-lgtm/lunch-map/pull/225) 시험 계정도 참여·나가기  · 12/19 22:59
- ✨ [#227](https://github.com/seohwa221-lgtm/lunch-map/pull/227) 지도 위에 누가·몇 시·어디서 모이는지  · 12/19 23:24
- ✨ [#229](https://github.com/seohwa221-lgtm/lunch-map/pull/229) 이름 없는 사람은 참여할 때 이름 받기  · 12/19 23:31
- ✨ [#234](https://github.com/seohwa221-lgtm/lunch-map/pull/234) 동료를 골라 점심에 초대하기  · 12/20 00:40
- 🔧 [#235](https://github.com/seohwa221-lgtm/lunch-map/pull/235) 초대 목록 스크롤이 두 겹이던 것  · 12/20 00:43
- 🎨 [#236](https://github.com/seohwa221-lgtm/lunch-map/pull/236) 콕 집어 초대 버튼  · 12/20 11:15
- 🎨 [#238](https://github.com/seohwa221-lgtm/lunch-map/pull/238)·[#240](https://github.com/seohwa221-lgtm/lunch-map/pull/240)·[#242](https://github.com/seohwa221-lgtm/lunch-map/pull/242) 화면을 피드처럼 다시 그림 → 모집·초대 한 화면 → 버튼 하나로 새 화면에서 고르기 (#242가 지금 모양)  · 12/20 12:13

## 📱 안드로이드 앱

### 구글 플레이

*지금: 구글 플레이용 앱 껍데기, 자동 빌드*

- ✨ [#217](https://github.com/seohwa221-lgtm/lunch-map/pull/217) 안드로이드 앱 추가, 자동 빌드, 계정 삭제 안내  · 12/19 19:04
- 🔧 [#218](https://github.com/seohwa221-lgtm/lunch-map/pull/218) 뒤로 버튼, 끊기면 자동 재연결  · 12/19 19:41
- 🎨 [#220](https://github.com/seohwa221-lgtm/lunch-map/pull/220) 빌드 도구·라이브러리 최신 안정판으로  · 12/19 19:57

## ✨ 화면·문서

### 화면 다듬기

*지금: 모든 창에 X, 왼쪽 위 뒤로는 바로 전 화면, 업데이트 뒤 '새로워진 점' 안내, 여백은 8·16px 규칙*

- 🎨 [#7](https://github.com/seohwa221-lgtm/lunch-map/pull/7) 목록 패널 열기 편하게, 필터 줄 끝 흐리게  · 12/16 00:31
- 🔧 [#8](https://github.com/seohwa221-lgtm/lunch-map/pull/8)·[#14](https://github.com/seohwa221-lgtm/lunch-map/pull/14) 목록 끌 때 글자 선택, 주황 점 잘림  · 12/16 08:42
- 🎨 [#17](https://github.com/seohwa221-lgtm/lunch-map/pull/17)·[#19](https://github.com/seohwa221-lgtm/lunch-map/pull/19) 목록 위 출발 문구를 회사 이름 한 줄로  · 12/16 09:43
- 🎨 [#29](https://github.com/seohwa221-lgtm/lunch-map/pull/29) 첫 화면 사내 전용 안내  · 12/16 14:03
- ✨ [#86](https://github.com/seohwa221-lgtm/lunch-map/pull/86) 모든 창에 닫기(X), 바깥 눌러 닫기  · 12/17 19:33
- 🎨 [#88](https://github.com/seohwa221-lgtm/lunch-map/pull/88) 뒤로·X를 스크롤해도 위에 고정  · 12/17 19:44
- ✨ [#146](https://github.com/seohwa221-lgtm/lunch-map/pull/146) 왼쪽 위 뒤로는 한 단계 전 화면으로  · 12/18 10:40
- ✨ [#114](https://github.com/seohwa221-lgtm/lunch-map/pull/114) 새 버전이 나오면 새로고침 안내  · 12/18 00:22
- ✨ [#174](https://github.com/seohwa221-lgtm/lunch-map/pull/174) 업데이트 뒤 '새로워진 점' 안내 창  · 12/19 02:10
- 🔧 [#207](https://github.com/seohwa221-lgtm/lunch-map/pull/207) '새로워진 점' 날짜  · 12/19 17:34
- 🔧 [#173](https://github.com/seohwa221-lgtm/lunch-map/pull/173)·[#175](https://github.com/seohwa221-lgtm/lunch-map/pull/175)·[#176](https://github.com/seohwa221-lgtm/lunch-map/pull/176) PC 목록 모임 버튼 아래 간격 (#176에서 해결)  · 12/19 02:15
- 🎨 [#194](https://github.com/seohwa221-lgtm/lunch-map/pull/194) 여백 정리: 버튼·칩 8px, 카드 안쪽 16px  · 12/19 16:45
- 🎨 [#199](https://github.com/seohwa221-lgtm/lunch-map/pull/199) 근무지 칩·구내식당 간격  · 12/19 17:10
- 🎨 [#203](https://github.com/seohwa221-lgtm/lunch-map/pull/203) 근무지 바꿀 때 뜨던 알림 없애기  · 12/19 17:09
- 🎨 [#221](https://github.com/seohwa221-lgtm/lunch-map/pull/221) 처음 화면 가운데 지도 그림  · 12/19 20:04
- 🔧 [#244](https://github.com/seohwa221-lgtm/lunch-map/pull/244) 삭제 버튼에 마우스를 올리면 내려가던 것  · 12/20 12:32
- 🎨 [#254](https://github.com/seohwa221-lgtm/lunch-map/pull/254) 코코넛 UI 느낌: 떠 있는 카드, 결과 버튼·토스트, 옆으로 밀어 탭 넘기기  · 12/20 19:52

### 로고·색

*지금: 앱 이름·아이콘은 '부강면' 핀 로고, 색은 크림·잉크 블랙·번트 오렌지*

- 🎨 [#91](https://github.com/seohwa221-lgtm/lunch-map/pull/91)·[#101](https://github.com/seohwa221-lgtm/lunch-map/pull/101)·[#105](https://github.com/seohwa221-lgtm/lunch-map/pull/105)·[#109](https://github.com/seohwa221-lgtm/lunch-map/pull/109) 로고를 '부강면' 핀으로 (앱 아이콘·검색창·홈 화면·첫 화면)  · 12/17 23:13
- 🎨 [#107](https://github.com/seohwa221-lgtm/lunch-map/pull/107)·[#108](https://github.com/seohwa221-lgtm/lunch-map/pull/108) 아우모비오 주황·그라데이션, 보라 빼기  · 12/17 23:10
- 🎨 [#251](https://github.com/seohwa221-lgtm/lunch-map/pull/251) 앱 색을 크림·잉크 블랙·번트 오렌지로 통일  · 12/20 17:13

### 휴대폰 화면

*지금: 아래 목록 창 대신 검색창으로 목록 열기, 왼쪽 목록은 밀어서 접기, 근무지 칩 줄은 화살표로 넘기기*

- ✨ [#104](https://github.com/seohwa221-lgtm/lunch-map/pull/104) 폰에서 앱처럼: 홈 화면 추가 안내, 제스처·키보드 정리  · 12/17 22:37
- 🗑️ [#106](https://github.com/seohwa221-lgtm/lunch-map/pull/106) 앱 설치 권하기 철회, 화면을 크게  · 12/17 22:58
- ✨ [#123](https://github.com/seohwa221-lgtm/lunch-map/pull/123) 왼쪽 목록 밀어서·지도 눌러 접기  · 12/18 01:22
- 🎨 [#125](https://github.com/seohwa221-lgtm/lunch-map/pull/125) 밀어 접기 기준 높이기  · 12/18 01:25
- 🎨 [#147](https://github.com/seohwa221-lgtm/lunch-map/pull/147)·[#149](https://github.com/seohwa221-lgtm/lunch-map/pull/149)·[#151](https://github.com/seohwa221-lgtm/lunch-map/pull/151) 아래 목록 창 접어 두기, 검색창 누르면 펼치기, 키보드 출렁임 없애기  · 12/18 11:35
- ✨ [#155](https://github.com/seohwa221-lgtm/lunch-map/pull/155) 아래 목록 창 없애고 검색창으로 목록 열기  · 12/18 12:58
- 🎨 [#157](https://github.com/seohwa221-lgtm/lunch-map/pull/157)·[#158](https://github.com/seohwa221-lgtm/lunch-map/pull/158)·[#159](https://github.com/seohwa221-lgtm/lunch-map/pull/159)·[#160](https://github.com/seohwa221-lgtm/lunch-map/pull/160) 검색 목록 위치, 닫기 버튼, 쓸어내려 닫기  · 12/18 13:26
- 🎨 [#188](https://github.com/seohwa221-lgtm/lunch-map/pull/188) 아래 창은 조금만 끌어도 움직이게  · 12/19 14:51
- 🎨 [#193](https://github.com/seohwa221-lgtm/lunch-map/pull/193) 근무지 버튼을 위 버튼 줄과 띄우기  · 12/19 16:28
- 🎨 [#214](https://github.com/seohwa221-lgtm/lunch-map/pull/214) 검색 결과 맞춤 위치  · 12/19 17:56
- 🎨 [#215](https://github.com/seohwa221-lgtm/lunch-map/pull/215) 접힌 목록 줄의 [펼치기] 버튼 없애기  · 12/19 18:06
- ✨ [#226](https://github.com/seohwa221-lgtm/lunch-map/pull/226) 근무지 칩 줄 양쪽 화살표  · 12/19 23:22
- 🔧 [#228](https://github.com/seohwa221-lgtm/lunch-map/pull/228)·[#230](https://github.com/seohwa221-lgtm/lunch-map/pull/230)·[#231](https://github.com/seohwa221-lgtm/lunch-map/pull/231) 화살표가 안 보이거나 칩이 비치던 것  · 12/19 23:35

### 움직임

*지금: 화면 전환·탭·버튼에 짧고 가벼운 움직임*

- 🎨 [#222](https://github.com/seohwa221-lgtm/lunch-map/pull/222) 불러오기 빈 틀, 화면 전환, 탭 밑줄, 좋아요 조각  · 12/19 22:34
- 🎨 [#223](https://github.com/seohwa221-lgtm/lunch-map/pull/223) 지도 전환 원형 퍼짐, 가입 단계, 길게 눌러 삭제, 알림 밀어서 지우기  · 12/19 22:47
- 🎨 [#246](https://github.com/seohwa221-lgtm/lunch-map/pull/246) 아래 탭 거품, ⋯ 메뉴 튕기며 올라옴  · 12/20 13:20
- 🎨 [#248](https://github.com/seohwa221-lgtm/lunch-map/pull/248)·[#249](https://github.com/seohwa221-lgtm/lunch-map/pull/249) 로그인·가입 창 물결 (처음 한 번만), 탭·단계 전환은 가볍게  · 12/20 15:31
- 🎨 [#250](https://github.com/seohwa221-lgtm/lunch-map/pull/250) 고르는 줄·칩·스위치 부드럽게  · 12/20 15:41

### 문서

*지금: README(작업 뿌리·백엔드 구조), docs/ 문서, PR 점검표*

- 📝 [#25](https://github.com/seohwa221-lgtm/lunch-map/pull/25) README에 앱 구조  · 12/16 10:48
- 📝 [#78](https://github.com/seohwa221-lgtm/lunch-map/pull/78) README 새로 쓰기, 작업 기록·앱 구조 문서  · 12/17 18:01
- 📝 [#79](https://github.com/seohwa221-lgtm/lunch-map/pull/79)·[#80](https://github.com/seohwa221-lgtm/lunch-map/pull/80)·[#81](https://github.com/seohwa221-lgtm/lunch-map/pull/81)·[#83](https://github.com/seohwa221-lgtm/lunch-map/pull/83) 작업 타임라인·작업 기록 웹페이지·마인드맵을 만들었다가 정리  · 12/17 19:00
- 📝 [#82](https://github.com/seohwa221-lgtm/lunch-map/pull/82) README에 작업 뿌리  · 12/17 18:55
- 📝 [#187](https://github.com/seohwa221-lgtm/lunch-map/pull/187)·[#191](https://github.com/seohwa221-lgtm/lunch-map/pull/191)·[#258](https://github.com/seohwa221-lgtm/lunch-map/pull/258) 작업 뿌리에 빠진 PR 몰아서 넣기  · 12/20 21:17
- 📝 [#260](https://github.com/seohwa221-lgtm/lunch-map/pull/260) 작업 뿌리 모양 바꾸기: 종류 표시, 고침 묶기, 지금 상태, 없앤 기능 따로  · 12/20 22:39
- 📝 [#84](https://github.com/seohwa221-lgtm/lunch-map/pull/84) README 백엔드 구조 그림  · 12/17 19:17
- 📝 [#127](https://github.com/seohwa221-lgtm/lunch-map/pull/127) 사진 잘리지 않게 바꾼 내용 기록  · 12/18 01:35
- 📝 [#219](https://github.com/seohwa221-lgtm/lunch-map/pull/219) 안드로이드 뒤로 버튼 기록  · 12/19 19:43
- 📝 [#287](https://github.com/seohwa221-lgtm/lunch-map/pull/287) 작업 기록(HISTORY.md)을 작업 뿌리와 같은 순서로 최신화  · 12/21 13:10

## 🗑️ 없앤 기능

### 맛집 등급 S·A·B·N

*지금: 12/20 없앰. 지금 전체 지도 목록은 별점 평균순*

- ✨ [#117](https://github.com/seohwa221-lgtm/lunch-map/pull/117) 맛집 등급, 근무지별 근무자 수  · 12/18 00:51
- 🎨 [#129](https://github.com/seohwa221-lgtm/lunch-map/pull/129) 배점 합 100점  · 12/18 08:21
- 🗑️ [#257](https://github.com/seohwa221-lgtm/lunch-map/pull/257) 등급 기능 없앰  · 12/20 21:11

### 1:1 메시지

*지금: 12/20 없앰. 그 자리에 알림, 알림 자리에 같이 먹어요*

- ✨ [#120](https://github.com/seohwa221-lgtm/lunch-map/pull/120) 동료끼리 1:1 메시지, 차단·신고  · 12/18 00:55
- 🔧 [#122](https://github.com/seohwa221-lgtm/lunch-map/pull/122) 첫 대화방이 '불러오는 중'에서 멈추던 것  · 12/18 01:07
- 🗑️ [#232](https://github.com/seohwa221-lgtm/lunch-map/pull/232) 메시지 기능 없앰  · 12/20 00:00
- 🔧 [#233](https://github.com/seohwa221-lgtm/lunch-map/pull/233) 없앤 메시지 주소로 들어오면 지도로  · 12/20 00:04

### 팔로우

*지금: 12/20 없앰 (#35에서 만듦). 우리 회사 사람끼리 후기를 나누는 앱이라서*

- 🔧 [#45](https://github.com/seohwa221-lgtm/lunch-map/pull/45) 팔로워·팔로잉 숫자가 '-'로 바뀌던 것  · 12/17 01:04
- 🔧 [#130](https://github.com/seohwa221-lgtm/lunch-map/pull/130) 팔로우 알림 한 번만  · 12/18 08:30
- 🗑️ [#245](https://github.com/seohwa221-lgtm/lunch-map/pull/245) 피드 팔로잉 탭과 팔로우 기능 없앰  · 12/20 12:55

### 휴대폰 푸시 알림

*지금: 12/19 없앰 (#61에서 만듦). 앱 안 알림만 남김*

- 🗑️ [#172](https://github.com/seohwa221-lgtm/lunch-map/pull/172) 휴대폰 푸시 알림 발송 없앰  · 12/19 01:37
