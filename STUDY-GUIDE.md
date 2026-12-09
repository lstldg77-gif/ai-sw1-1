# 포트폴리오로 배우는 웹 기초

이 자료는 이 프로젝트의 코드를 읽고, 직접 확인하고, 자신의 말로 설명하기 위한 학습 노트입니다. 순서대로 읽으면서 **코드 찾기 → 실행 확인 → 설명하기**를 반복해 보세요. 인용한 코드는 이해를 돕기 위해 일부를 간단히 줄였습니다.

준비: VS Code에서 프로젝트 폴더를 열고, `index.html`을 Chrome 또는 Live Server로 실행하세요. VS Code에서 `Ctrl+Shift+F`로 함수명이나 클래스명을 검색하면 관련 코드를 찾기 쉽습니다. GitHub 관련 기능을 직접 확인하려면 `js/main.js`의 `profile.githubUsername`에 본인 GitHub 아이디를 입력해야 합니다.

## 1단계. HTML 시맨틱 태그와 구조

### 개념

시맨틱 태그는 내용의 **역할이나 의미**를 나타내는 HTML 태그입니다. `<div>`는 일반적인 묶음이지만, `<nav>`는 탐색 메뉴, `<main>`은 핵심 콘텐츠라는 역할을 나타냅니다. 의미가 명확하면 코드를 읽는 사람과 스크린 리더 같은 보조 기술이 페이지 구조를 이해하는 데 도움이 됩니다. 검색 엔진도 구조를 파악하는 데 활용할 수 있지만, 태그만 사용한다고 검색 순위가 보장되는 것은 아닙니다.

### 내 프로젝트에서 찾기

`index.html`에서 다음 구조를 찾아보세요.

| 태그 | 이 프로젝트에서 맡은 역할 |
| --- | --- |
| `header` | 페이지 상단의 브랜드와 메뉴를 감쌉니다. |
| `nav` | 소개, 기술, 프로젝트, 연락 섹션으로 이동하는 메뉴입니다. |
| `main` | 페이지의 주요 내용을 감쌉니다. |
| `section` | Hero, About, Skills, Projects, Contact를 주제별로 나눕니다. |
| `article` | 각 기술 항목과 JavaScript로 만든 각 프로젝트 카드를 나타냅니다. |
| `footer` | 저작권과 소셜 링크 등 끝부분 정보를 담습니다. |

구조를 정할 때는 **모양보다 내용의 역할**을 먼저 생각합니다. 관련 내용은 제목이 있는 `section`으로 묶고, 탐색 링크는 `nav`에 둡니다. 단순히 배치나 스타일링을 위한 묶음에는 `div`를 사용할 수 있습니다. 예를 들어 연락 폼의 `<label for="email">`은 `id="email"`인 입력란과 연결되어, 이름을 클릭해도 입력란에 초점이 갑니다. 이미지의 `alt`는 이미지를 볼 수 없을 때 내용을 대신 전달합니다.

### 이렇게 설명해 보세요

> 시맨틱 태그는 콘텐츠의 역할을 드러냅니다. 저는 메뉴를 `nav`, 주요 내용을 `main`, 주제별 내용을 `section`으로 나눴습니다. 덕분에 사람과 보조 기술이 페이지 구조를 더 쉽게 파악할 수 있습니다. 단순 배치를 위한 묶음에는 `div`도 사용했습니다.

**직접 확인:** 연락 폼에서 `이메일` 글자를 클릭해 입력란에 초점이 이동하는지 확인하고, `for`와 `id`의 관계를 설명해 보세요.

## 2단계. CSS Flexbox와 Grid

### 개념

- **Flexbox**: 주로 한 방향, 즉 한 행 또는 한 열에 있는 요소를 정렬할 때 편리합니다. 줄바꿈도 가능하지만 요소들의 흐름과 정렬이 중심입니다.
- **Grid**: 행과 열을 함께 설계하는 2차원 배치에 편리합니다. 공간에 맞춰 카드의 열 수를 조절하기에도 좋습니다.

둘 중 하나만 써야 하는 것은 아닙니다. 같은 페이지에서도 영역의 배치 문제에 맞게 함께 사용할 수 있습니다.

### 내 프로젝트에서 찾기

`css/style.css`에서 `.header-inner`와 `.projects-grid`를 찾으세요.

```css
.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 16px;
}
```

헤더는 브랜드, 메뉴, 버튼을 한 행에 정렬하므로 Flexbox를 사용합니다. 프로젝트는 여러 카드의 행과 열을 배치하므로 Grid를 사용합니다. `auto-fit`은 가능한 열을 채우고, `minmax()`는 각 열의 크기 범위를 정합니다. 안쪽의 `min(100%, 260px)`은 아주 좁은 화면에서도 최소 열 너비가 부모보다 커지지 않게 합니다. `1fr`은 남는 공간을 열 사이에 나눕니다.

**직접 확인:** Chrome 개발자 도구의 기기 모드에서 너비를 바꿔 카드 열 수가 달라지는지 확인하세요. 기본 스타일은 모바일 기준이고 768px, 1024px에서 일부 스타일이 변경됩니다. 프로젝트가 없다면 `githubUsername`을 설정하세요.

### 이렇게 설명해 보세요

> Flexbox는 한 방향의 정렬에 편하고 Grid는 행과 열을 함께 배치하기에 좋습니다. 저는 헤더 정렬에 Flexbox를, 화면 크기에 따라 열 수가 달라지는 프로젝트 카드에 Grid를 사용했습니다.

## 3단계. DOM 선택과 이벤트 연결

### 개념

브라우저는 HTML을 읽어 JavaScript가 접근할 수 있는 **DOM**이라는 문서 구조를 만듭니다. `querySelector()`는 CSS 선택자와 일치하는 첫 번째 요소를 찾고, `querySelectorAll()`은 일치하는 모든 요소를 목록으로 가져옵니다. 일치하는 요소가 없으면 `querySelector()`는 `null`을 반환합니다.

`addEventListener()`는 클릭이나 입력처럼 특정 이벤트가 발생했을 때 실행할 함수를 연결합니다. `defer`로 연결한 스크립트는 HTML 분석이 끝난 뒤 실행되므로, 이 프로젝트에서 HTML 요소를 선택할 수 있습니다.

### 내 프로젝트에서 찾기

`js/main.js`에서 다음 부분을 찾아보세요.

```js
const themeButton = document.querySelector('.theme-toggle');

themeButton.addEventListener('click', () => {
  theme = theme === 'light' ? 'dark' : 'light';
  renderTheme();
});
```

위 코드는 실제 클릭 처리에서 저장 부분을 생략한 예시입니다. 먼저 클래스가 `theme-toggle`인 버튼을 선택하고, 그 버튼에 `click` 이벤트를 연결합니다. 사용자가 클릭하면 함수가 실행되어 테마를 바꾸고 화면을 갱신합니다. 실제 코드에서는 이후 `localStorage`에도 테마를 저장합니다.

**직접 확인:** 다크 모드 버튼을 누른 뒤 개발자 도구의 Elements에서 `<html>`의 `data-theme` 값과 버튼의 `aria-pressed` 값이 바뀌는지 확인하세요.

### 이렇게 설명해 보세요

> 브라우저가 만든 DOM에서 `querySelector`로 버튼을 선택했습니다. 그 버튼에 `addEventListener`로 클릭 함수를 연결했고, 사용자가 클릭할 때 상태와 화면을 갱신합니다.

## 4단계. 화살표 함수, 구조분해, 배열 메서드

### 화살표 함수

화살표 함수는 함수를 간결하게 표현하는 방법입니다. 클릭했을 때 실행할 함수나 배열의 각 요소를 처리할 함수를 작성할 때 자주 씁니다.

```js
const getLanguage = (repository) => repository.language;
```

이 함수는 저장소 객체 하나를 받아 언어를 반환합니다. 화살표 함수가 꼭 필요한 것은 아니며, 일반 함수와 `this` 처리 방식이 다르므로 모든 상황에서 무조건 바꾸면 안 됩니다. 프로젝트에서 `forEach`, `filter`, 이벤트 처리에 사용된 화살표 함수를 찾아보세요.

### 구조분해 할당

객체에서 필요한 값을 꺼내 이름 붙일 때 사용합니다. `renderProjects()`에 있는 실제 코드 일부입니다.

```js
const { name, description, language, stargazers_count: stars } = repository;
```

`repository.name` 등을 각각 적는 대신 필요한 속성을 한 번에 꺼냅니다. `stargazers_count: stars`는 `stargazers_count` 속성의 값을 `stars`라는 변수로 꺼낸다는 뜻입니다.

### map과 filter

`map`은 **각 요소를 변환한 새 배열**을 만듭니다. `filter`는 **조건에 맞는 요소만 담은 새 배열**을 만듭니다. 둘 다 원본 배열 자체를 바꾸지 않습니다.

```js
const repositories = [
  { name: 'web', language: 'JavaScript' },
  { name: 'ai', language: 'Python' }
];

const names = repositories.map((repository) => repository.name);
// 결과: ['web', 'ai']

const pythonProjects = repositories.filter((repository) => repository.language === 'Python');
// 결과: [{ name: 'ai', language: 'Python' }]
```

실제 프로젝트의 `renderProjects()`에서는 먼저 `filter`로 선택한 언어의 저장소를 고른 뒤, `map`으로 카드 HTML 문자열 배열을 만들고 `join('')`으로 합칩니다. 언어가 선택되지 않은 전체 보기에서는 모든 저장소를 표시합니다. HTML 문자열에 넣는 외부 데이터는 `escapeHtml()`로 이스케이프합니다.

**직접 확인:** 위 예제에서 JavaScript만 고르려면 `filter` 조건을 어떻게 바꿔야 할까요? 그리고 `map`을 사용해 언어 이름 목록을 만들려면 무엇을 반환해야 할까요?

### 이렇게 설명해 보세요

> 화살표 함수로 각 요소를 처리하는 함수를 간결하게 작성했습니다. 구조분해로 저장소의 필요한 속성을 꺼내고, `filter`로 선택한 언어만 고른 다음 `map`으로 카드 HTML을 만들었습니다.

## 5단계. fetch, async/await와 상태별 UI

### 개념

네트워크 응답은 시간이 걸릴 수 있습니다. `fetch()`는 요청 결과를 나중에 받을 수 있는 Promise를 반환합니다. `async` 함수 안에서 `await`를 사용하면 결과가 준비될 때까지 그 함수의 다음 처리를 기다리면서도, 브라우저 전체가 멈추지는 않습니다.

GitHub API는 저장소 정보를 JSON 형태로 응답합니다. `response.json()`도 비동기이므로 `await`가 필요합니다. 네트워크 실패가 아니라 HTTP 403이나 404를 받은 경우 `fetch`가 자동으로 오류를 던지는 것은 아니므로 `response.ok`를 직접 확인합니다.

### 내 프로젝트에서 찾기

`js/main.js`의 `loadProjects()`와 `renderProjects()`를 순서대로 읽어보세요.

1. 아이디가 비어 있으면 `setup` 상태를 표시하고 요청하지 않습니다.
2. 요청 전 `projectState.status`를 `loading`으로 바꾸고 로딩 메시지를 렌더링합니다.
3. `await fetch(...)`로 요청하고, `response.ok`가 거짓이면 오류를 던집니다. 403은 요청 한도 초과 또는 접근 제한 안내를 표시합니다.
4. `await response.json()`으로 데이터를 읽고, 배열인지 확인합니다. 저장소가 있으면 `success`, 없으면 `empty` 상태로 만듭니다.
5. 실패하면 `catch`에서 `error` 상태와 메시지를 저장합니다.
6. 마지막으로 필터와 프로젝트 화면을 다시 렌더링합니다. 오류 상태에서는 재시도 버튼이 나타납니다.

```js
projectState = { status: 'loading', repositories: [] };
renderProjects();

try {
  const response = await fetch(url);
  if (!response.ok) throw new Error('프로젝트를 불러올 수 없습니다.');
  const repositories = await response.json();
  projectState = { status: repositories.length ? 'success' : 'empty', repositories };
} catch (error) {
  projectState = { status: 'error', repositories: [], message: error.message };
}
renderProjects();
```

이 코드는 흐름을 설명하기 위한 축약 예시이며, `url`은 실제 코드에서 만들어 사용하는 API 주소를 뜻합니다. 실제 코드는 사용자 이름 인코딩, 응답 배열 확인과 필터 렌더링도 처리합니다. 비인증 GitHub API 호출은 일반적으로 시간당 60회로 제한되므로 반복 새로고침을 피하세요.

**직접 확인:** 본인 아이디로 성공 상태를 확인한 후 개발자 도구 Network에서 오프라인으로 전환하고 재시도해 오류 메시지가 나오는지 확인하세요. 확인 후 온라인으로 되돌리세요. 빈 상태는 공개 저장소가 없는 계정으로 확인할 수 있습니다.

### 이렇게 설명해 보세요

> 요청 전에 로딩 상태를 화면에 표시합니다. `fetch` 응답을 `await`하고 HTTP 성공 여부와 JSON을 확인한 다음, 결과에 따라 성공이나 빈 상태로 바꿉니다. 네트워크나 HTTP 오류는 `catch`에서 오류 상태로 바꾸고 재시도 버튼을 표시합니다.

## 6단계. 이벤트 → 상태 변경 → DOM 업데이트

상태는 화면이 현재 어떤 모습이어야 하는지를 결정하는 값입니다. 이 프로젝트는 프레임워크 없이 상태가 바뀐 뒤 렌더링 함수를 직접 호출합니다.

### 예시 1: 다크 모드

1. **이벤트:** 테마 버튼을 클릭합니다.
2. **상태 변경:** `theme`이 `light`에서 `dark`로 또는 반대로 바뀝니다.
3. **DOM 업데이트:** `renderTheme()`이 `<html>`의 `data-theme`, 버튼의 `aria-pressed`, 아이콘을 변경합니다. CSS의 `[data-theme="dark"]` 변수가 적용되어 색상이 바뀝니다.
4. **유지:** `localStorage`에 값을 저장하고, 새로고침할 때 저장된 값을 읽습니다. 저장소 사용이 차단된 환경에서는 저장이 실패할 수도 있습니다.

### 예시 2: 언어 필터

1. **이벤트:** 프로젝트 언어 버튼을 클릭합니다.
2. **상태 변경:** 버튼의 `data-language` 값을 `selectedLanguage`에 저장합니다. 전체 버튼의 값은 빈 문자열입니다.
3. **DOM 업데이트:** 버튼의 `aria-pressed`를 갱신하고 `renderProjects()`를 호출합니다. 함수가 `filter()`로 조건에 맞는 목록을 고른 뒤 카드 HTML을 다시 표시합니다.

필터는 이미 가져온 최대 6개 저장소에 적용되며, 클릭할 때마다 API를 다시 호출하지 않습니다. 언어 정보가 없는 저장소는 전체 보기에 나타납니다.

### 예시 3: 문의 폼

1. **이벤트:** 폼을 제출하거나 입력란의 내용을 변경합니다.
2. **상태 확인:** 제출 시 `submitted`를 참으로 바꾸고, 각 필드의 값과 이메일 형식을 검사합니다. `preventDefault()`로 기본 제출을 막습니다.
3. **DOM 업데이트:** 오류 문구와 `aria-invalid`를 갱신합니다. 올바르면 `fetch`로 Formspree에 전송하고 진행 상태를 표시합니다. 성공 시 입력란을 비우고, 실패 시 작성 내용을 유지합니다.

React에서도 상태가 화면을 결정한다는 생각은 비슷하지만, 이 프로젝트에서는 상태 변경 후 DOM을 갱신하는 함수를 직접 호출한다는 차이가 있습니다.

### 이렇게 설명해 보세요

> 언어 버튼 클릭이라는 이벤트가 발생하면 선택 언어 상태가 바뀝니다. 그다음 렌더링 함수가 현재 상태에 맞춰 배열을 필터링하고 프로젝트 카드 DOM을 갱신합니다. 상태를 바꾸는 것만으로 화면이 자동으로 바뀌는 것은 아닙니다.

## 마지막 점검: 혼자 설명하기

아래 질문에 자료를 보지 않고 답해 본 뒤, 코드에서 근거를 찾아보세요.

1. `nav`와 `div`의 차이는 무엇이며 메뉴에 `nav`를 사용한 이유는 무엇인가요?
2. 헤더에는 Flexbox를, 프로젝트 카드에는 Grid를 사용한 이유는 무엇인가요?
3. 테마 버튼을 찾는 코드와 클릭 이벤트를 연결하는 코드는 각각 무엇인가요?
4. `map`과 `filter`의 결과는 어떻게 다르며, 프로젝트에서 각각 어디에 사용하나요?
5. HTTP 403일 때 `response.ok` 확인과 `catch`는 각각 어떤 역할을 하나요?
6. 필터 버튼 클릭부터 카드가 바뀔 때까지 이벤트, 상태, DOM 업데이트를 순서대로 설명할 수 있나요?

### 답변 확인

1. `nav`는 탐색 영역이라는 의미가 있고 `div`는 일반 묶음입니다. 메뉴 역할을 명확히 하기 위해 `nav`를 사용했습니다.
2. 헤더는 한 방향 정렬이 중심이고, 카드는 행과 열을 자동으로 배치해야 하기 때문입니다.
3. `document.querySelector('.theme-toggle')`로 찾고 `themeButton.addEventListener('click', ...)`로 연결합니다.
4. `map`은 변환한 새 배열을 만들고 `filter`는 조건을 만족하는 요소의 새 배열을 만듭니다. 카드 HTML 생성에는 `map`, 언어 선택에는 `filter`를 사용합니다.
5. `response.ok`가 거짓이면 코드가 오류를 던지고, `catch`가 오류 상태와 메시지를 설정합니다. `fetch`가 403만으로 자동 거부되는 것은 아닙니다.
6. 클릭 → `selectedLanguage` 변경 → 버튼 선택 표시 갱신 → `renderProjects()`의 `filter`와 카드 HTML 갱신 순서입니다.