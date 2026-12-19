# 안드로이드 앱 (구글 플레이)

## 어떻게 생겼나
- `app/`은 [Capacitor](https://capacitorjs.com/) 9 안드로이드 껍데기입니다. 앱을 열면 실사이트 `https://seohwa221-lgtm.github.io/lunch-map/`를 그대로 불러옵니다 (`app/capacitor.config.json`의 `server.url`).
- 그래서 **사이트(`index.html`)를 고치면 앱도 바로 바뀝니다.** 앱을 다시 올려야 하는 경우는 `app/` 안(아이콘, 권한, 앱 이름, Capacitor 버전, 타깃 API)을 바꿀 때뿐입니다.
- 인터넷이 끊겨 사이트를 못 불러오면 `app/www/error.html`(다시 시도 화면)이 뜹니다.
- 앱 안인지 아는 법: 사용자 에이전트 끝의 `BugangmyeonApp/1` → `index.html`의 `NATIVE`.

### 왜 TWA가 아니라 Capacitor인가 (2026-12-19 결정)
- TWA(크롬으로 사이트 띄우기)는 주소창 없이 띄우려면 **도메인 맨 위**(`seohwa221-lgtm.github.io/.well-known/assetlinks.json`)에 확인 파일이 있어야 합니다. 지금 사이트는 `/lunch-map/` 아래라 그 자리에 파일을 둘 수 없습니다(별도 공개 저장소 또는 유료 도메인 필요).
- Capacitor는 확인 파일 없이도 주소창 없는 앱이 되고, 공유 창·뒤로 가기 같은 앱 기능을 붙일 수 있습니다.
- 화면을 앱 안에 묶어 넣지 않고 실사이트를 불러오는 이유: 하루에도 여러 번 고치는 사이트와 앱이 따로 놀지 않게 하기 위해서입니다.

## 앱 안에서만 달라지는 것 (`index.html`의 '안드로이드 앱' 블록)
| 기능 | 브라우저 | 앱 |
|---|---|---|
| 공유 버튼 | 브라우저 공유 창 | 안드로이드 공유 창 (`@capacitor/share`) |
| 입장 링크·메일 로그인 링크 | 누르면 바로 들어감 | 링크는 브라우저로 열림 → 로그인 창 **[받은 입장 링크로 들어가기]**에 붙여 넣기 |
| CSV·QR 파일 저장 | 저장됨 | '브라우저에서 저장해 주세요' 안내 |
| 서비스 워커 | 등록 | 등록 안 함 |
| 휴대폰 뒤로 버튼 | 브라우저 뒤로 | 로그인 창 닫기 → 앞 화면 → 열린 화면 닫기 → 지도에서는 두 번 눌러야 앱 닫힘 (`backButton`) |
| 인터넷 끊김 | – | `app/www/error.html`이 3·6·9초… 간격으로 최대 10번 저절로 다시 연결 |

- 사이트 링크로 앱 열기: `AndroidManifest.xml`에 `https://seohwa221-lgtm.github.io/lunch-map` 링크를 등록했지만 주소 주인 확인이 없어서, 안드로이드 12 이상은 설정 > 앱 > 부강면 > **지원되는 링크 열기**를 켠 경우에만 앱으로 바로 열립니다.
- 위치: `ACCESS_COARSE/FINE_LOCATION`. '내 위치'를 누를 때만 물어보고 서버에 보내지 않습니다.

## 빌드 (`.github/workflows/android.yml`)
- `app/**`이나 이 워크플로를 바꾼 PR·main 푸시, 또는 Actions에서 수동 실행.
- 순서: 빌드(AAB·APK) → 에뮬레이터(안드로이드 15)에 설치해 열어 보고 화면 캡처 → **Releases**에 올림
  - main: `android-v{실행 번호}` = 구글 플레이에 올릴 `.aab`, 바로 설치해 볼 `.apk`, 캡처 화면
  - 그 외: `android-test` (매번 덮어씀, 플레이에 올리지 말 것)
- 버전: `versionCode` = 실행 번호(올릴 때마다 커져야 함), `versionName` = `1.0.{실행 번호}`.
- 타깃 API: `app/android/variables.gradle` (`targetSdkVersion 37`). 구글 플레이는 2026-08-31부터 새 앱·업데이트에 **API 36 이상**을 요구합니다.

## 서명 열쇠 (업로드 키)
- GitHub 저장소 Settings > Secrets and variables > Actions의 비밀값 4개: `ANDROID_KEYSTORE_B64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`.
- 열쇠 파일 원본과 비밀번호는 저장소가 아니라 운영자만 보는 곳(프로젝트 비공개 파일)에 있습니다. **저장소에 `.jks`를 커밋하지 마세요** (`.gitignore` 처리).
- 구글 플레이 앱 서명(Play App Signing)을 쓰므로, 이 업로드 키를 잃어버려도 Play Console > 테스트 및 출시 > 앱 무결성에서 업로드 키 재설정을 요청할 수 있습니다.

## 아이콘·시작 화면 다시 만들기
`app/assets/`의 그림을 바꾼 뒤 `app`에서 `npm ci && npx capacitor-assets generate --android` (Node 24 이상).

## Capacitor 올리기
`app/package.json`의 `@capacitor/*` 버전을 올리고 `npx cap sync android` → PR을 올리면 에뮬레이터 캡처로 확인됩니다.

## 계정 삭제 안내 페이지
`#/delete` (로그인 없이 열림). 구글 플레이 '데이터 보안 > 계정 삭제 URL'에 `https://seohwa221-lgtm.github.io/lunch-map/#/delete`를 넣습니다.
