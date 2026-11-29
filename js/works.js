const filterButtons = {
    all: document.getElementById('all-btn'),
    web: document.getElementById('web-btn'),
    games: document.getElementById('games-btn'),
    design: document.getElementById('design-btn'),
};

const cards = Array.from(document.querySelectorAll('.work-card'));

function getCardCategory(card) {
    if (card.id === 'web-card') return 'web';
    if (card.id === 'game-card') return 'games';
    if (card.id === 'design-card') return 'design';
    return 'all';
}

function setActiveButton(activeKey) {
    Object.entries(filterButtons).forEach(([key, btn]) => {
        if (!btn) return;
        btn.classList.toggle('active-filtr-btn', key === activeKey);
    });
}

function filterCards(category) {
    cards.forEach((card) => {
        const cardCategory = getCardCategory(card);
        const shouldShow = category === 'all' || cardCategory === category;
        card.style.display = shouldShow ? 'block' : 'none';
    });
}

Object.entries(filterButtons).forEach(([key, btn]) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
        setActiveButton(key);
        filterCards(key);
    });
});

setActiveButton('all');
filterCards('all');