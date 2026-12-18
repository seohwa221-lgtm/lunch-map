# 부강면 iOS·Android 스토어 출시 준비

기준 브랜치: `main`
출시 준비 브랜치: `release/mobile-stores`
출시 대상: Apple App Store + Google Play
개발자 계정: 개인 명의
접근 방향: 기존 정적 웹앱을 유지하고 Capacitor 네이티브 프로젝트를 추가한다.

> 이 문서는 2026-12-19 기준 저장소의 `main` 브랜치 파일을 확인해 작성한 준비 계획이다. 실제 기기 테스트와 스토어 심사는 아직 완료되지 않았다.

## 현재 저장소 확인 결과

### 재사용할 수 있는 것
- `index.html`: 지도·맛집·리뷰·사진·피드·댓글·팔로우·메시지·설정 등 기존 웹앱
- `manifest.webmanifest`: 앱 이름, 아이콘, 테마 색, 홈 화면 표시 설정
- `sw.js`: 웹 서비스 워커 및 Web Push 처리
- `icons/`: 192/512 아이콘, Apple touch icon, 로고
- `firestore.rules`: Firestore 접근 제어
- `devices.html`, `scripts/device-shot.mjs`: 브라우저 크기 기반 모바일 화면 점검 도구
- 개인정보 처리방침 화면, 앱 내 회원 탈퇴, 사용자 콘텐츠 신고, 메시지 차단 기능

### 구조상 먼저 해야 할 일
- 저장소 루트에 `package.json`이 없다.
- Capacitor가 요구하는 별도 웹 자산 디렉터리(`www/` 등)가 없다.
- 현재 앱은 루트의 단일 정적 HTML과 이미지 파일 중심이다. 번들러를 새로 도입하기보다 우선 정적 파일 복사 방식으로 Capacitor의 `webDir`를 구성하는 안을 검토한다.
- `index.html`은 외부 CDN에서 MapLibre·Pretendard·Firebase SDK 등을 불러온다. 네이티브 패키지에서도 네트워크·CSP·오프라인 동작을 확인해야 한다.
- 현재 `sw.js`는 브라우저용 Web Push 구독을 관리한다. Capacitor 앱의 APNs/FCM 네이티브 푸시는 별도 구현 및 서버 연동이 필요하다.
- 개인정보 처리방침은 현재 앱 내부 화면으로 제공된다. 스토어 메타데이터에 넣을 공개 URL을 별도로 마련해야 한다.

## 출시 차단 가능성이 높은 항목

### P0 — 스토어 제출 전 필수 확인
- [ ] 계정 탈퇴 데이터 삭제를 원자적·재시도 가능한 방식으로 개선한다. 현재 `withdraw()`의 일부 조회 실패는 빈 배열로 처리되어, 데이터 일부가 남아도 계정 삭제가 진행될 수 있다.
- [ ] 탈퇴 시 `reports` 등 본인 관련 데이터가 실제로 모두 정리되는지 확인한다. 현재 탈퇴 함수와 개인정보 처리방침의 삭제 대상이 완전히 일치하는지 대조가 필요하다.
- [ ] 사용자 차단이 메시지 차단에만 한정되는지 확인한다. 애플 UGC 기준에 맞춰 차단한 사용자의 콘텐츠·상호작용 노출 정책을 정한다.
- [ ] 신고 접수 후 운영자가 확인·처리하는 절차, 공개 연락처, 콘텐츠 관리 기준을 명확히 한다.
- [ ] 공개 개인정보 처리방침 URL 및 고객지원 연락처를 준비한다.
- [ ] Firebase, 카카오 장소 API, 지도 타일·경로 API 등 제3자 서비스의 앱 배포·사용 조건과 개인정보 고지를 확인한다.
- [ ] 스토어 심사용 일반 사용자 테스트 계정과 검토 절차를 준비한다. 실제 사용자 정보가 아닌 테스트 계정을 사용한다.

### P1 — 네이티브 앱 구성
- [ ] `package.json` 및 Capacitor 설정 추가
- [ ] 정적 웹 자산을 `www/`로 복사하는 재현 가능한 스크립트 추가
- [ ] Android/iOS 플랫폼 프로젝트 생성
- [ ] 고유한 앱 식별자(Bundle ID / Application ID) 확정
- [ ] 앱 아이콘·스플래시 화면·상태 표시줄·키보드·뒤로 가기 처리
- [ ] 외부 링크 및 카카오 길찾기 링크를 적절한 앱/브라우저로 열도록 처리
- [ ] 네이티브 푸시(APNs/FCM) 등록·토큰 저장·발송 경로 설계
- [ ] 위치·사진 접근 권한은 해당 기능을 사용할 때만 요청하고 거부 시 대체 경로 제공

### P2 — 테스트 및 스토어 자료
- [ ] iPhone 실제 기기 및 Android 실제 기기에서 로그인·지도·사진·리뷰·메시지·탈퇴 테스트
- [ ] 네트워크 불안정, 앱 재실행, 업데이트, 푸시 수신·딥링크 테스트
- [ ] 앱 아이콘, 스크린샷, 소개 문구, 카테고리, 연령 등급, 개인정보 라벨/Data safety 작성
- [ ] Apple TestFlight 및 Google Play 테스트 트랙 준비
- [ ] Google Play 개인 개발자 계정이 2023-11-13 이후 생성된 계정이면 최소 12명의 테스터가 14일 연속 비공개 테스트에 참여해야 하는 조건을 일정에 반영
- [ ] Apple Developer Program 개인 등록 시 판매자 이름에 법적 개인 이름이 표시되는 점 확인

## 구현 방향 제안

1. 기존 웹앱을 우선 보존한다.
2. `www/`는 기존 루트의 필요한 웹 자산을 복사해 만든다. 저장소의 GitHub Pages 배포 경로와 충돌하지 않도록 별도 검증한다.
3. Capacitor는 앱 셸과 네이티브 기능 연결에 사용한다.
4. 브라우저 PWA와 네이티브 앱의 실행 환경을 구분한다. 특히 서비스 워커, Web Push, 업데이트 확인, 외부 링크 동작을 분기한다.
5. 네이티브 푸시는 웹 푸시와 별개로 구현하고, 기존 알림 데이터 모델을 재사용할 수 있는지 먼저 검토한다.
6. 모든 변경은 이 브랜치에서 작게 나눠 검증한 뒤 PR로 제안한다. `main`에 바로 반영하지 않는다.

## 빌드 환경 관련 메모

- Android: Android Studio 및 Android SDK 환경 필요
- iOS: macOS 및 Xcode 필요. Windows 환경만으로 로컬 iOS 빌드를 완료할 수는 없으며, Mac 또는 적절한 macOS CI 빌드 환경이 필요하다.
- Capacitor 설치 전 현재 Node/npm 버전과 공식 Capacitor 버전의 요구사항을 확인한다.

## 공식 문서
- Capacitor 설치: https://capacitorjs.com/docs/getting-started
- Capacitor 환경 설정: https://capacitorjs.com/docs/getting-started/environment-setup
- Apple App Review Guidelines: https://developer.apple.com/app-store/review/guidelines/
- Apple 계정 삭제 기준: https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion/
- Google Play 개인 계정 테스트: https://support.google.com/googleplay/android-developer/answer/14151465
- Google Play 계정 삭제 기준: https://support.google.com/googleplay/android-developer/answer/13327111


## 현재 브랜치 구현 상태

작업 브랜치 `release/mobile-stores`에 Capacitor 초기 구성을 추가했다.

- `package.json`: Capacitor 9.2.0 의존성과 모바일 빌드 스크립트
- `capacitor.config.json`: 앱 이름, 임시 앱 ID, `www` 웹 자산 디렉터리
- `scripts/build-mobile.mjs`: 기존 `index.html`, manifest, icons를 `www/`로 복사
- `.github/workflows/mobile-build.yml`: Android 디버그 APK와 iOS 시뮬레이터용 unsigned 빌드를 GitHub Actions에서 실행
- `.gitignore`: 생성되는 `www/`, `android/`, `ios/` 등 빌드 산출물 제외
- `index.html`: 네이티브 Capacitor 앱에서는 브라우저 PWA 서비스 워커 등록을 건너뛰고, 웹에서는 기존 동작을 유지

### 빌드 산출물의 의미

- Android 작업 결과는 디버그 APK다. Google Play에 제출할 서명된 AAB가 아니다.
- iOS 작업 결과는 시뮬레이터용 unsigned 앱이다. TestFlight/App Store에 올릴 서명된 IPA가 아니다.
- 스토어 배포용 빌드는 앱 식별자 확정, Apple 인증서·프로비저닝, Android 업로드 키와 서명 설정 후 별도 파이프라인으로 만든다.
- iOS CI는 Xcode 27 runner를 사용한다. Android CI는 GitHub-hosted Ubuntu runner를 사용한다.
- 현재 GitHub Actions 실행 결과를 확인하면서 환경 문제를 수정 중이다. 빌드 성공으로 확인되기 전까지 실제 설치 가능한 산출물이 생성됐다고 간주하지 않는다.

### 임시 앱 식별자

현재 `com.bugangmyeon.app`은 개발 빌드를 위한 임시 식별자다. 앱스토어 등록 전에 최종 Bundle ID/Application ID로 확정해야 하며, 최초 스토어 등록 후에는 변경이 까다로우므로 계정 등록 전에 소유·사용 가능 여부를 확인한다.

### 네이티브 푸시

현재 웹의 서비스 워커 및 브라우저 푸시 흐름은 네이티브 앱 빌드에서 제외한다. Capacitor 앱 푸시는 별도로 APNs(iOS)와 FCM(Android) 토큰 등록, Firebase 서버 발송 로직, 권한 요청, 알림 탭 딥링크를 연결해야 한다. 기존 웹 푸시 기능이 네이티브 앱에서 이미 동작한다고 가정하지 않는다.
