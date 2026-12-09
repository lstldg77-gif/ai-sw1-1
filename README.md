# AI 학습자 포트폴리오

순수 HTML, CSS, JavaScript로 만든 반응형 자기소개 페이지입니다. GitHub 저장소를 API로 가져오고, 사용자의 이벤트에 따라 화면이 바뀌는 과정을 연습합니다.

- 저장소 URL: 아직 생성하지 않음
- 배포 URL: 아직 배포하지 않음
- 사용 기술: HTML5, CSS3, JavaScript ES6+, GitHub REST API
- 외부 리소스: Google Fonts, Unsplash 배경 사진. 인터넷 연결이 없으면 기본 글꼴과 배경색이 사용됩니다.

과제 목표를 단계별로 공부하고 설명을 연습하려면 [웹 기초 학습 자료](STUDY-GUIDE.md)를 참고하세요.

## 1단계: 실행과 개인화

1. VS Code에서 `portfolio-mission` 폴더를 엽니다.
2. `js/main.js` 맨 위의 `profile`에서 이름, 소개와 `githubUsername`을 본인 정보로 바꿉니다. 아이디에는 주소 전체가 아닌 GitHub 사용자 이름만 넣습니다.
3. 저장 후 `index.html`을 Chrome으로 열거나, VS Code의 Live Server 확장을 설치하고 `index.html`에서 **Open with Live Server**를 선택합니다.
4. GitHub 아이디를 입력하면 공개 저장소 최대 6개가 최근 업데이트순으로 표시되고 GitHub 프로필 사진을 사용합니다. 아이디가 비어 있으면 설정 안내가 나타납니다. 직접 찍은 사진을 사용하려면 `images/`에 사진을 넣고 HTML의 이미지 경로와 대체 텍스트를 수정한 뒤, `js/main.js`에서 GitHub 프로필 이미지를 설정하는 부분을 제거하세요.
5. `index.html`의 Skills 목록과 페이지 제목도 본인의 실제 내용으로 바꿉니다.

```js
const profile = {
  name: '홍길동',
  headline: 'AI와 웹을 배우는 학습자입니다.',
  intro: '만들면서 배우는 것을 좋아합니다.',
  bio: '나만의 소개를 작성해 주세요.',
  githubUsername: '본인-github-아이디'
};
```

## 2단계: HTML 구조 이해하기

`index.html`을 열고 `header`, `nav`, `main`, `section`, `article`, `footer`를 찾아보세요. 태그의 의미가 구조를 설명하므로 보조 기술과 검색 엔진이 페이지를 이해하는 데 도움이 됩니다. 각 섹션의 `id`는 메뉴의 `href`와 연결됩니다. 폼의 `label for`와 입력 요소의 `id`도 서로 연결됩니다.

## 3단계: CSS와 반응형 이해하기

`css/style.css`의 `:root` 변수는 기본 색상, 글꼴, 간격을 정의하고 `[data-theme="dark"]`는 다크 모드 값을 덮어씁니다. 기본 스타일은 모바일 기준이며 768px과 1024px에서 레이아웃을 확장합니다. 한 방향으로 정렬하는 헤더에는 Flexbox를, 여러 열을 자동으로 배치하는 프로젝트 카드에는 Grid의 `auto-fit`과 `minmax`를 사용합니다. 개발자 도구의 기기 모드로 너비를 바꿔 확인해 보세요.

## 4단계: 이벤트 → 상태 → 화면

`js/main.js`에서 아래 흐름을 따라가 보세요. `querySelector`와 `querySelectorAll`로 요소를 선택하고, `addEventListener`로 이벤트를 연결합니다.

1. **테마**: 클릭 → `theme` 변경 → `renderTheme()`이 `data-theme`과 버튼을 갱신 → `localStorage`에 저장.
2. **메뉴**: 클릭 → `classList.toggle('active')` → 메뉴 표시 여부와 `aria-expanded` 갱신. 메뉴 링크를 선택하면 닫힙니다.
3. **스크롤**: `scroll` 이벤트 → 60px 이상이면 헤더 배경 변경, 300px 이상이면 맨 위 버튼 표시. 버튼을 누르면 부드럽게 맨 위로 이동합니다. 섹션 링크도 CSS로 부드럽게 스크롤합니다.
4. **등장 효과**: `IntersectionObserver`의 threshold는 0.2입니다. 사용자가 움직임 최소화를 선호하거나 브라우저가 지원하지 않으면 콘텐츠를 바로 표시합니다.
5. **폼**: `submit`에서 `preventDefault()`로 새로고침 방지 → 필수값과 이메일 검사 → 유효하면 `fetch`로 Formspree에 전송합니다. 전송 중 중복 제출을 막고, 성공 또는 실패 메시지를 표시합니다. 실패하면 입력 내용은 유지됩니다. Formspree에서 수신 이메일 설정과 인증이 완료되어야 이메일을 받을 수 있습니다.

## 5단계: GitHub API와 비동기

`loadProjects()`는 `fetch`와 `async/await`로 `https://api.github.com/users/{아이디}/repos`를 호출합니다. `projectState`를 로딩, 성공, 빈 목록, 오류로 바꾼 뒤 `renderProjects()`로 화면에 반영합니다. 403을 포함한 오류에는 재시도 버튼이 표시됩니다. 비인증 요청은 일반적으로 시간당 60회로 제한되므로 반복 새로고침을 피하세요.

카드 생성에 `map`과 템플릿 리터럴, 저장소 정보 추출에 객체 구조분해, 요소 순회에 `forEach`를 사용합니다. 외부 데이터는 HTML로 삽입하기 전에 이스케이프합니다.

### 보너스: 언어별 프로젝트 필터

1. `renderProjectFilters()`가 가져온 저장소의 언어를 모아 중복을 제거하고 **전체**와 언어별 버튼을 만듭니다. 언어 정보가 없는 저장소는 전체 보기에서 확인할 수 있습니다.
2. 버튼을 클릭하면 `selectedLanguage` 상태가 바뀌고, `aria-pressed`로 선택된 버튼이 표시됩니다.
3. `renderProjects()`에서 `repositories.filter()`로 선택한 언어의 저장소만 골라 카드로 렌더링합니다. 전체 버튼은 모든 저장소를 다시 보여줍니다.
4. 필터링은 이미 가져온 최근 저장소 최대 6개에 적용되며, 버튼을 누를 때마다 API를 다시 호출하지 않습니다.

## 6단계: 직접 확인하기

- 모바일에서 메뉴 열기/닫기와 메뉴 선택 후 이동을 확인합니다.
- 다크 모드 전환 후 새로고침해 설정이 유지되는지 확인합니다.
- 빈 폼, 잘못된 이메일, 올바른 입력을 각각 제출해 봅니다.
- 올바른 GitHub 아이디, 저장소 없는 계정, 잘못된 아이디로 성공/빈 상태/오류 및 재시도를 확인합니다. 개발자 도구 Network에서 오프라인을 설정해 오류를 확인할 수도 있습니다.
- 데스크톱, 모바일, 다크 모드 화면을 캡처해 `images/`에 저장하고 아래에 추가합니다.

### 스크린샷

아직 캡처하지 않았습니다. 본인 정보 설정 후 `images/desktop.png`, `images/mobile.png`, `images/dark.png`로 저장하고 다음의 주석을 해제하세요.

<!--
![데스크톱 화면](images/desktop.png)
![모바일 화면](images/mobile.png)
![다크 모드 화면](images/dark.png)
-->

## 7단계: GitHub Pages 배포

1. GitHub에서 새 공개 저장소를 만들고, VS Code 터미널에서 프로젝트 폴더로 이동합니다. 아직 Git 사용자 설정이 없다면 `git config --global user.name "이름"`과 `git config --global user.email "이메일"`을 먼저 설정합니다.
2. 아래 명령에서 주소를 본인의 저장소 주소로 바꿔 실행합니다. 저장소가 이미 Git으로 관리 중이라면 `git init`은 생략하세요.

```powershell
git init
git add .
git commit -m "Create portfolio"
git branch -M main
git remote add origin https://github.com/본인아이디/저장소이름.git
git push -u origin main
```

3. GitHub 저장소의 **Settings → Pages → Build and deployment**에서 **Deploy from a branch**, `main`, `/ (root)`를 선택하고 저장합니다.
4. 배포가 완료되면 Pages 설정에 표시되는 URL을 열어 모든 기능을 확인합니다. 일반적으로 주소는 `https://본인아이디.github.io/저장소이름/`입니다. 계정 전용 저장소는 주소가 다를 수 있습니다.
5. 이 README의 저장소 URL과 배포 URL을 실제 주소로 바꾸고, 스크린샷을 포함해 다시 커밋하고 푸시합니다.

## 파일 구조

```text
portfolio-mission/
├── index.html
├── css/style.css
├── js/main.js
├── images/profile-placeholder.svg
└── README.md
```