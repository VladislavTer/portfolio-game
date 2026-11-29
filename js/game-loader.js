"use strict";

(() => {
    const MIN_GAME_WIDTH = 1200;
    const isUnavailable = () => window.innerWidth < MIN_GAME_WIDTH;
    let unavailable = isUnavailable();

    function applyState() {
        window.portfolioGameDisabled = unavailable;
        document.documentElement.classList.toggle('game-unavailable', unavailable);
        document.documentElement.classList.toggle('game-available', !unavailable);
    }
    applyState();

    const scripts = ['./js/script.js', './js/start-screen.js', './js/character.js'];
    function loadSequentially(index) {
        if (index >= scripts.length) return;
        const tag = document.createElement('script');
        tag.src = scripts[index];
        tag.onload = () => loadSequentially(index + 1);
        tag.onerror = () => console.error('Unable to load game script:', tag.src);
        document.body.appendChild(tag);
    }
    if (!unavailable) loadSequentially(0);

    let reloadPending = false;
    window.addEventListener('resize', () => {
        if (!reloadPending && isUnavailable() !== unavailable) {
            reloadPending = true;
            window.location.reload();
        }
    });
})();
