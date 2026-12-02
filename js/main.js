
// =========================
// Мобильное меню
// =========================

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

function setMenuState(isOpen) {
    navigation.classList.toggle('active', isOpen);

    menuToggle.setAttribute('aria-expanded', String(isOpen));

    menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Закрыть меню' : 'Открыть меню'
    );
}

menuToggle.addEventListener('click', () => {
    const isOpen = navigation.classList.contains('active');

    setMenuState(!isOpen);
});

navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        setMenuState(false);
    });
});

document.addEventListener('click', event => {
    if (
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        setMenuState(false);
    }
});

document.addEventListener('keydown', event => {
    if (
        event.key === 'Escape' &&
        navigation.classList.contains('active')
    ) {
        setMenuState(false);
        menuToggle.focus();
    }
});

const desktopMedia = window.matchMedia('(min-width: 1025px)');

desktopMedia.addEventListener('change', event => {
    if (event.matches) {
        setMenuState(false);
    }
});


// =========================
// Анимация стоматологического зеркала
// =========================

const animationSection = document.querySelector('.animation-section');
const mirror = document.querySelector('.mirror-motion');
const hero = document.querySelector('.hero');
const heroVisual = document.querySelector('.hero-visual');
const aboutVisual = document.querySelector('.about-visual');

const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
);

let animationFrame = null;

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

function updateMirror() {

    const sectionRect = animationSection.getBoundingClientRect();
    const heroRect = hero.getBoundingClientRect();
    const visualRect = heroVisual.getBoundingClientRect();
    const aboutRect = aboutVisual.getBoundingClientRect();

    const mirrorWidth = mirror.offsetWidth;
    const mirrorHeight = mirror.offsetHeight;

    const isMobile = window.innerWidth <= 768;

    // Определяем начальное положение зеркала

    const startX =
        visualRect.left -
        sectionRect.left +
        (visualRect.width - mirrorWidth) / 2;

    const startY =
        visualRect.top -
        sectionRect.top +
        (visualRect.height - mirrorHeight) / 2;

    // Прогресс прокрутки от 0 до 1

    const scrollDistance = isMobile
        ? heroRect.height * 0.65
        : heroRect.height * 1.1;

    const progress = reducedMotion.matches
        ? 0
        : clamp(
            -sectionRect.top / scrollDistance,
            0,
            1
        );

    let x;
    let y;
    let rotation;
    let scale;
    let opacity;

    if (isMobile) {

        // На мобильных движение более компактное

        x = startX + progress * 15;

        y = startY + progress * 80;

        rotation = progress * 25;

        scale = 1 - progress * 0.15;

        opacity = 1 - progress;

    } else {

        // На десктопе зеркало перемещается
        // из первого экрана в раздел "О клинике"

        const endX =
            aboutRect.left -
            sectionRect.left +
            (aboutRect.width - mirrorWidth) / 2;

        const endY =
            aboutRect.top -
            sectionRect.top +
            (aboutRect.height - mirrorHeight) / 2;

        x = startX + (endX - startX) * progress;

        y = startY + (endY - startY) * progress;

        rotation = progress * 65;

        scale = 1 - progress * 0.15;

        opacity = 1;
    }

    mirror.style.transform = `
        translate3d(${x}px, ${y}px, 0)
        rotate(${rotation}deg)
        scale(${scale})
    `;

    mirror.style.opacity = opacity;

    animationFrame = null;
}

// Обновляем положение через requestAnimationFrame

function requestMirrorUpdate() {
    if (animationFrame === null) {
        animationFrame = requestAnimationFrame(updateMirror);
    }
}

// Отслеживаем прокрутку страницы

window.addEventListener(
    'scroll',
    requestMirrorUpdate,
    { passive: true }
);

// Пересчитываем положение при изменении размеров

window.addEventListener('resize', requestMirrorUpdate);

// Учитываем настройки анимации пользователя

reducedMotion.addEventListener('change', requestMirrorUpdate);

// Пересчитываем после загрузки изображений

window.addEventListener('load', requestMirrorUpdate);

// Пересчитываем после загрузки шрифтов

document.fonts.ready.then(requestMirrorUpdate);

// Устанавливаем начальное положение

requestMirrorUpdate();
