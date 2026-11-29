
"use strict";

(() => {
    const FIREFLY_COUNT = {
        desktop: 34,
        tablet: 20,
        mobile: 12
    };

    const random = (min, max) => {
        return Math.random() * (max - min) + min;
    };

    function getFireflyCount() {
        const width = window.innerWidth;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return 8;
        }

        if (width <= 767) {
            return FIREFLY_COUNT.mobile;
        }

        if (width <= 1199) {
            return FIREFLY_COUNT.tablet;
        }

        return FIREFLY_COUNT.desktop;
    }

    function createFirefly() {
        const firefly = document.createElement("span");

        firefly.className = "hero-firefly";

        const size = random(2, 5);
        const x = random(5, 95);
        const y = random(8, 92);

        const driftX = random(-85, 85);
        const driftY = random(-110, 110);

        const duration = random(3, 6);
        const delay = random(-12, 0);

        firefly.style.setProperty("--x", `${x}%`);
        firefly.style.setProperty("--y", `${y}%`);
        firefly.style.setProperty("--size", `${size}px`);

        firefly.style.setProperty("--drift-x", `${driftX}px`);
        firefly.style.setProperty("--drift-y", `${driftY}px`);

        firefly.style.setProperty("--duration", `${duration}s`);
        firefly.style.setProperty("--delay", `${delay}s`);

        return firefly;
    }

    function initializeFireflies() {
        const hero = document.querySelector(".hero-section");

        if (!hero) {
            return;
        }

        const existingLayer = hero.querySelector(".hero-fireflies");

        if (existingLayer) {
            existingLayer.remove();
        }

        const layer = document.createElement("div");

        layer.className = "hero-fireflies";
        layer.setAttribute("aria-hidden", "true");

        const fragment = document.createDocumentFragment();
        const count = getFireflyCount();

        for (let i = 0; i < count; i++) {
            fragment.appendChild(createFirefly());
        }

        layer.appendChild(fragment);

        hero.prepend(layer);
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeFireflies,
            { once: true }
        );
    } else {
        initializeFireflies();
    }
})();
