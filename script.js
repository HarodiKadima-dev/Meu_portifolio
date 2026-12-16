
// ========================================
// 1. CONFIGURAÇÃO INICIAL
// ========================================

document.documentElement.classList.add('js');

const root = document.documentElement;

const themeToggle = document.getElementById('theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.getElementById('nav-menu');

const navLinks = document.querySelectorAll('.nav-link');

// ========================================
// 2. TEMA CLARO E ESCURO
// ========================================

const savedTheme = localStorage.getItem('portfolio-theme');

root.setAttribute(
    'data-theme',
    savedTheme === 'light' ? 'light' : 'dark'
);

function updateThemeButton() {
    if (!themeToggle) return;

    const currentTheme = root.getAttribute('data-theme');

    themeToggle.setAttribute(
        'aria-label',
        currentTheme === 'dark'
            ? 'Ativar tema claro'
            : 'Ativar tema escuro'
    );

    themeToggle.setAttribute(
        'aria-pressed',
        String(currentTheme === 'light')
    );
}

updateThemeButton();

themeToggle?.addEventListener('click', () => {
    const currentTheme = root.getAttribute('data-theme');

    const newTheme = currentTheme === 'dark'
        ? 'light'
        : 'dark';

    root.setAttribute('data-theme', newTheme);

    localStorage.setItem('portfolio-theme', newTheme);

    updateThemeButton();
});

// ========================================
// 3. MENU MOBILE
// ========================================

function closeMenu() {
    if (!menuToggle || !navMenu) return;

    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');

    menuToggle.setAttribute('aria-expanded', 'false');

    document.body.classList.remove('menu-open');
}

menuToggle?.addEventListener('click', () => {
    const isOpen =
        menuToggle.getAttribute('aria-expanded') === 'true';

    menuToggle.setAttribute(
        'aria-expanded',
        String(!isOpen)
    );

    menuToggle.classList.toggle('active', !isOpen);
    navMenu?.classList.toggle('active', !isOpen);

    document.body.classList.toggle('menu-open', !isOpen);
});

navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        closeMenu();
    }
});
