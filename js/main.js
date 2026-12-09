const profile = {
  name: 'LEE DONG HEE',
  headline: 'AI를 배우고, 아이디어를 직접 만드는 학습자입니다.',
  intro: '호기심에서 시작해, 작은 결과물을 만들며 배우고 있습니다.',
  bio: 'AI와 웹 기술을 함께 공부하며 배운 내용을 직접 구현하고 기록합니다. 아직 배워가는 중이지만, 꾸준히 질문하고 시도하며 성장하는 과정을 소중하게 생각합니다.',
  githubUsername: 'lstldg77-gif'
};

const root = document.documentElement;
const header = document.querySelector('#site-header');
const navigation = document.querySelector('#navigation');
const menuButton = document.querySelector('.menu-toggle');
const themeButton = document.querySelector('.theme-toggle');
const backToTop = document.querySelector('#back-to-top');
const projectsStatus = document.querySelector('#projects-status');
const projectsGrid = document.querySelector('#projects-grid');
const projectFilters = document.querySelector('#project-filters');
const retryButton = document.querySelector('#retry-button');
const githubLink = document.querySelector('#projects-github-link');
const form = document.querySelector('#contact-form');
const formFeedback = document.querySelector('#form-feedback');
const submitButton = form.querySelector('button[type="submit"]');
const fields = [...form.querySelectorAll('input, textarea')];

document.querySelectorAll('[data-profile]').forEach((element) => {
  element.textContent = profile[element.dataset.profile];
});
document.querySelector('#year').textContent = new Date().getFullYear();

const username = profile.githubUsername.trim();
if (username) {
  const githubUrl = `https://github.com/${encodeURIComponent(username)}`;
  document.querySelector('#footer-github-link').href = githubUrl;
  githubLink.href = githubUrl;
  githubLink.hidden = false;
  const image = document.querySelector('#profile-image');
  image.addEventListener('error', () => {
    image.src = 'images/profile-placeholder.svg';
    image.alt = '프로필 사진을 위한 사람 모양의 일러스트';
  }, { once: true });
  image.src = `https://github.com/${encodeURIComponent(username)}.png`;
  image.alt = `${profile.name}의 GitHub 프로필 사진`;
}

let theme = 'light';
try {
  theme = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
} catch (error) {
  console.warn('테마 설정을 불러올 수 없습니다.', error);
}
const renderTheme = () => {
  const isDark = theme === 'dark';
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', String(isDark));
  themeButton.setAttribute('aria-label', isDark ? '라이트 모드 켜기' : '다크 모드 켜기');
  themeButton.querySelector('span').textContent = isDark ? '☀' : '☾';
};
renderTheme();
themeButton.addEventListener('click', () => {
  theme = theme === 'light' ? 'dark' : 'light';
  renderTheme();
  try {
    localStorage.setItem('theme', theme);
  } catch (error) {
    console.warn('테마 설정을 저장할 수 없습니다.', error);
  }
});

const closeMenu = () => {
  navigation.classList.remove('active');
  header.classList.remove('menu-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', '메뉴 열기');
  menuButton.querySelector('span').textContent = '☰';
};
menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('active');
  header.classList.toggle('menu-open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  menuButton.querySelector('span').textContent = isOpen ? '×' : '☰';
});
navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
window.addEventListener('resize', () => {
  if (window.innerWidth >= 768) closeMenu();
});

const updateScrollState = () => {
  header.classList.toggle('scrolled', window.scrollY >= 60);
  backToTop.classList.toggle('visible', window.scrollY >= 300);
};
window.addEventListener('scroll', updateScrollState, { passive: true });
updateScrollState();
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});

const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  revealElements.forEach((element) => {
    element.classList.add('reveal-ready');
    observer.observe(element);
  });
}

const escapeHtml = (value) => {
  const element = document.createElement('span');
  element.textContent = String(value);
  return element.innerHTML;
};
let projectState = { status: 'loading', repositories: [] };
let selectedLanguage = '';
const renderProjectFilters = () => {
  projectFilters.innerHTML = '';
  projectFilters.hidden = projectState.status !== 'success';
  if (projectFilters.hidden) return;

  const languages = [...new Set(projectState.repositories.map((repository) => repository.language).filter(Boolean))].sort();
  ['', ...languages].forEach((language) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'project-filter';
    button.dataset.language = language;
    button.textContent = language || '전체';
    button.setAttribute('aria-pressed', String(language === selectedLanguage));
    projectFilters.append(button);
  });
};
const renderProjects = () => {
  const { status, repositories, message } = projectState;
  projectsGrid.innerHTML = '';
  retryButton.hidden = status !== 'error';
  if (status === 'loading') projectsStatus.textContent = '프로젝트를 불러오는 중입니다...';
  if (status === 'setup') projectsStatus.textContent = 'GitHub 아이디를 설정하면 프로젝트가 여기에 표시됩니다.';
  if (status === 'error') projectsStatus.textContent = message || '프로젝트를 불러올 수 없습니다.';
  if (status === 'empty') projectsStatus.textContent = '표시할 프로젝트가 없습니다.';
  if (status === 'success') {
    const visibleRepositories = repositories.filter((repository) => !selectedLanguage || repository.language === selectedLanguage);
    projectsStatus.textContent = visibleRepositories.length ? '' : '선택한 언어의 프로젝트가 없습니다.';
    projectsGrid.innerHTML = visibleRepositories.map((repository) => {
      const { name, description, html_url: url, language, stargazers_count: stars, fork } = repository;
      const safeUrl = `https://github.com/${encodeURIComponent(username)}/${encodeURIComponent(name)}`;
      return `<article class="project-card"><div class="project-card-top"><span>${fork ? 'FORK' : 'PROJECT'}</span><span aria-hidden="true">↗</span></div><h3><a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)}</a></h3><p>${escapeHtml(description || '아직 설명이 없습니다.')}</p><div class="project-meta"><span>${escapeHtml(language || '언어 정보 없음')}</span><span>★ ${Number(stars) || 0}</span></div></article>`;
    }).join('');
  }
};
const loadProjects = async () => {
  selectedLanguage = '';
  if (!username) {
    projectState = { status: 'setup', repositories: [] };
    renderProjectFilters();
    renderProjects();
    return;
  }
  projectState = { status: 'loading', repositories: [] };
  renderProjectFilters();
  renderProjects();
  try {
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`);
    if (!response.ok) {
      throw new Error(response.status === 403 ? 'GitHub API 요청 한도를 초과했거나 접근이 제한되었습니다. 잠시 후 다시 시도해 주세요.' : '프로젝트를 불러올 수 없습니다. GitHub 아이디와 네트워크를 확인해 주세요.');
    }
    const repositories = await response.json();
    if (!Array.isArray(repositories)) throw new Error('프로젝트를 불러올 수 없습니다.');
    projectState = { status: repositories.length ? 'success' : 'empty', repositories };
  } catch (error) {
    projectState = { status: 'error', repositories: [], message: error.message || '프로젝트를 불러올 수 없습니다.' };
  }
  renderProjectFilters();
  renderProjects();
};
projectFilters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-language]');
  if (!button || !projectFilters.contains(button)) return;
  selectedLanguage = button.dataset.language;
  projectFilters.querySelectorAll('button').forEach((filterButton) => {
    filterButton.setAttribute('aria-pressed', String(filterButton === button));
  });
  renderProjects();
});
retryButton.addEventListener('click', loadProjects);
loadProjects();

let submitted = false;
const validateField = (field) => {
  const value = field.value.trim();
  let message = '';
  if (!value) message = '필수 입력 항목입니다.';
  else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = '올바른 이메일 주소를 입력해 주세요.';
  document.querySelector(`#${field.id}-error`).textContent = message;
  field.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
};
fields.forEach((field) => {
  field.addEventListener('input', () => {
    formFeedback.textContent = '';
    if (submitted || field.getAttribute('aria-invalid') === 'true') validateField(field);
  });
});
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;
  submitted = true;
  const results = fields.map(validateField);
  if (!results.every(Boolean)) {
    formFeedback.textContent = '';
    fields[results.indexOf(false)].focus();
    return;
  }

  const formData = new FormData(form);
  submitButton.disabled = true;
  fields.forEach((field) => { field.disabled = true; });
  formFeedback.textContent = '메시지를 보내는 중입니다...';
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: formData
    });
    if (!response.ok) throw new Error('전송 실패');
    form.reset();
    fields.forEach((field) => field.removeAttribute('aria-invalid'));
    submitted = false;
    formFeedback.textContent = '메시지를 보냈습니다. 감사합니다!';
  } catch (error) {
    formFeedback.textContent = '메시지를 보내지 못했습니다. 잠시 후 다시 시도해 주세요.';
  } finally {
    submitButton.disabled = false;
    fields.forEach((field) => { field.disabled = false; });
  }
});