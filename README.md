# 부강 점심지도

회사 동료들이 함께 만드는 **점심 맛집 지도**이자, 사진 후기를 나누는 **사내 커뮤니티**입니다.
처음 회사는 아우모비오 일렉트로닉스 세종공장이고, 다른 회사도 가입해서 자기 회사 지도를 만들 수 있습니다.

**👉 사이트: https://seohwa221-lgtm.github.io/lunch-map/** (휴대폰·PC 브라우저, 설치 필요 없음 · 운영 비용 0원)

| 회사 고르기 | 지도와 맛집 목록 | 가게 정보·길찾기 |
|---|---|---|
| <img src="docs/images/company-select.jpg" width="220" alt="회사 고르기 화면"> | <img src="docs/images/map-list.jpg" width="360" alt="지도와 맛집 목록 화면"> | <img src="docs/images/place-detail.jpg" width="360" alt="가게 정보와 길찾기 화면"> |

---

## 무엇을 할 수 있나요

| 분류 | 할 수 있는 것 |
|---|---|
| 🗺️ 지도 | 회사에서 가까운 순 맛집 목록, 차·도보 이동 시간과 길, 카카오맵 길찾기 연결, 주변 식당 점·숫자 묶음, 역·랜드마크 표시 |
| 🍽️ 맛집 | 카카오 장소 검색으로 등록, 영업시간·메뉴·주차·가격대를 누구나 함께 고치기, 예약·공유 버튼, 필터, "오늘 뭐 먹지?" |
| 📸 후기·피드 | 사진 6장·긴 글 후기, 공개 범위(전체·회사 안·나만 보기), 피드(우리 회사·팔로잉·전체), 댓글·좋아요, 프로필·팔로우 |
| 🔐 로그인·회사 | 둘러보기는 로그인 없이, 쓸 때만 로그인. 회사 메일 인증, 명함 인증·동료 초대로 가입, 회사마다 따로 지도 |
| 🛠️ 관리 | 운영자(전체)·회사 관리자(회사별) 역할, 신고 처리, 가입자 관리, 엑셀로 멤버 미리 등록, 시험 계정으로 일반 화면 보기 |
| 🔔 알림 | 좋아요·댓글·팔로우 앱 안 알림, 종류별 끄기, 휴대폰 푸시 |

## 어떻게 만들어졌나요

```mermaid
flowchart LR
  U["사용자<br/>휴대폰·PC 브라우저"] --> GP["GitHub Pages<br/>index.html 한 파일"]
  GP --> FB["Firebase (무료 요금제)<br/>로그인 · Firestore 데이터<br/>보안 규칙"]
  GP --> EXT["무료 외부 서비스<br/>MapLibre·OpenFreeMap 지도<br/>카카오 장소 검색 · OSRM 길찾기"]
  GA["GitHub Actions"] -. main에 합치면 규칙 자동 게시 .-> FB
  GA -. 5분마다 휴대폰 푸시 발송 .-> U
```

서버 프로그램 없이 화면(`index.html`)이 Firebase와 외부 서비스에 직접 요청하고, "누가 무엇을 쓸 수 있는지"는 Firebase 보안 규칙(`firestore.rules`)이 검사합니다.
데이터 구조, 보안 규칙, 무료 사용량, 카카오 정책 대응은 **[앱 구조 자세히(docs/ARCHITECTURE.md)](docs/ARCHITECTURE.md)** 에 정리했습니다.

---

## 작업 기록 요약

2026년 12월 15일 밤 ~ 12월 17일 저녁, Pull Request **76개**를 `main`에 합쳤습니다.
PR마다 링크가 달린 전체 목록은 **[작업 기록(docs/HISTORY.md)](docs/HISTORY.md)** 에 있습니다.

```mermaid
timeline
  title 점심지도 작업 흐름
  12월 15일 밤 : 카카오 검색 등록 : Firebase로 동료와 공유
  12월 16일 새벽 : 카카오맵 길찾기 : 핀 고정·건물 표시
  12월 16일 낮 : 회사 메일 로그인 : 사진·좋아요·리뷰 사진 : 누구나 고치는 가게 정보 : 신고·카카오 정책 맞춤
  12월 16일 밤 : 회사별 지도 : 피드·댓글·팔로우·프로필 : 관리자 화면·개인정보 동의
  12월 17일 새벽 : 앱 전체 운영자 : 지도 핀·점 묶기
  12월 17일 오전 : 보안 점검 : 명함 인증·동료 초대 : 운영자·회사 관리자 역할 : 규칙 자동 게시
  12월 17일 오후 : 알림 설정·휴대폰 푸시 : 나만 보기 후기 : 회사 소속 고정 : 지도 화면 정리
```

| 날짜 | 주요 작업 | PR |
|---|---|---|
| 12/15 밤 | 카카오 장소 검색으로 맛집 등록, Firebase에 저장해 동료와 공유, 본인 글 수정·삭제 | [#1](https://github.com/seohwa221-lgtm/lunch-map/pull/1)~[#3](https://github.com/seohwa221-lgtm/lunch-map/pull/3) |
| 12/16 새벽 | 카카오맵 길찾기 출발지 고정, 위치 찍기 핀, 가게 건물 테두리 표시 | [#4](https://github.com/seohwa221-lgtm/lunch-map/pull/4)~[#12](https://github.com/seohwa221-lgtm/lunch-map/pull/12) |
| 12/16 낮 | 회사 메일 로그인, 예약·공유, 누구나 고치는 가게 정보, 사진·좋아요, 신고, 로그인 없이 둘러보기 | [#13](https://github.com/seohwa221-lgtm/lunch-map/pull/13)~[#34](https://github.com/seohwa221-lgtm/lunch-map/pull/34) |
| 12/16 밤 | 큰 개편: 회사별 지도, 피드·후기·댓글·팔로우·알림·프로필, 관리자 화면, 기존 데이터 이전 | [#35](https://github.com/seohwa221-lgtm/lunch-map/pull/35)~[#40](https://github.com/seohwa221-lgtm/lunch-map/pull/40) |
| 12/17 새벽 | 앱 전체 운영자, 영업시간 입력 개선, 지도 핀·주변 식당 묶기 | [#41](https://github.com/seohwa221-lgtm/lunch-map/pull/41)~[#47](https://github.com/seohwa221-lgtm/lunch-map/pull/47) |
| 12/17 오전 | 보안 점검, 회사 고르기, 명함 인증·동료 초대, 운영자·회사 관리자·엑셀 멤버 등록, 규칙 자동 게시 | [#48](https://github.com/seohwa221-lgtm/lunch-map/pull/48)~[#60](https://github.com/seohwa221-lgtm/lunch-map/pull/60) |
| 12/17 오후 | 알림 설정·휴대폰 푸시, 나만 보기, 회사 소속 고정, 시험 계정, 지도 묶음·상세 화면 정리 | [#61](https://github.com/seohwa221-lgtm/lunch-map/pull/61)~[#77](https://github.com/seohwa221-lgtm/lunch-map/pull/77) |

---

## 문서

| 문서 | 내용 |
|---|---|
| [docs/HISTORY.md](docs/HISTORY.md) | PR 76개 전체 기록 (날짜별·기능별, PR 링크) |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | 화면·기능 상세, Firestore 데이터 구조, 보안 규칙, 외부 서비스·무료 한도, 설정값, 배포 순서 |
| [DESIGN.md](DESIGN.md) | 화면 디자인 기준 (참고한 앱, 색·글자·부품) |

## 바꾸고 배포하는 순서

1. 작업 브랜치에서 `index.html`·`firestore.rules` 수정
2. Pull Request를 `main`에 합치기
3. 자동 진행: GitHub Pages가 몇 분 안에 사이트 배포, 규칙이 바뀌었으면 GitHub Actions가 Firebase에 게시
