# 부강면

회사 동료들이 함께 만드는 **점심 맛집 지도**이자, 사진 후기를 나누는 **사내 커뮤니티**입니다.
처음 회사는 아우모비오 일렉트로닉스 세종공장이고, 다른 회사도 가입해서 자기 회사 지도를 만들 수 있습니다.

**👉 사이트: https://seohwa221-lgtm.github.io/lunch-map/** (휴대폰·PC 브라우저, 설치 필요 없음 · 운영 비용 0원)

---

## 🌳 작업 뿌리

앱을 테마 → 세부 기능 → 그 부분을 바꾼 커밋(PR) 순서로 뻗어 나가게 정리했습니다. 번호를 누르면 그 커밋으로 가고, 옆의 작은 글씨는 합친 시각(한국 시간)입니다.

<!-- 새 커밋 추가: 아래 <pre> 안 알맞은 테마·세부 기능 밑에 "├─ <a href="PR 주소">#번호</a> 한 줄 설명  <sub>MM/DD HH:MM</sub>" 한 줄을 넣고, 마지막 줄은 └─ 로 바꾼다. 테마 옆 <sub> 숫자도 고친다. -->

<pre>
🌳 <b>부강면</b>
├─ <b>🗺️ 지도</b>  <sub>44</sub>
│  ├─ 길찾기·출발지
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/4">#4</a> 카카오맵 길찾기 출발지 자동 지정  <sub>12/16 00:09</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/5">#5</a> 휴대폰 길찾기 출발지  <sub>12/16 00:18</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/6">#6</a> 카카오 공식 길찾기 링크  <sub>12/16 00:22</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/65">#65</a> 회사 바꾸면 출발지도 바꾸기  <sub>12/17 13:29</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/189">#189</a> 한 회사 여러 근무지 바꿔 보기 · 명단 CSV 근무지 열  <sub>12/19 15:44</sub>
│  ├─ 핀·위치 찍기
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/9">#9</a> 위치 찍기 시작점 고정  <sub>12/16 00:37</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/27">#27</a> 핀에 대표 사진  <sub>12/16 11:51</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/111">#111</a> 핀 고정, 지도를 움직여 위치 찍기  <sub>12/17 23:46</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/152">#152</a> 주소 적으면 핀이 그 주소에서 시작  <sub>12/18 11:38</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/153">#153</a> 핀 찍기 막대 안내  <sub>12/18 11:40</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/154">#154</a> 핀 찍기 막대 안내 짧게  <sub>12/18 11:44</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/200">#200</a> 건물 이름 표시, 회사 지점에 핀 붙이기  <sub>12/19 16:57</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/204">#204</a> 주소에 핀 고정, 회사 이름 표시  <sub>12/19 17:15</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/209">#209</a> 위치 찍는 동안 설정 창이 지도를 가리던 문제  <sub>12/19 17:40</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/213">#213</a> 태블릿·PC에서도 위치 찍을 때 목록창 숨김  <sub>12/19 17:55</sub>
│  ├─ 건물 표시
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/10">#10</a> 가게 건물 테두리  <sub>12/16 00:40</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/11">#11</a> 모든 건물 칠해지던 문제  <sub>12/16 00:43</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/12">#12</a> 핀 있는 건물 하나만  <sub>12/16 00:48</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/28">#28</a> 건물 하나만 칠하기 · 리뷰 사진  <sub>12/16 13:29</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/89">#89</a> 3D 건물 그림자 최소화  <sub>12/17 19:51</sub>
│  ├─ 주변 식당·묶음
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/22">#22</a> 카카오 점·반경 링 표시  <sub>12/16 10:14</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/24">#24</a> 식당 점 덜 확대해도 보이게  <sub>12/16 10:45</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/46">#46</a> 같은 건물 핀 하나로 묶기  <sub>12/17 01:13</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/47">#47</a> 주변 식당 숫자 동그라미  <sub>12/17 07:08</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/71">#71</a> 확대·축소에 맞춰 합치고 나누기  <sub>12/17 16:52</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/72">#72</a> 주변 식당은 버튼으로, 핀 강조  <sub>12/17 17:05</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/76">#76</a> 묶음 누르면 식당 목록  <sub>12/17 17:38</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/77">#77</a> 묶음 목록 아이콘 수정  <sub>12/17 17:40</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/161">#161</a> 전체 지도에서도 주변 식당 버튼  <sub>12/18 16:09</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/211">#211</a> 검색 중 주변 식당 점도 목록과 같은 가게만  <sub>12/19 17:50</sub>
│  ├─ 지도 그림
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/23">#23</a> 도로 번호 빈 네모 수정  <sub>12/16 10:38</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/52">#52</a> 역·터미널·랜드마크  <sub>12/17 11:06</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/90">#90</a> 귀여운 차·기차 장식  <sub>12/17 20:22</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/94">#94</a> PC 지도 위쪽 여백(핀 안 가리게)  <sub>12/17 21:23</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/156">#156</a> 처음 열 때 주변 가게 다 보이게  <sub>12/18 13:01</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/241">#241</a> 지도 핀 뒤 회색 네모 없앰  <sub>12/20 12:05</sub>
│  ├─ 전체 지도
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/92">#92</a> 우리 회사/전체 지도 전환, 회사 색 마커, 전체 공개 후기만  <sub>12/17 21:00</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/93">#93</a> 핀 이름·필터·출발 이름표·사진 없음 칸 손보기  <sub>12/17 21:20</sub>
│  └─ 지도 위 도구
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/96">#96</a> 버튼 한 줄로 모으고 음식 종류 접기  <sub>12/17 21:40</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/97">#97</a> 한 줄 도구 안 보이던 문제  <sub>12/17 21:41</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/98">#98</a> 폰에서 한 줄 도구 글자 잘림  <sub>12/17 21:43</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/99">#99</a> 음식 종류 여러 개 고르기  <sub>12/17 21:54</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/116">#116</a> 한 줄 도구 회색 바탕 없애기  <sub>12/18 00:40</sub>
│     └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/212">#212</a> 검색하면 결과가 지도 화면에 들어오게  <sub>12/19 17:53</sub>
│
├─ <b>🍽️ 맛집</b>  <sub>27</sub>
│  ├─ 등록·검색
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/1">#1</a> 카카오 장소 검색으로 등록  <sub>12/15 22:48</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/13">#13</a> 음식점·카페만 검색  <sub>12/16 08:22</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/21">#21</a> 검색창으로 등록 · 주변 식당  <sub>12/16 10:09</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/32">#32</a> 업종어 검색 · 자동 검색  <sub>12/16 15:14</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/66">#66</a> 검색어 쉽게 지우기  <sub>12/17 13:37</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/68">#68</a> 필터 다시 누르면 전체  <sub>12/17 13:38</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/100">#100</a> 등록 때 가게 사진·첫 리뷰 같이  <sub>12/17 22:30</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/237">#237</a> 등록 때 카카오 가게 주소·전화 자동 표시  <sub>12/20 11:51</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/239">#239</a> 등록 화면 카카오맵 링크 줄바꿈 고침  <sub>12/20 11:56</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/243">#243</a> 등록 화면 단순하게 다듬기  <sub>12/20 12:25</sub>
│  ├─ 가게 정보
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/3">#3</a> 중복 막기 · 내 글 수정  <sub>12/15 23:57</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/20">#20</a> 누구나 정보 수정  <sub>12/16 09:56</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/33">#33</a> 원클릭 입력 · 영업시간 선택  <sub>12/16 18:50</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/43">#43</a> 영업시간 줄 나눠 쓰기  <sub>12/17 01:00</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/44">#44</a> 영업시간 칸 높이  <sub>12/17 12:57</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/73">#73</a> 상세: 사진 자리 · 버튼 작게  <sub>12/17 17:06</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/74">#74</a> 차로·걸어서 버튼 크기  <sub>12/17 17:22</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/126">#126</a> 가게 사진 잘리지 않게  <sub>12/18 01:33</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/148">#148</a> 관리자가 대표 사진 지정·해제  <sub>12/18 11:25</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/150">#150</a> 대표 사진 버튼 문구  <sub>12/18 11:32</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/253">#253</a> 도보 시간, 위치 확인 지도, 네이버·구글·카카오 링크, 사진 없음 안내  <sub>12/20 19:43</sub>
│  ├─ 예약·공유
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/18">#18</a> 예약·공유 버튼  <sub>12/16 09:41</sub>
│  ├─ 구내식당
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/118">#118</a> 근무지별 구내식당, 우리 회사끼리 후기  <sub>12/18 00:49</sub>
│  ├─ 등급·근무자 (12/20 기능 제거)
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/117">#117</a> 맛집 등급 S·A·B·N · 근무지별 근무자 수  <sub>12/18 00:51</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/129">#129</a> 등급 배점 합 100점  <sub>12/18 08:21</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/257">#257</a> 맛집 등급 기능 제거(별점 평균순으로)  <sub>12/20 21:11</sub>
│  └─ 주변 식당 둘러보기
│     └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/255">#255</a> 주변 식당 둘러보기 + 별점 한 번으로 '다녀왔어요' 등록  <sub>12/20 20:01</sub>
│
├─ <b>📸 후기·피드</b>  <sub>16</sub>
│  ├─ 사진·좋아요
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/26">#26</a> 가게 사진 · 좋아요 1등 대표 사진  <sub>12/16 11:34</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/112">#112</a> 사진 여러 장 한 번에 고르기  <sub>12/18 00:06</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/119">#119</a> 사진 PC ‹ › 넘기기 · 크게 보기  <sub>12/18 00:53</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/131">#131</a> 좋아요 누른 사람 목록  <sub>12/18 08:39</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/132">#132</a> 좋아요 N개 누르기 쉽게  <sub>12/18 08:54</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/133">#133</a> 좋아요 N개 범위가 하트와 안 겹치게  <sub>12/18 08:56</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/252">#252</a> 사진 안 올라갈 때 이유 보이기, 아이폰 HEIC 올리기  <sub>12/20 19:11</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/256">#256</a> 갤럭시 큰 사진은 고를 때 줄여서 올리기  <sub>12/20 20:45</sub>
│  ├─ 피드·댓글·팔로우
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/35">#35</a> 회사별 피드·댓글·팔로우·프로필  <sub>12/16 22:26</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/37">#37</a> 피드 가게 이름 바로 표시  <sub>12/16 22:38</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/45">#45</a> 팔로워 숫자 오류 수정  <sub>12/17 01:04</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/95">#95</a> 피드 [전체 회사] 탭을 일반 계정에도  <sub>12/17 21:27</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/245">#245</a> 피드 팔로잉 탭과 팔로우 기능 뺌  <sub>12/20 12:55</sub>
│  ├─ 후기 쓰기
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/62">#62</a> 나만 보기 공개 범위  <sub>12/17 13:01</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/63">#63</a> 내 후기 고치기 버튼  <sub>12/17 13:19</sub>
│  └─ 가고 싶은 곳
│     └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/247">#247</a> 가고 싶은 식당 별표(본인만) + 프로필 탭 3개  <sub>12/20 13:48</sub>
│
├─ <b>🔐 로그인·가입</b>  <sub>38</sub>
│  ├─ 회사 메일 로그인
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/15">#15</a> 회사 메일로만 로그인  <sub>12/16 08:56</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/16">#16</a> 자동 로그인 · 마이페이지  <sub>12/16 09:17</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/31">#31</a> Enter 시 비밀번호 사라짐  <sub>12/16 15:09</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/143">#143</a> 회사 메일 비밀번호 넣지 말라는 안내  <sub>12/18 10:19</sub>
│  ├─ 둘러보기
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/34">#34</a> 로그인 없이 둘러보기  <sub>12/16 19:26</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/38">#38</a> 비로그인 수정: 안내 문구  <sub>12/16 23:45</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/40">#40</a> 비로그인 쓰기: 안내 문구  <sub>12/16 23:48</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/49">#49</a> 회사 고르기 + 맛집 정보만  <sub>12/17 10:43</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/50">#50</a> 예전 기기에서도 회사 고르기  <sub>12/17 10:46</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/102">#102</a> 첫 화면 문구 · 개인정보 내용 보기 수정  <sub>12/17 22:33</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/184">#184</a> 비로그인 첫 화면: 로그인·가입 + 둘러보기  <sub>12/19 13:59</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/185">#185</a> 부강면 로고 누르면 내 회사 지도로  <sub>12/19 14:08</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/186">#186</a> 비로그인 피드 탭은 로그인 안내 팝업으로  <sub>12/19 14:22</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/198">#198</a> 다른 계정 보기 중엔 로고가 그 계정 회사 홈으로  <sub>12/19 16:44</sub>
│  ├─ 다른 가입 방법
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/51">#51</a> 명함 인증 · 동료 초대  <sub>12/17 11:01</sub>
│  ├─ 소속
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/64">#64</a> 회사 메일이면 바로 그 회사  <sub>12/17 13:24</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/67">#67</a> 회사 메일 계정 소속 고정  <sub>12/17 13:37</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/69">#69</a> 고정 계정은 다른 회사 안 보임  <sub>12/17 14:53</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/103">#103</a> 근무지 고르기 · 추가 요청  <sub>12/17 22:40</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/110">#110</a> 가입 직후 로그인 풀림  <sub>12/17 23:35</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/85">#85</a> 표시 이름 '팀 · 이름' 통일  <sub>12/17 19:32</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/87">#87</a> 이름 칸 문구에서 '실명' 빼기  <sub>12/17 19:43</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/163">#163</a> 가입 때 이름 없이 팀만  <sub>12/18 17:04</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/195">#195</a> 근무지 추가: 회사 이름으로 지점 찾기  <sub>12/19 16:37</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/197">#197</a> 지점 찾기 빠른 버튼(회사 이름 첫 낱말 검색)  <sub>12/19 16:42</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/202">#202</a> 손님 화면에는 근무지 선택 숨기기  <sub>12/19 17:06</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/205">#205</a> 근무지 찾기·회사 등록에 카카오 결과, 핀 고정 확대  <sub>12/19 17:31</sub>
│  ├─ 메일 링크·QR 입장
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/134">#134</a> 메일 링크 로그인 · PC QR로 폰 로그인  <sub>12/18 08:59</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/136">#136</a> 링크 로그인 창 닫으면 다시 안 열림  <sub>12/18 09:04</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/164">#164</a> 메일 링크는 등록·초대받은 사람만  <sub>12/18 17:40</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/166">#166</a> 가입 방식 고르기 · 명단 초대 링크·QR  <sub>12/19 00:08</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/190">#190</a> 입장 링크 메일 보내기, 여러 명은 편지 병합 안내  <sub>12/19 16:10</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/196">#196</a> 입장 링크 QR, PC에서 열면 폰 QR 고르기  <sub>12/19 16:41</sub>
│  └─ 첫 입장 흐름
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/181">#181</a> 로그인·가입 한 화면, 관리자 승인·초대  <sub>12/19 12:59</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/182">#182</a> 가입 두 가지 · 입장 링크로 바로 로그인  <sub>12/19 13:27</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/183">#183</a> 입장 링크 여러 번 · 카톡은 기본 브라우저로  <sub>12/19 13:52</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/201">#201</a> 입장 링크로 들어오면 비밀번호 정하기 팝업  <sub>12/19 17:04</sub>
│     └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/206">#206</a> 비밀번호 팝업이 안 뜨던 문제 고침  <sub>12/19 17:29</sub>
│
├─ <b>🛠️ 운영·관리</b>  <sub>25</sub>
│  ├─ 운영자
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/41">#41</a> 앱 전체 운영자  <sub>12/17 00:23</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/42">#42</a> 모든 회사 후기 보기  <sub>12/17 00:38</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/53">#53</a> 관리자는 서화 한 명  <sub>12/17 11:13</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/54">#54</a> 운영자/회사 관리자 · 엑셀 멤버  <sub>12/17 11:26</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/59">#59</a> 명함 승인 회사 · 정보 바꾸기  <sub>12/17 12:44</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/60">#60</a> 프로필 버튼 정리  <sub>12/17 12:56</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/113">#113</a> 회사 관리자가 관리자 지정·본인 그만두기  <sub>12/17 23:51</sub>
│  ├─ 관리자 화면
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/57">#57</a> 탭 가로 스크롤 · 여백  <sub>12/17 12:28</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/58">#58</a> [관리하기] 버튼 수정  <sub>12/17 12:32</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/144">#144</a> 맛집 공개·비공개, 후기·댓글 바로 삭제  <sub>12/18 10:25</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/192">#192</a> 명단 전체에 로그인 메일 보내기 버튼  <sub>12/19 16:26</sub>
│  ├─ 시험 계정
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/39">#39</a> 다른 회사 가입 점검용  <sub>12/16 23:47</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/70">#70</a> 회사별 보기 전용 · 일반 화면  <sub>12/17 15:18</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/165">#165</a> 가상 아이폰·안드로이드 시험 화면  <sub>12/18 23:14</sub>
│  ├─ 관리자 화면 보기
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/135">#135</a> 회사별 관리자 화면 보기  <sub>12/18 09:00</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/137">#137</a> 앱 전체 적용 · 일반 화면 로그인  <sub>12/18 09:12</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/138">#138</a> 새로고침 직후 정보 불러오기  <sub>12/18 09:15</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/140">#140</a> 보기 중 내 프로필 보이게  <sub>12/18 09:16</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/141">#141</a> 보기 중 회원 탈퇴 숨김  <sub>12/18 09:33</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/142">#142</a> 일반 화면 보기 로그아웃 뒤 복구  <sub>12/18 09:46</sub>
│  ├─ 오류 신고
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/162">#162</a> 오류·불편 신고 모아 보기  <sub>12/18 16:27</sub>
│  └─ 점검·현황 숫자
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/177">#177</a> 점검 계정 · 현황 숫자 매일 계산  <sub>12/19 11:49</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/178">#178</a> 시험 계정은 가입자 수에서 빼기  <sub>12/19 11:53</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/179">#179</a> 점검 계정 인식 · 시험 데이터 자동 정리  <sub>12/19 12:08</sub>
│     └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/180">#180</a> 탈퇴 본인 확인 · 숨김 회사 글 제외 · 현황 화면  <sub>12/19 12:18</sub>
│
├─ <b>🔔 알림</b>  <sub>4</sub>
│  └─ 알림
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/61">#61</a> 알림 설정 (휴대폰 푸시는 12-19 삭제)  <sub>12/17 12:59</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/130">#130</a> 팔로우 알림 한 번만  <sub>12/18 08:30</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/139">#139</a> 메시지 버튼 따로 · 공유 아이콘  <sub>12/18 09:15</sub>
│     └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/172">#172</a> 휴대폰 푸시 발송 삭제  <sub>12/19 01:37</sub>
│
├─ <b>🛡️ 보안·데이터</b>  <sub>9</sub>
│  ├─ 저장
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/2">#2</a> Firebase에 저장해 동료와 공유  <sub>12/15 23:27</sub>
│  ├─ 정책·신고
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/30">#30</a> 카카오 정책 맞춤 · 신고  <sub>12/16 15:01</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/36">#36</a> 개인정보 동의 · 없어진 가게  <sub>12/16 22:33</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/128">#128</a> 처리방침에 메시지·모임·위치, 탈퇴 때 기록 삭제  <sub>12/18 07:42</sub>
│  └─ 보안 규칙
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/48">#48</a> 보안 점검  <sub>12/17 07:36</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/55">#55</a> 규칙 GitHub 자동 게시  <sub>12/17 11:41</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/56">#56</a> 열쇠 파일 없이 인증  <sub>12/17 11:48</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/170">#170</a> 사진 원본 공개 범위대로 막기  <sub>12/19 01:24</sub>
│     └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/216">#216</a> 코드 리뷰 보안·버그 8건 수정  <sub>12/19 18:22</sub>
│
├─ <b>🤝 모임·메시지</b>  <sub>20</sub>
│  ├─ 같이 먹어요
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/115">#115</a> 점심 같이 먹을 사람 모으기  <sub>12/18 00:34</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/121">#121</a> 지난 모임 마이페이지로 · 장소 검색  <sub>12/18 01:07</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/145">#145</a> 모집 글 버튼 아우모비오 색  <sub>12/18 10:26</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/208">#208</a> 점심 모집 시간 고르기: 앱 주황색 시계 창  <sub>12/19 17:35</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/210">#210</a> 시간 고르기 창 다듬기  <sub>12/19 17:40</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/224">#224</a> '점심 같이 가요'를 '같이 먹어요'로 이름 변경  <sub>12/19 22:50</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/225">#225</a> 시험 계정도 모임 참여·나가기  <sub>12/19 22:59</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/227">#227</a> 지도 위에 누가·몇 시·어디서 모이는지 표시  <sub>12/19 23:24</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/229">#229</a> 이름 없으면 참여할 때 이름 받기  <sub>12/19 23:31</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/234">#234</a> 동료를 골라 점심 초대하기  <sub>12/20 00:40</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/235">#235</a> 초대할 동료 목록 안쪽 스크롤 없앰  <sub>12/20 00:43</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/236">#236</a> 콕 집어 초대하기 버튼 다듬기  <sub>12/20 11:15</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/238">#238</a> 같이 먹어요 화면을 피드처럼 다시 그리기  <sub>12/20 11:49</sub>
│  │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/240">#240</a> 모집·초대 한 화면, 전환 부드럽게  <sub>12/20 11:58</sub>
│  │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/242">#242</a> 버튼 하나로 새 화면에서 모집·초대 고르기, 뒤로가기 정리  <sub>12/20 12:13</sub>
│  └─ 1:1 메시지 (12/19 기능 제거)
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/120">#120</a> 동료끼리 1:1 메시지·차단·신고  <sub>12/18 00:55</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/122">#122</a> 첫 대화방 '불러오는 중' 멈춤 수정  <sub>12/18 01:07</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/124">#124</a> 이름·팀으로 동료 프로필 찾기  <sub>12/18 01:25</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/232">#232</a> 메시지 기능 없애고 같이 먹어요·알림 탭 자리 바꾸기  <sub>12/20 00:00</sub>
│     └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/233">#233</a> 없앤 메시지 주소로 들어오면 지도로  <sub>12/20 00:04</sub>
│
├─ <b>📱 안드로이드 앱</b>  <sub>3</sub>
│  └─ 구글 플레이
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/217">#217</a> 앱 껍데기·자동 빌드·계정 삭제 안내  <sub>12/19 19:04</sub>
│     ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/218">#218</a> 뒤로 버튼·끊김 자동 재연결  <sub>12/19 19:41</sub>
│     └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/220">#220</a> 빌드 도구·라이브러리 최신 안정판으로  <sub>12/19 19:57</sub>
│
└─ <b>✨ 화면·문서</b>  <sub>67</sub>
   ├─ 화면 다듬기
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/7">#7</a> 목록 패널 · 필터 흐림  <sub>12/16 00:31</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/8">#8</a> 목록 끌 때 글자 선택 막기  <sub>12/16 00:34</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/14">#14</a> 주황 점 잘림  <sub>12/16 08:42</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/17">#17</a> 출발 문구 회사 이름  <sub>12/16 09:40</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/19">#19</a> 출발 문구 한 줄  <sub>12/16 09:43</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/29">#29</a> 첫 화면 안내  <sub>12/16 14:03</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/114">#114</a> 새 버전 새로고침 안내  <sub>12/18 00:22</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/86">#86</a> 모든 창에 닫기(X)·바깥 눌러 닫기  <sub>12/17 19:33</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/88">#88</a> 패널 뒤로가기·X 상단 고정  <sub>12/17 19:44</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/146">#146</a> 왼쪽 위 뒤로: 한 단계 전 화면으로  <sub>12/18 10:40</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/173">#173</a> PC 목록 모임 버튼 간격  <sub>12/19 02:08</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/174">#174</a> 업데이트 뒤 '새로워진 점' 안내  <sub>12/19 02:10</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/175">#175</a> PC 모임 버튼 아래 간격  <sub>12/19 02:12</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/176">#176</a> PC 모임 버튼 아래 간격(구내식당 줄)  <sub>12/19 02:15</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/194">#194</a> 버튼·칩·카드 여백 8·16 규칙으로 정리  <sub>12/19 16:45</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/199">#199</a> 근무지 칩·구내식당 간격, 옆으로 넘기는 줄 끝 흐리게  <sub>12/19 17:10</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/203">#203</a> 근무지 바꿀 때 알림 없애기  <sub>12/19 17:09</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/207">#207</a> '새로워진 점' 날짜 바로잡기  <sub>12/19 17:34</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/221">#221</a> 처음 화면 가운데에 지도·맛집 핀 그림  <sub>12/19 20:04</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/244">#244</a> 삭제 버튼 마우스 올리면 내려가던 것 고침  <sub>12/20 12:32</sub>
   │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/254">#254</a> 코코넛(Kokonut) UI 느낌: 떠 있는 카드, 결과 버튼·토스트, 쌓인 카드 빈 화면  <sub>12/20 19:52</sub>
   ├─ 로고·색
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/91">#91</a> 앱 아이콘을 '부강면' 로고로  <sub>12/17 20:22</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/101">#101</a> 검색창 로고를 핀 심볼로  <sub>12/17 22:30</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/105">#105</a> 홈 화면 앱 이름·아이콘  <sub>12/17 22:49</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/107">#107</a> 아우모비오 공식 색·그라데이션  <sub>12/17 23:07</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/108">#108</a> 버튼 그라데이션에서 보라 빼기  <sub>12/17 23:10</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/109">#109</a> 첫 화면 로고를 앱 로고로  <sub>12/17 23:13</sub>
   │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/251">#251</a> 앱 색을 크림·잉크 블랙·번트 오렌지로 통일  <sub>12/20 17:13</sub>
   ├─ 휴대폰 화면
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/104">#104</a> 홈 화면 추가 · 제스처·키보드 정리  <sub>12/17 22:37</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/106">#106</a> 앱 설치 권하기 철회  <sub>12/17 22:58</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/123">#123</a> 왼쪽 목록 밀어서·눌러 접기  <sub>12/18 01:22</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/125">#125</a> 목록 밀어 접기 튕김 기준 조정  <sub>12/18 01:25</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/147">#147</a> 아래 목록 창 평소엔 접기  <sub>12/18 11:21</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/149">#149</a> 검색창 누르면 목록 펼치기  <sub>12/18 11:29</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/151">#151</a> 키보드 열고 닫을 때 출렁임 없애기  <sub>12/18 11:35</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/155">#155</a> 아래 목록 창 없애고 검색창으로 열기  <sub>12/18 12:58</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/157">#157</a> 검색 목록을 검색창 아래로  <sub>12/18 13:07</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/158">#158</a> 검색 목록 닫기 버튼 위치  <sub>12/18 13:09</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/159">#159</a> 검색 목록 바로 아래로 펼치기  <sub>12/18 13:18</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/160">#160</a> 검색 목록 쓸어내려 닫기·X  <sub>12/18 13:26</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/188">#188</a> 아래 창은 조금만 끌어도 올라가고 내려가게  <sub>12/19 14:51</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/193">#193</a> 근무지 버튼이 위 버튼 줄과 붙어 보이던 것 띄우기  <sub>12/19 16:28</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/214">#214</a> 검색 결과 맞춤 위치 다듬기  <sub>12/19 17:56</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/215">#215</a> 접힌 목록 줄의 [펼치기] 버튼 없앰  <sub>12/19 18:06</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/226">#226</a> 근무지 칩 줄에 옆으로 넘기는 화살표  <sub>12/19 23:22</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/228">#228</a> 근무지 칩 화살표를 목록 펼칠 때도 바로 보이게  <sub>12/19 23:26</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/230">#230</a> 근무지 칩 화살표 바깥으로 칩이 비치지 않게  <sub>12/19 23:32</sub>
   │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/231">#231</a> 근무지 칩 화살표 바깥 가리기 실제 적용  <sub>12/19 23:35</sub>
   ├─ 문서
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/25">#25</a> README 앱 구조  <sub>12/16 10:48</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/78">#78</a> README 새로 쓰기  <sub>12/17 18:01</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/79">#79</a> 타임라인 그림  <sub>12/17 18:29</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/80">#80</a> 작업 기록 웹페이지  <sub>12/17 18:41</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/81">#81</a> README 작업 타임라인  <sub>12/17 18:46</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/82">#82</a> README 작업 뿌리  <sub>12/17 18:55</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/83">#83</a> 마인드맵·타임라인 삭제  <sub>12/17 19:00</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/84">#84</a> README 백엔드 구조 그림  <sub>12/17 19:17</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/127">#127</a> 사진 안 잘리게 한 내용 기록  <sub>12/18 01:35</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/171">#171</a> PR마다 규칙 시험·점검표·백업 문서  <sub>12/19 01:32</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/187">#187</a> README 작업 뿌리에 #84~#185 추가  <sub>12/19 14:25</sub>
   │  ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/191">#191</a> README 작업 뿌리: 여러 근무지  <sub>12/19 16:25</sub>
   │  └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/219">#219</a> README·docs에 안드로이드 뒤로 버튼 기록  <sub>12/19 19:43</sub>
   └─ 움직임
      ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/222">#222</a> 불러오기 빈 틀·전환·탭 밑줄·좋아요 조각·입력 즉시 확인  <sub>12/19 22:34</sub>
      ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/223">#223</a> 지도 전환 원형 퍼짐, 가입 단계, 길게 눌러 삭제, 알림 밀어서 지우기  <sub>12/19 22:47</sub>
      ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/246">#246</a> 아래 탭 거품 이동, ⋯ 메뉴 튕기며 올라옴  <sub>12/20 13:20</sub>
      ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/248">#248</a> 로그인·가입 창 물결 전환  <sub>12/20 15:24</sub>
      ├─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/249">#249</a> 물결은 처음 한 번만, 탭·단계 전환은 짧고 가볍게  <sub>12/20 15:31</sub>
      └─ <a href="https://github.com/seohwa221-lgtm/lunch-map/pull/250">#250</a> 고르는 줄·칩·스위치 부드럽게  <sub>12/20 15:41</sub>
</pre>

---

## 무엇을 할 수 있나요

| 분류 | 할 수 있는 것 |
|---|---|
| 🗺️ 지도 | 회사에서 가까운 순 맛집 목록, 차·도보 이동 시간과 길, 카카오맵 길찾기 연결, 주변 식당 점·숫자 묶음, 역·랜드마크 표시 |
| 🍽️ 맛집 | 카카오 장소 검색으로 등록, 영업시간·메뉴·주차·가격대를 누구나 함께 고치기, 예약·공유 버튼, 필터, "오늘 뭐 먹지?", 목록의 [주변 둘러보기](카카오 검색 결과에서 별점 한 번으로 '다녀왔어요' 등록), 도보 시간·위치 확인 지도·외부 지도 링크. 맛집 등급(S·A·B·N)은 2026-12-20에 없애고 별점 평균으로만 보여 줌 |
| 📸 후기·피드 | 사진 6장·긴 글 후기, 공개 범위(전체·회사 안·나만 보기), 피드(우리 회사·전체 회사), 댓글·좋아요, 프로필(후기·가고 싶은 곳·사진 탭), 가게 화면 ☆로 담는 가고 싶은 곳(본인만 보임), 검색창에서 이름·팀으로 같은 회사 동료 찾기 |
| 🔐 로그인·회사 | 둘러보기는 로그인 없이, 쓸 때만 로그인. 회사 메일 인증, 명함 인증·동료 초대로 가입, 회사마다 따로 지도 |
| 🛠️ 관리 | 운영자(전체)·회사 관리자(회사별) 역할, 신고 처리, 가입자 관리, 엑셀로 멤버 미리 등록, 시험 계정으로 일반 화면 보기, 앱 오류·불편 신고 모아 보기와 Claude에게 한 번에 넘기기 |
| 🔔 알림 | 좋아요·댓글 앱 안 알림, 종류별 끄기 (휴대폰 푸시는 2026-12-19에 없앰) |
| 🤝 같이 먹어요 | 점심 모집·특정 동료 초대를 한 화면에서(피드처럼), 지도 위에 누가·몇 시·어디서 모이는지 표시, 이름 없으면 참여할 때 이름 받기 |
| 💬 메시지 | 2026-12-19에 없앰. 새 메시지는 못 보내고, 예전 대화 기록은 지우지 않고 남겨 둠 |
| 🎨 화면 | 크림·잉크 블랙·번트 오렌지 세 가지 색(2026-12-20), 코코넛(Kokonut) UI 느낌의 카드·버튼, 눌림·전환·물결 움직임, 안드로이드 앱(구글 플레이용) |

## 🧱 백엔드 구조

서버 프로그램은 따로 없습니다. 화면(`index.html`)이 Firebase에 직접 읽고 쓰고, 서버가 해야 할 일(보안 규칙 게시)은 GitHub Actions가 대신합니다. 아래 내용은 저장소의 `index.html`, `firestore.rules`, `.github/workflows/`와 Google Cloud 설정에서 확인한 것만 적었습니다.

### 1. 앱이 직접 연결하는 곳

```mermaid
flowchart LR
  APP["📱 index.html<br/>휴대폰·PC 브라우저"]
  subgraph FB["🔥 Firebase · bugangmatjip (Spark 무료)"]
    AUTH["Authentication<br/>이메일·비밀번호 + 인증 메일"]
    FS[("Cloud Firestore<br/>컬렉션 24개")]
    RULES{{"보안 규칙<br/>firestore.rules"}}
  end
  subgraph EXT["🌐 무료 외부 서비스"]
    KAKAO["카카오 장소 검색<br/>키워드·업종"]
    OFM["OpenFreeMap<br/>지도 타일"]
    OSRM["OSRM<br/>차·도보 경로"]
  end
  APP -->|로그인·가입| AUTH
  APP -->|읽기·쓰기 요청| RULES -->|통과한 것만| FS
  APP --> KAKAO
  APP --> OFM
  APP --> OSRM
```

### 2. GitHub가 서버 대신 하는 일

```mermaid
flowchart LR
  MAIN["🐙 main 브랜치<br/>PR 합치기"]
  MAIN -->|매번| PAGES["GitHub Pages<br/>사이트 배포"]
  MAIN -->|firestore.rules 바뀔 때| A1["Actions<br/>규칙 게시"]
  A1 --> WIF["Workload Identity<br/>키 파일 없이 신원 증명"]
  WIF --> SA["서비스 계정<br/>github-rules-deploy"]
  SA -->|firebase deploy| RULES{{"Firestore<br/>보안 규칙"}}
```

### Firestore 데이터 (컬렉션 24개)

```mermaid
flowchart LR
  subgraph C1["🏢 회사·가입"]
    companies["companies<br/>회사·출발지·관리자"]
    domains["domains<br/>메일 도메인 → 회사"]
    members["members<br/>명함·초대·운영자 지정 소속"]
    roster["roster<br/>엑셀 미리 등록 멤버"]
    cardReqs["cardReqs<br/>명함 인증 요청"]
    sites["sites<br/>근무지(지도 출발점)"]
    siteReqs["siteReqs<br/>근무지 추가 요청"]
    invites["invites<br/>동료 초대 코드"]
    testers["testers<br/>회사별 보기 전용 시험 계정"]
  end
  subgraph C2["🍽️ 맛집"]
    places["places<br/>가게 (카카오는 장소 ID만)"]
  end
  subgraph C3["📸 후기·사진"]
    reviews["reviews<br/>후기·별점·공개 범위"]
    comments["comments<br/>댓글"]
    photos["photos<br/>작은 사진 240px"]
    photoMd["photoMd<br/>피드 사진 1080px"]
    photoData["photoData<br/>큰 사진 1600px"]
  end
  subgraph C4["👥 사람·소셜"]
    users["users<br/>공개 프로필"]
    private["private<br/>가입 메일 (비공개)"]
    follows["follows<br/>팔로우 (12/20부터 안 씀)"]
  end
  subgraph C5["🔔 알림·관리"]
    notifs["notifs<br/>앱 안 알림"]
    reports["reports<br/>신고"]
    bugs["bugs · bugImg<br/>앱 오류·불편 신고"]
  end
  domains --> companies
  places --> reviews --> comments
  reviews --> photos --> photoMd & photoData
  users --> follows
```

### 보안을 지키는 장치

| 무엇 | 어떻게 |
|---|---|
| 데이터 읽기·쓰기 | `firestore.rules`가 모든 요청을 검사: 인증 메일을 마친 같은 회사 사람만 쓰기, 본인 글만 수정, 글자 수·좌표 범위 검사, 운영자·회사 관리자 권한 구분 |
| Firebase 웹 키 | 원래 공개되는 키. Google Cloud에서 우리 사이트 주소(github.io, Firebase 인증 주소)와 Firebase 관련 API에서만 쓰이게 제한 |
| GitHub Actions 인증 | 서비스 계정 키 파일 없이 Workload Identity Federation. 이 저장소의 main에서 실행될 때만 허용 |
| 비용 | 전부 무료 요금제(Firebase Spark, 공개 저장소 Actions, GitHub Pages). 결제 수단 없음 |

데이터 필드, 규칙 세부, 무료 한도, 카카오 정책 대응은 **[앱 구조 자세히(docs/ARCHITECTURE.md)](docs/ARCHITECTURE.md)** 에 있습니다.

---

## 문서

| 문서 | 내용 |
|---|---|
| [docs/HISTORY.md](docs/HISTORY.md) | 같은 PR을 기능별로 모은 목록 |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | 화면·기능 상세, Firestore 데이터 구조, 보안 규칙, 외부 서비스·무료 한도, 설정값, 배포 순서 |
| [docs/DEVICES.md](docs/DEVICES.md) | 컴퓨터에서 아이폰·안드로이드 크기로 앱을 시험하는 `devices.html` 사용법과 한계 |
| [docs/ANDROID.md](docs/ANDROID.md) | 안드로이드 앱(구글 플레이) 구조, 자동 빌드·서명 열쇠, 앱에서만 달라지는 기능 |
| [DESIGN.md](DESIGN.md) | 화면 디자인 기준 (참고한 앱, 색·글자·부품) |

## 바꾸고 배포하는 순서

1. 작업 브랜치에서 `index.html`·`firestore.rules` 수정
2. Pull Request를 `main`에 합치기
3. 자동 진행: GitHub Pages가 몇 분 안에 사이트 배포, 규칙이 바뀌었으면 GitHub Actions가 Firebase에 게시
4. 이미 앱을 열어 둔 사람에게는 화면 아래에 "새 버전이 있어요 [새로고침]"이 저절로 뜸 (버전 번호를 따로 올릴 필요 없음)
