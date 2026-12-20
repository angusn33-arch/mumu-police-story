# 무무 경찰청 스토리 (MUMU POLICE STORY) — 안드로이드 프로젝트

v1.0.0 · 빌드 #010 · 2026-12-20

경찰서 경영(아이소메트릭 픽셀 아트)과 GTA2식 현장 근무(탑다운 자유 순찰)를 합친 경찰 시뮬레이션 게임입니다.
게임 본체는 `www/` 폴더(한글판 index.html·field.js, 영어판 en.html·field.en.js, 공용 audio.js)이고, Capacitor로 안드로이드 앱으로 감쌉니다.

## APK 만드는 법

### 방법 1. GitHub에서 자동 빌드 (PC에 개발 도구 설치 불필요)
1. GitHub에 새 저장소를 만들고 이 폴더 전체를 올립니다 (`node_modules` 제외).
2. 저장소의 **Actions** 탭 → **Build APK** → **Run workflow** (올리면 자동으로도 실행됩니다).
3. 5~10분 뒤 실행 결과 화면 아래 **Artifacts**에서 `mumu-police-story-apk`를 내려받아 압축을 풉니다.
4. `app-debug.apk`를 휴대폰으로 옮겨 설치합니다. (설정에서 "출처를 알 수 없는 앱 설치" 허용 필요)

### 방법 2. Android Studio로 직접 빌드
1. Node.js 22 이상, Android Studio(최신)를 설치합니다.
2. 이 폴더에서 `npm ci` → `npx cap sync android` 실행.
3. `npx cap open android`로 Android Studio를 열고 **Build ▸ Build App Bundle(s)/APK(s) ▸ Build APK(s)**.
4. 결과물: `android/app/build/outputs/apk/debug/app-debug.apk`

## 게임 파일을 고친 뒤
`www/`의 파일을 교체하고 `npx cap sync android`를 실행한 다음 다시 빌드합니다.

## 참고
- 저장은 앱 내부 저장소(localStorage)에 자동 저장됩니다. 설정 ▸ 백업 코드로 옮길 수 있습니다.
- 글꼴은 인터넷이 연결되면 Do Hyeon/Noto Sans KR, 오프라인이면 기기 기본 글꼴을 씁니다.
- 안드로이드 WebView는 음성 합성(TTS)을 지원하지 않는 경우가 많아, 무전 교신은 무전기 잡음·음성 질감 효과로 재생됩니다.

## 영어판 다시 만들기
한글판(index.html·field.js)을 고친 뒤 `python3 tools/i18n/build_en.py`를 실행하면 영어판(en.html·field.en.js)이 다시 만들어집니다.
번역은 `tools/i18n/en1~3.tsv`(번호·영문)에 있고, 새 문구가 생기면 스크립트가 `missing` 목록으로 알려 줍니다.
(스크립트 안의 파일 경로는 작업 환경 기준이라 필요하면 맞게 바꿔 주세요.)
