# 가상 기기 시험 화면

폰이 없어도, 컴퓨터 크롬에서 아이폰·안드로이드 크기의 화면으로 앱을 시험해 볼 수 있게 만든 도구입니다.

## 1. 사람이 쓰는 방법 (`devices.html`)

1. 크롬에서 **https://seohwa221-lgtm.github.io/lunch-map/devices.html** 을 엽니다. (실제 앱 주소 뒤에 `devices.html` 만 붙이면 됩니다.)
2. 위쪽에서 기종(iPhone 15, iPhone SE, Galaxy S24, Pixel 8, Galaxy Fold, iPad mini)을 고릅니다.
3. `↻ 가로/세로` 로 화면을 눕히고, `새로고침` 으로 앱을 다시 불러옵니다.
4. 화면이 작으면 `크기` 에서 100%·75%·50%로 바꿉니다.
5. 주소 뒤에 `#/feed` 처럼 붙이면 앱의 그 화면으로 바로 열립니다. `?dev=3&rot=land` 처럼 붙이면 4번째 기종(0부터 셉니다)을 가로로 엽니다.

앱 파일(`index.html`)은 전혀 바뀌지 않습니다. 틀 안에 같은 사이트의 앱을 그대로 끼워 넣어 보여 줄 뿐입니다.

## 2. Claude가 쓰는 방법 (`scripts/device-shot.mjs`)

Playwright(헤드리스 크롬)의 기기 프로필로 화면 크기·터치·사용자 에이전트를 맞춰 스크린샷을 찍습니다.

```
node scripts/device-shot.mjs list                                  # 쓸 수 있는 기기 이름 목록
node scripts/device-shot.mjs <주소> "iPhone 15" /tmp/a.png "#/feed"  # 기기·저장 파일·해시 경로
node scripts/device-shot.mjs <주소> "Pixel 7" /tmp/b.png
```

성공하면 `저장: ... (가로x세로, touch=true)` 가 출력되고, 페이지 오류가 있으면 아래에 같이 나옵니다.

## 3. 한계 (꼭 읽어 주세요)

- **진짜 iOS·안드로이드가 아닙니다.** 화면 크기·터치·사용자 에이전트 문자열만 흉내 냅니다. 엔진은 둘 다 크롬(크로미엄)입니다.
- 사파리(WebKit) 고유 문제(100vh 주소창, 안전 영역, 입력창 확대, 일부 CSS)는 여기서 안 보입니다. 아이폰 문제는 실제 아이폰으로 확인해야 합니다.
- 푸시 알림, 카카오맵 앱 열기, 카메라·사진 선택, 위치 권한 창 같은 **기기 기능**은 재현되지 않습니다.
- `devices.html` 은 마우스로 누르는 것이라 터치 제스처(두 손가락 확대 등)는 안 됩니다. 터치는 스크립트(Playwright)나 크롬 개발자도구(F12 → 기기 아이콘)가 낫습니다.
- Firebase 키가 `github.io` 주소에서만 허용돼 있어서, 시험은 실제 배포 주소에서 해야 합니다. `localhost` 에서는 데이터가 안 불러와집니다. (컨테이너에서는 github.io 가 막혀 있어 Claude는 노트북 내장 브라우저로 확인합니다.)
