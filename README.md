# 부강 점심지도

회사 동료들이 함께 만드는 **점심 맛집 지도**이자, 사진 후기를 나누는 **사내 커뮤니티**입니다.
처음 회사는 아우모비오 일렉트로닉스 세종공장이고, 다른 회사도 가입해서 자기 회사 지도를 만들 수 있습니다.

**👉 사이트: https://seohwa221-lgtm.github.io/lunch-map/** (휴대폰·PC 브라우저, 설치 필요 없음 · 운영 비용 0원)

---

## 🌳 작업 뿌리

앱을 테마 → 세부 기능 → 그 부분을 바꾼 커밋(PR) 순서로 뻗어 나가게 정리했습니다. 번호를 누르면 그 커밋으로 가고, 옆의 작은 글씨는 합친 시각(한국 시간)입니다.

```mermaid
mindmap
  root((🌳 부강 점심지도))
    🗺️ 지도
      길찾기·출발지 4
      핀·위치 찍기 2
      건물 표시 4
      주변 식당·묶음 8
      지도 그림 2
    🍽️ 맛집
      등록·검색 6
      가게 정보 7
      예약·공유 1
    📸 후기·피드
      사진·좋아요 1
      피드·댓글·팔로우 3
      후기 쓰기 2
    🔐 로그인·가입
      회사 메일 로그인 3
      둘러보기 5
      다른 가입 방법 1
      소속 3
    🛠️ 운영·관리
      운영자 6
      관리자 화면 2
      시험 계정 2
    🔔 알림
      알림·푸시 1
    🛡️ 보안·데이터
      저장 1
      정책·신고 2
      보안 규칙 3
    ✨ 화면·문서
      화면 다듬기 6
      문서 5
```

<!-- 새 커밋 추가: 아래 <pre> 안 알맞은 테마·세부 기능 밑에 "├─ <a href="PR 주소">#번호</a> 한 줄 설명  <sub>MM/DD HH:MM</sub>" 한 줄을 넣고, 마지막 줄은 └─ 로 바꾼다. 테마 옆 <sub> 숫자도 고친다. -->

<pre>
🌳 <b>부강 점심지도</b>
├─ <b>🗺️ 지도</b>  <sub>20</sub>
│  ├─ 길찾기·출발지
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/4">#4</a> 카카오맵 길찾기 출발지 자동 지정  <sub>12/16 00:09</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/5">#5</a> 휴대폰 길찾기 출발지  <sub>12/16 00:18</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/6">#6</a> 카카오 공식 길찾기 링크  <sub>12/16 00:22</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/65">#65</a> 회사 바꾸면 출발지도 바꾸기  <sub>12/17 13:29</sub>
│  ├─ 핀·위치 찍기
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/9">#9</a> 위치 찍기 시작점 고정  <sub>12/16 00:37</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/27">#27</a> 핀에 대표 사진  <sub>12/16 11:51</sub>
│  ├─ 건물 표시
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/10">#10</a> 가게 건물 테두리  <sub>12/16 00:40</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/11">#11</a> 모든 건물 칠해지던 문제  <sub>12/16 00:43</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/12">#12</a> 핀 있는 건물 하나만  <sub>12/16 00:48</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/28">#28</a> 건물 하나만 칠하기 · 리뷰 사진  <sub>12/16 13:29</sub>
│  ├─ 주변 식당·묶음
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/22">#22</a> 카카오 점·반경 링 표시  <sub>12/16 10:14</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/24">#24</a> 식당 점 덜 확대해도 보이게  <sub>12/16 10:45</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/46">#46</a> 같은 건물 핀 하나로 묶기  <sub>12/17 01:13</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/47">#47</a> 주변 식당 숫자 동그라미  <sub>12/17 07:08</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/71">#71</a> 확대·축소에 맞춰 합치고 나누기  <sub>12/17 16:52</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/72">#72</a> 주변 식당은 버튼으로, 핀 강조  <sub>12/17 17:05</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/76">#76</a> 묶음 누르면 식당 목록  <sub>12/17 17:38</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/77">#77</a> 묶음 목록 아이콘 수정  <sub>12/17 17:40</sub>
│  └─ 지도 그림
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/23">#23</a> 도로 번호 빈 네모 수정  <sub>12/16 10:38</sub>
│     └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/52">#52</a> 역·터미널·랜드마크  <sub>12/17 11:06</sub>
│
├─ <b>🍽️ 맛집</b>  <sub>14</sub>
│  ├─ 등록·검색
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/1">#1</a> 카카오 장소 검색으로 등록  <sub>12/15 22:48</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/13">#13</a> 음식점·카페만 검색  <sub>12/16 08:22</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/21">#21</a> 검색창으로 등록 · 주변 식당  <sub>12/16 10:09</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/32">#32</a> 업종어 검색 · 자동 검색  <sub>12/16 15:14</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/66">#66</a> 검색어 쉽게 지우기  <sub>12/17 13:37</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/68">#68</a> 필터 다시 누르면 전체  <sub>12/17 13:38</sub>
│  ├─ 가게 정보
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/3">#3</a> 중복 막기 · 내 글 수정  <sub>12/15 23:57</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/20">#20</a> 누구나 정보 수정  <sub>12/16 09:56</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/33">#33</a> 원클릭 입력 · 영업시간 선택  <sub>12/16 18:50</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/43">#43</a> 영업시간 줄 나눠 쓰기  <sub>12/17 01:00</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/44">#44</a> 영업시간 칸 높이  <sub>12/17 12:57</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/73">#73</a> 상세: 사진 자리 · 버튼 작게  <sub>12/17 17:06</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/74">#74</a> 차로·걸어서 버튼 크기  <sub>12/17 17:22</sub>
│  └─ 예약·공유
│     └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/18">#18</a> 예약·공유 버튼  <sub>12/16 09:41</sub>
│
├─ <b>📸 후기·피드</b>  <sub>6</sub>
│  ├─ 사진·좋아요
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/26">#26</a> 가게 사진 · 좋아요 1등 대표 사진  <sub>12/16 11:34</sub>
│  ├─ 피드·댓글·팔로우
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/35">#35</a> 회사별 피드·댓글·팔로우·프로필  <sub>12/16 22:26</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/37">#37</a> 피드 가게 이름 바로 표시  <sub>12/16 22:38</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/45">#45</a> 팔로워 숫자 오류 수정  <sub>12/17 01:04</sub>
│  └─ 후기 쓰기
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/62">#62</a> 나만 보기 공개 범위  <sub>12/17 13:01</sub>
│     └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/63">#63</a> 내 후기 고치기 버튼  <sub>12/17 13:19</sub>
│
├─ <b>🔐 로그인·가입</b>  <sub>12</sub>
│  ├─ 회사 메일 로그인
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/15">#15</a> 회사 메일로만 로그인  <sub>12/16 08:56</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/16">#16</a> 자동 로그인 · 마이페이지  <sub>12/16 09:17</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/31">#31</a> Enter 시 비밀번호 사라짐  <sub>12/16 15:09</sub>
│  ├─ 둘러보기
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/34">#34</a> 로그인 없이 둘러보기  <sub>12/16 19:26</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/38">#38</a> 비로그인 수정: 안내 문구  <sub>12/16 23:45</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/40">#40</a> 비로그인 쓰기: 안내 문구  <sub>12/16 23:48</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/49">#49</a> 회사 고르기 + 맛집 정보만  <sub>12/17 10:43</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/50">#50</a> 예전 기기에서도 회사 고르기  <sub>12/17 10:46</sub>
│  ├─ 다른 가입 방법
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/51">#51</a> 명함 인증 · 동료 초대  <sub>12/17 11:01</sub>
│  └─ 소속
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/64">#64</a> 회사 메일이면 바로 그 회사  <sub>12/17 13:24</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/67">#67</a> 회사 메일 계정 소속 고정  <sub>12/17 13:37</sub>
│     └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/69">#69</a> 고정 계정은 다른 회사 안 보임  <sub>12/17 14:53</sub>
│
├─ <b>🛠️ 운영·관리</b>  <sub>10</sub>
│  ├─ 운영자
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/41">#41</a> 앱 전체 운영자  <sub>12/17 00:23</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/42">#42</a> 모든 회사 후기 보기  <sub>12/17 00:38</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/53">#53</a> 관리자는 서화 한 명  <sub>12/17 11:13</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/54">#54</a> 운영자/회사 관리자 · 엑셀 멤버  <sub>12/17 11:26</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/59">#59</a> 명함 승인 회사 · 정보 바꾸기  <sub>12/17 12:44</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/60">#60</a> 프로필 버튼 정리  <sub>12/17 12:56</sub>
│  ├─ 관리자 화면
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/57">#57</a> 탭 가로 스크롤 · 여백  <sub>12/17 12:28</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/58">#58</a> [관리하기] 버튼 수정  <sub>12/17 12:32</sub>
│  └─ 시험 계정
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/39">#39</a> 다른 회사 가입 점검용  <sub>12/16 23:47</sub>
│     └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/70">#70</a> 회사별 보기 전용 · 일반 화면  <sub>12/17 15:18</sub>
│
├─ <b>🔔 알림</b>  <sub>1</sub>
│  └─ 알림·푸시
│     └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/61">#61</a> 알림 설정 · 휴대폰 푸시  <sub>12/17 12:59</sub>
│
├─ <b>🛡️ 보안·데이터</b>  <sub>6</sub>
│  ├─ 저장
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/2">#2</a> Firebase에 저장해 동료와 공유  <sub>12/15 23:27</sub>
│  ├─ 정책·신고
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/30">#30</a> 카카오 정책 맞춤 · 신고  <sub>12/16 15:01</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/36">#36</a> 개인정보 동의 · 없어진 가게  <sub>12/16 22:33</sub>
│  └─ 보안 규칙
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/48">#48</a> 보안 점검  <sub>12/17 07:36</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/55">#55</a> 규칙 GitHub 자동 게시  <sub>12/17 11:41</sub>
│     └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/56">#56</a> 열쇠 파일 없이 인증  <sub>12/17 11:48</sub>
│
└─ <b>✨ 화면·문서</b>  <sub>11</sub>
   ├─ 화면 다듬기
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/7">#7</a> 목록 패널 · 필터 흐림  <sub>12/16 00:31</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/8">#8</a> 목록 끌 때 글자 선택 막기  <sub>12/16 00:34</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/14">#14</a> 주황 점 잘림  <sub>12/16 08:42</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/17">#17</a> 출발 문구 회사 이름  <sub>12/16 09:40</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/19">#19</a> 출발 문구 한 줄  <sub>12/16 09:43</sub>
   │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/29">#29</a> 첫 화면 안내  <sub>12/16 14:03</sub>
   └─ 문서
      ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/25">#25</a> README 앱 구조  <sub>12/16 10:48</sub>
      ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/78">#78</a> README 새로 쓰기  <sub>12/17 18:01</sub>
      ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/79">#79</a> 타임라인 그림  <sub>12/17 18:29</sub>
      ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/80">#80</a> 작업 기록 웹페이지  <sub>12/17 18:41</sub>
      └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/81">#81</a> README 작업 타임라인  <sub>12/17 18:46</sub>
</pre>

---

## 작업 타임라인

> 2026-12-15 밤 ~ 12-17 · Pull Request **80개** · 운영 비용 0원<br>
> 🗺️ 지도 · 🍽️ 맛집 · 📸 사진·후기 · 🔐 로그인·가입 · 🛠️ 운영·관리자 · 🔔 알림 · 🛡️ 보안·데이터 · ✨ 정리

<!-- 새 작업 추가: 맨 아래에 같은 모양으로 단계(### 날짜 · 시간대 / **번호. 제목** / PR 범위·막대·개수 / 핵심 3~5줄 / PR 전체 표)를 덧붙이고 위 PR 개수를 고친다. -->

### 12/15 (화) · 밤 22:48 ~ 23:57
**1. 첫 공유 버전**  
`PR #1~#3` ▰▰▱▱▱▱▱▱▱▱▱▱ **3개**

- 🍽️ 카카오 장소 검색으로 맛집 등록 [#1](https://github.com/seohwa221-lgtm/lunch-map/pull/1)
- 🛡️ Firebase에 저장해 동료와 공유 [#2](https://github.com/seohwa221-lgtm/lunch-map/pull/2)
- 🍽️ 중복 등록 막기, 내 글 수정·삭제 [#3](https://github.com/seohwa221-lgtm/lunch-map/pull/3)

<details><summary>PR 전체 보기</summary>

| PR | 합친 시각 | 내용 |
|---|---|---|
| [#1](https://github.com/seohwa221-lgtm/lunch-map/pull/1) | 12-15 22:48 | 맛집 등록에 카카오 장소 검색 추가 |
| [#2](https://github.com/seohwa221-lgtm/lunch-map/pull/2) | 12-15 23:27 | 동료 공유: 맛집·리뷰를 Firebase에 저장 |
| [#3](https://github.com/seohwa221-lgtm/lunch-map/pull/3) | 12-15 23:57 | 예시 식당 정리, 중복 등록 막기, 내가 쓴 글 수정·삭제 |

</details>

### 12/16 (수) · 새벽 00:09 ~ 00:48
**2. 지도·길찾기 다듬기**  
`PR #4~#12` ▰▰▰▰▰▱▱▱▱▱▱▱ **9개**

- 🗺️ 카카오맵 길찾기 출발지 고정 [#4](https://github.com/seohwa221-lgtm/lunch-map/pull/4) [#5](https://github.com/seohwa221-lgtm/lunch-map/pull/5) [#6](https://github.com/seohwa221-lgtm/lunch-map/pull/6)
- 🗺️ 지도 핀 고정, 위치 찍기 [#5](https://github.com/seohwa221-lgtm/lunch-map/pull/5) [#9](https://github.com/seohwa221-lgtm/lunch-map/pull/9)
- 🗺️ 가게 건물 테두리 표시 [#10](https://github.com/seohwa221-lgtm/lunch-map/pull/10) [#11](https://github.com/seohwa221-lgtm/lunch-map/pull/11) [#12](https://github.com/seohwa221-lgtm/lunch-map/pull/12)

<details><summary>PR 전체 보기</summary>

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

</details>

### 12/16 (수) · 낮 08:22 ~ 19:26
**3. 회사 메일 로그인과 사진**  
`PR #13~#34` ▰▰▰▰▰▰▰▰▰▰▰▰ **22개**

- 🔐 회사 메일 로그인·마이페이지 [#15](https://github.com/seohwa221-lgtm/lunch-map/pull/15) [#16](https://github.com/seohwa221-lgtm/lunch-map/pull/16)
- 🍽️ 누구나 고치는 가게 정보, 영업시간 입력 [#20](https://github.com/seohwa221-lgtm/lunch-map/pull/20) [#21](https://github.com/seohwa221-lgtm/lunch-map/pull/21) [#33](https://github.com/seohwa221-lgtm/lunch-map/pull/33)
- 🍽️ 예약·공유 버튼 [#18](https://github.com/seohwa221-lgtm/lunch-map/pull/18)
- 📸 사진·좋아요, 리뷰 사진 [#26](https://github.com/seohwa221-lgtm/lunch-map/pull/26) [#27](https://github.com/seohwa221-lgtm/lunch-map/pull/27) [#28](https://github.com/seohwa221-lgtm/lunch-map/pull/28)
- 🛡️ 카카오 정책 맞춤, 신고 [#30](https://github.com/seohwa221-lgtm/lunch-map/pull/30)
- 🔐 로그인 없이 둘러보기 [#34](https://github.com/seohwa221-lgtm/lunch-map/pull/34)

<details><summary>PR 전체 보기</summary>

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

</details>

### 12/16 (수) · 밤 22:26 ~ 23:48
**4. ⭐ 큰 개편: 회사별 커뮤니티**  
`PR #35~#40` ▰▰▰▱▱▱▱▱▱▱▱▱ **6개**

- 🗺️ 회사별 지도 [#35](https://github.com/seohwa221-lgtm/lunch-map/pull/35)
- 📸 피드·댓글·팔로우·프로필·알림 [#35](https://github.com/seohwa221-lgtm/lunch-map/pull/35) [#37](https://github.com/seohwa221-lgtm/lunch-map/pull/37)
- 🛠️ 관리자 화면 [#35](https://github.com/seohwa221-lgtm/lunch-map/pull/35)
- 🛡️ 개인정보 동의, 기존 데이터 이전 [#35](https://github.com/seohwa221-lgtm/lunch-map/pull/35) [#36](https://github.com/seohwa221-lgtm/lunch-map/pull/36)

<details><summary>PR 전체 보기</summary>

| PR | 합친 시각 | 내용 |
|---|---|---|
| [#35](https://github.com/seohwa221-lgtm/lunch-map/pull/35) | 12-16 22:26 | 회사별 지도·피드·프로필·팔로우·알림·관리자 화면 |
| [#36](https://github.com/seohwa221-lgtm/lunch-map/pull/36) | 12-16 22:33 | 기존 사용자 동의 화면, 없어진 가게 표시 |
| [#37](https://github.com/seohwa221-lgtm/lunch-map/pull/37) | 12-16 22:38 | 피드의 카카오 가게 이름 바로 표시 |
| [#38](https://github.com/seohwa221-lgtm/lunch-map/pull/38) | 12-16 23:45 | 비로그인 정보 수정: 로그인 창 대신 안내 문구 |
| [#39](https://github.com/seohwa221-lgtm/lunch-map/pull/39) | 12-16 23:47 | 다른 회사 가입 점검용 시험 계정 |
| [#40](https://github.com/seohwa221-lgtm/lunch-map/pull/40) | 12-16 23:48 | 비로그인 쓰기 버튼: 로그인 창 대신 안내 문구 |

</details>

### 12/17 (목) · 새벽 00:23 ~ 07:08
**5. 운영자와 지도 묶기**  
`PR #41~#47` ▰▰▰▰▱▱▱▱▱▱▱▱ **7개**

- 🛠️ 앱 전체 운영자 [#41](https://github.com/seohwa221-lgtm/lunch-map/pull/41) [#42](https://github.com/seohwa221-lgtm/lunch-map/pull/42)
- 🍽️ 영업시간 줄 나눠 쓰기 [#43](https://github.com/seohwa221-lgtm/lunch-map/pull/43) [#44](https://github.com/seohwa221-lgtm/lunch-map/pull/44)
- 🗺️ 핀 묶기, 주변 식당 숫자 동그라미 [#46](https://github.com/seohwa221-lgtm/lunch-map/pull/46) [#47](https://github.com/seohwa221-lgtm/lunch-map/pull/47)

<details><summary>PR 전체 보기</summary>

| PR | 합친 시각 | 내용 |
|---|---|---|
| [#41](https://github.com/seohwa221-lgtm/lunch-map/pull/41) | 12-17 00:23 | 앱 전체 운영자: 모든 회사 보기·관리 |
| [#42](https://github.com/seohwa221-lgtm/lunch-map/pull/42) | 12-17 00:38 | 운영자: 모든 회사 후기 보기('우리 회사만' 포함), 회사 골라 보기 |
| [#43](https://github.com/seohwa221-lgtm/lunch-map/pull/43) | 12-17 01:00 | 영업시간 줄 나눠 쓰기 |
| [#44](https://github.com/seohwa221-lgtm/lunch-map/pull/44) | 12-17 12:57 | 영업시간 칸 높이 늘리기 |
| [#45](https://github.com/seohwa221-lgtm/lunch-map/pull/45) | 12-17 01:04 | 팔로우 후 팔로워·팔로잉 숫자가 '-'로 바뀌던 문제 고침 |
| [#46](https://github.com/seohwa221-lgtm/lunch-map/pull/46) | 12-17 01:13 | 지도 핀 묶기: 같은 건물은 핀 하나, 축소하면 가까운 핀 합치기 |
| [#47](https://github.com/seohwa221-lgtm/lunch-map/pull/47) | 12-17 07:08 | 지도 주변 식당 점을 숫자 동그라미로 묶기 |

</details>

### 12/17 (목) · 오전 07:36 ~ 12:56
**6. 보안 · 가입 · 역할**  
`PR #48~#60` ▰▰▰▰▰▰▰▱▱▱▱▱ **13개**

- 🛡️ 보안 점검 [#48](https://github.com/seohwa221-lgtm/lunch-map/pull/48)
- 🔐 회사 고르기 [#49](https://github.com/seohwa221-lgtm/lunch-map/pull/49) [#50](https://github.com/seohwa221-lgtm/lunch-map/pull/50)
- 🔐 명함 인증·동료 초대 가입 [#51](https://github.com/seohwa221-lgtm/lunch-map/pull/51)
- 🛠️ 운영자 / 회사 관리자, 엑셀 멤버 등록 [#53](https://github.com/seohwa221-lgtm/lunch-map/pull/53) [#54](https://github.com/seohwa221-lgtm/lunch-map/pull/54) [#59](https://github.com/seohwa221-lgtm/lunch-map/pull/59)
- 🛡️ 보안 규칙 자동 게시 [#55](https://github.com/seohwa221-lgtm/lunch-map/pull/55) [#56](https://github.com/seohwa221-lgtm/lunch-map/pull/56)

<details><summary>PR 전체 보기</summary>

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

</details>

### 12/17 (목) · 오후 12:59 ~ 17:40
**7. 알림과 마무리**  
`PR #61~#77` ▰▰▰▰▰▰▰▰▰▱▱▱ **16개**

- 🔔 알림 설정·휴대폰 푸시 [#61](https://github.com/seohwa221-lgtm/lunch-map/pull/61)
- 📸 나만 보기 후기 [#62](https://github.com/seohwa221-lgtm/lunch-map/pull/62)
- 🔐 회사 메일 계정 소속 고정 [#64](https://github.com/seohwa221-lgtm/lunch-map/pull/64) [#67](https://github.com/seohwa221-lgtm/lunch-map/pull/67) [#69](https://github.com/seohwa221-lgtm/lunch-map/pull/69)
- 🛠️ 시험 계정으로 일반 화면 보기 [#70](https://github.com/seohwa221-lgtm/lunch-map/pull/70)
- 🗺️ 지도 정리, 묶음 원 → 식당 목록 [#71](https://github.com/seohwa221-lgtm/lunch-map/pull/71) [#72](https://github.com/seohwa221-lgtm/lunch-map/pull/72) [#76](https://github.com/seohwa221-lgtm/lunch-map/pull/76) [#77](https://github.com/seohwa221-lgtm/lunch-map/pull/77)

<details><summary>PR 전체 보기</summary>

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

</details>

### 12/17 (목) · 저녁 18:01 ~
**8. GitHub 정리**  
`PR #78~#80` ▰▰▱▱▱▱▱▱▱▱▱▱ **3개**

- ✨ README·작업 기록 정리 [#78](https://github.com/seohwa221-lgtm/lunch-map/pull/78) [#79](https://github.com/seohwa221-lgtm/lunch-map/pull/79) [#80](https://github.com/seohwa221-lgtm/lunch-map/pull/80)

<details><summary>PR 전체 보기</summary>

| PR | 합친 시각 | 내용 |
|---|---|---|
| [#78](https://github.com/seohwa221-lgtm/lunch-map/pull/78) | 12-17 18:01 | README 새로 쓰기 + 작업 기록·앱 구조 문서 |
| [#79](https://github.com/seohwa221-lgtm/lunch-map/pull/79) | 12-17 18:29 | README: 작업 타임라인·작업 흐름 그림 추가 |
| [#80](https://github.com/seohwa221-lgtm/lunch-map/pull/80) | 12-17 18:41 | 작업 기록 웹페이지: 타임라인·기능별·작업 흐름 (새 PR 자동 추가) |

</details>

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

---

## 문서

| 문서 | 내용 |
|---|---|
| [docs/HISTORY.md](docs/HISTORY.md) | 같은 PR을 기능별로 모은 목록 |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | 화면·기능 상세, Firestore 데이터 구조, 보안 규칙, 외부 서비스·무료 한도, 설정값, 배포 순서 |
| [DESIGN.md](DESIGN.md) | 화면 디자인 기준 (참고한 앱, 색·글자·부품) |

## 바꾸고 배포하는 순서

1. 작업 브랜치에서 `index.html`·`firestore.rules` 수정
2. Pull Request를 `main`에 합치기
3. 자동 진행: GitHub Pages가 몇 분 안에 사이트 배포, 규칙이 바뀌었으면 GitHub Actions가 Firebase에 게시
