# LEE DONG HEE | AI 학습자 포트폴리오

순수 HTML, CSS, JavaScript로 만든 반응형 자기소개 사이트입니다. DOM과 이벤트, 비동기 API 요청, 상태에 따른 화면 변경을 직접 구현했습니다.

## 제출 및 실행

- GitHub 저장소: https://github.com/lstldg77-gif/ai-sw1-1
- 실행 파일: [index.html](index.html). GitHub에서는 이 링크가 소스 파일을 보여주므로 아래 방법으로 로컬 서버에서 실행합니다.
- 배포 URL: https://lstldg77-gif.github.io/ai-sw1-1/ (GitHub Pages, `main` 브랜치)
- 실제 결과 요약: [RESULTS.md](RESULTS.md)
- 사용 기술: HTML5, CSS3, JavaScript ES6+, GitHub REST API, Formspree
- 외부 라이브러리: 없음. Google Fonts와 Unsplash 이미지는 네트워크 리소스로 사용합니다.
- 실행 : https://lstldg77-gif.github.io/ai-sw1-1/


### 로컬 실행

1. 저장소를 내려받거나 복제하고, VS Code에서 프로젝트 폴더를 엽니다.
2. VS Code의 **Live Server** 확장을 설치한 뒤 `index.html`을 마우스 오른쪽 버튼으로 클릭하고 **Open with Live Server**를 선택합니다.
3. Chrome에서 열린 주소로 접속합니다. 인터넷 연결이 있어야 GitHub 프로젝트 조회와 Formspree 메시지 전송을 확인할 수 있습니다.

Live Server 대신 Python이 설치되어 있다면 프로젝트 폴더의 터미널에서 다음 명령을 실행하고 `http://localhost:8000/`으로 접속합니다.

```powershell
python -m http.server 8000
```

## 구현 기능

| 구분 | 구현 내용 |
| --- | --- |
| 페이지 구성 | Hero, About, Skills, Projects, Contact, Footer 및 섹션 이동 링크 |
| 반응형 | 모바일 우선 CSS, 768px 및 1024px 브레이크포인트, 모바일 메뉴 |
| 테마 | 다크 모드 전환과 `localStorage` 저장 및 새로고침 후 복원 |
| 스크롤 | 부드러운 이동, 60px에서 헤더 스타일 변경, 300px에서 맨 위 버튼 표시 |
| 등장 효과 | `IntersectionObserver` 임계값 0.2. 움직임 최소화 설정이나 미지원 시 콘텐츠를 바로 표시 |
| 프로젝트 | GitHub API에서 `lstldg77-gif`의 최근 공개 저장소 최대 6개를 가져와 카드로 표시 |
| 보너스 | 가져온 저장소를 `filter()`로 언어별 필터링. 선택 시 API 재요청 없음 |
| 문의 | 이름·이메일·메시지 검증 후 Formspree에 실제 전송, 진행·성공·실패 상태 표시 |

문의 폼은 입력자의 이메일로 자동 회신을 보내는 기능이 아니라, Formspree를 통해 사이트 운영자에게 알림을 보내는 기능입니다. 전송 성공 문구는 Formspree의 요청 수락을 뜻하며, 메일함 도착까지 보장하지는 않습니다. Formspree 수신 주소와 알림은 서비스 계정에서 관리합니다.

## 실제 실행 및 확인 결과

2026-12-09 로컬 서버와 Chrome 계열 브라우저에서 확인했습니다.

1. **GitHub API 실제 조회:** `lstldg77-gif`의 저장소 6개가 카드로 나타났고, 당시 CSS·HTML·Python 언어 필터가 생성되었습니다. 저장소와 언어는 계정의 공개 데이터 변경에 따라 달라집니다.
2. **문의 실제 전송:** 사용자가 폼을 제출한 뒤 Formspree의 Submissions에서 제출 내역을 확인했습니다. 배포된 사이트에서 보낸 테스트의 Formspree 알림 이메일이 Gmail에 도착한 것도 확인했습니다.
3. **문의 상태 검증:** 빈 입력 차단, 성공 시 입력 초기화, 실패 시 입력 보존과 재시도 가능 상태는 브라우저에서 응답을 모의해 확인했습니다. 이 항목은 실제 이메일 발송 검증과 별개입니다.
4. **API 예외 상태:** 빈 목록 및 403 오류와 재시도는 브라우저 모의 응답으로 확인했습니다. 비인증 GitHub API 요청은 일반적으로 시간당 60회로 제한됩니다.

### 실행 화면

**실제 문의 이메일 수신 결과**

![배포 사이트에서 전송한 문의 이메일 수신 결과](images/email-result.png)

**데스크톱**

![데스크톱 실행 화면](images/desktop-current.png)

**모바일**

![모바일 실행 화면](images/mobile-current.png)

**다크 모드**

![다크 모드 실행 화면](images/dark-current.png)

## 평가자가 직접 확인하는 순서

1. 위 로컬 실행 절차를 따라 사이트를 열고 소개·기술·프로젝트·연락 섹션으로 이동합니다.
2. 프로젝트 카드와 언어 버튼을 확인하고, 특정 언어와 **전체**를 번갈아 선택합니다.
3. 다크 모드를 켠 뒤 새로고침하여 설정 유지 여부를 확인합니다.
4. 브라우저 너비를 줄여 모바일 메뉴를 열고 닫아 봅니다.
5. 빈 폼과 잘못된 이메일을 제출하여 필드별 오류를 확인합니다. 올바른 입력을 제출하면 실제 운영자에게 메시지가 전송됩니다.
6. API 오류는 개발자 도구의 Network를 오프라인으로 바꾸고 새로고침하면 확인할 수 있습니다. 테스트 후 다시 온라인으로 전환합니다.

## 핵심 개념 브리핑

### 시맨틱 HTML과 접근성

`header`와 `nav`는 머리글과 탐색 메뉴, `main`은 핵심 내용, `section`은 주제별 영역, `article`은 개별 기술·프로젝트, `footer`는 하단 정보를 나타냅니다. 콘텐츠의 역할을 드러내 코드와 보조 기술이 구조를 이해하기 쉽습니다. 이미지에 `alt`를 제공하고, 폼의 `label for`와 입력 요소의 `id`를 연결했습니다.

### Flexbox와 Grid

Flexbox는 주로 한 방향의 항목 정렬에 적합하여 헤더에 사용했습니다. Grid는 행과 열의 카드 배치에 적합하여 프로젝트 목록에 사용했습니다. `auto-fit`과 `minmax()`로 화면 폭에 따라 열 수가 달라집니다.

### DOM과 이벤트

`querySelector()`로 요소를 선택하고 `addEventListener()`로 클릭·입력·제출·스크롤 이벤트를 연결합니다. `textContent`, `innerHTML`, `classList`와 속성 변경으로 DOM을 갱신합니다. 폼의 `preventDefault()`는 기본 제출에 따른 페이지 이동을 막습니다.

### ES6+와 배열

화살표 함수는 이벤트 및 배열 처리 함수를 표현합니다. 구조분해 할당으로 저장소 객체에서 필요한 속성을 꺼냅니다. `filter()`는 선택한 언어의 저장소만 고르고 `map()`은 각 저장소를 카드 HTML로 변환합니다. 외부 데이터는 HTML 삽입 전 이스케이프합니다.

### 비동기와 상태

`fetch`와 `async/await`로 GitHub API를 호출합니다. 요청 전 `loading`, 데이터가 있으면 `success`, 없으면 `empty`, 실패하면 `error` 상태를 설정하고 `renderProjects()`로 표시합니다. HTTP 403 등을 `response.ok`로 확인하고 `try/catch`로 처리하며, 오류 시 재시도 버튼이 나타납니다.

### 이벤트 → 상태 → 화면

1. **테마:** 버튼 클릭 → `theme` 변경 → `data-theme`과 버튼 갱신 → `localStorage` 저장.
2. **필터:** 언어 버튼 클릭 → `selectedLanguage` 변경 → `filter()` 결과를 카드로 렌더링.
3. **문의:** 제출 → 유효성 검사 → 전송 중 상태 → Formspree 응답에 따라 성공 또는 실패 표시.

상태 변경 후 렌더링 함수를 직접 호출한다는 점이 React 학습 전 상태와 화면의 관계를 이해하는 데 도움이 됩니다.

## GitHub Pages 배포 방법

저장소 소유자가 GitHub에 로그인한 뒤 **Settings → Pages → Build and deployment → Deploy from a branch**에서 `main`과 `/ (root)`를 선택하고 저장합니다. 배포가 완료되면 Pages 설정에 표시되는 URL로 접속해 API, 필터, 테마와 메시지 전송을 다시 확인합니다. GitHub Pages 설정은 계정 권한이 필요합니다.

## 파일 구조

```text
portfolio-mission/
├── index.html                 # 실행 페이지
├── css/style.css              # 레이아웃, 반응형, 테마
├── js/main.js                 # 이벤트, 상태, API, 폼 전송
├── images/                    # 프로필 이미지와 실행 화면
├── README.md                  # 평가용 프로젝트 설명
├── RESULTS.md                 # 실제 실행 결과 요약
└── STUDY-GUIDE.md             # 개념 학습 자료
```

상세 학습은 [STUDY-GUIDE.md](STUDY-GUIDE.md)를 참고할 수 있지만, 프로젝트 설명과 실행·검증에 필요한 내용은 이 README에 포함했습니다.
