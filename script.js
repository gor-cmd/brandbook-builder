// script.js

const inputs = {
    name: document.getElementById('inputName'),
    slogan: document.getElementById('inputSlogan'),
    colorPrimary: document.getElementById('inputColorPrimary'),
    colorSecondary: document.getElementById('inputColorSecondary'),
    colorText: document.getElementById('inputColorText'),
    font: document.getElementById('inputFont')
};

const displays = {
    titlePoster: document.getElementById('displayTitle'),
    sloganPoster: document.getElementById('displaySlogan'),
    titleCard: document.getElementById('cardTitle'),
    root: document.documentElement
};

function updateStyles() {
    displays.titlePoster.textContent = inputs.name.value || 'Бренд';
    displays.sloganPoster.textContent = inputs.slogan.value;
    displays.titleCard.textContent = inputs.name.value || 'Бренд';

    displays.root.style.setProperty('--brand-primary', inputs.colorPrimary.value);
    displays.root.style.setProperty('--brand-secondary', inputs.colorSecondary.value);
    displays.root.style.setProperty('--brand-text', inputs.colorText.value);
    displays.root.style.setProperty('--brand-font', inputs.font.value);
}

Object.values(inputs).forEach(input => {
    input.addEventListener('input', updateStyles);
});

// Инициализация
updateStyles();