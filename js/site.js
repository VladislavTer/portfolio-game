"use strict";

(() => {
    const LANG_KEY = "portfolio-game-language";
    const SUPPORTED_LANGUAGES = ["ru", "en"];
    const DEFAULT_LANGUAGE = "ru";

    const PAGE_TITLES = {
        index: {
            ru: "Portfolio Game | Главная",
            en: "Portfolio Game | Home"
        },
        about: {
            ru: "Portfolio Game | Обо мне",
            en: "Portfolio Game | About Me"
        },
        works: {
            ru: "Portfolio Game | Мои работы",
            en: "Portfolio Game | My Works"
        }
    };

    const ACTION_URLS = {
        contact: "mailto:silaewvlad@mail.ru",
        about: "./about.html",
        works: "./works.html",
        home: "./index.html",
        demo: "./index.html#play-area"
    };

    function getSavedLanguage() {
        try {
            const savedLanguage = localStorage.getItem(LANG_KEY);

            if (SUPPORTED_LANGUAGES.includes(savedLanguage)) {
                return savedLanguage;
            }
        } catch {
            return DEFAULT_LANGUAGE;
        }

        return DEFAULT_LANGUAGE;
    }

    let currentLanguage = getSavedLanguage();

    function saveLanguage(language) {
        try {
            localStorage.setItem(LANG_KEY, language);
        } catch {
            return;
        }
    }

    /**
     * Обновляет текстовые узлы элементов с атрибутами data-ru / data-en.
     * Не трогает элементы, внутри которых есть другие локализуемые элементы,
     * чтобы не затирать вложенную разметку.
     */
    function updateTextContent(language) {
        const elements = document.querySelectorAll("[data-en][data-ru]");

        elements.forEach((element) => {
            // Пропускаем элементы внутри HTML-блоков (data-ru-html / data-en-html):
            // их содержимое управляется отдельно через updateHtmlContent.
            if (element.closest("[data-ru-html], [data-en-html]")) {
                return;
            }

            // Пропускаем контейнеры, у которых есть вложенные локализуемые элементы —
            // иначе затрём вложенную разметку.
            if (element.querySelector("[data-en][data-ru]")) {
                return;
            }

            const translation = element.dataset[language];

            if (translation === undefined) {
                return;
            }

            const textNode = Array.from(element.childNodes).find(
                (node) => node.nodeType === Node.TEXT_NODE
            );

            if (textNode) {
                textNode.textContent = translation;
            } else if (element.children.length === 0) {
                element.textContent = translation;
            }
        });
    }

    /**
     * Обновляет HTML-содержимое элементов с data-ru-html / data-en-html.
     * Оба варианта хранятся прямо в атрибутах, поэтому не нужно
     * запоминать "originalHtml" — можно свободно переключаться туда-обратно.
     */
    function updateHtmlContent(language) {
        const elements = document.querySelectorAll(
            "[data-ru-html], [data-en-html]"
        );

        elements.forEach((element) => {
            const attributeName =
                language === "ru" ? "data-ru-html" : "data-en-html";

            const value = element.getAttribute(attributeName);

            if (value !== null) {
                element.innerHTML = value;
            }
        });
    }

    function updateLanguageButtons(language) {
        const buttons = document.querySelectorAll(".language-button");

        buttons.forEach((button) => {
            const isActive = button.dataset.lang === language;

            button.classList.toggle("is-active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });
    }

    function updatePageTitle(language) {
        const page = document.body?.dataset.page || "index";
        const titles = PAGE_TITLES[page] || PAGE_TITLES.index;

        document.title = titles[language];
    }

    function applyLanguage(language) {
        if (!SUPPORTED_LANGUAGES.includes(language)) {
            return;
        }

        currentLanguage = language;
        document.documentElement.lang = language;

        updateHtmlContent(language);
        updateTextContent(language);
        updateLanguageButtons(language);
        updatePageTitle(language);

        saveLanguage(language);

        document.dispatchEvent(
            new CustomEvent("portfolio:languagechange", {
                detail: {
                    language
                }
            })
        );
    }

    function handleGameAction(action) {
        const gameDisabled = window.portfolioGameDisabled === true;

        if (gameDisabled) {
            document.querySelector(".mobile-game-notice")
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            return;
        }

        const gameWrapper = document.querySelector(".game-wrapper");

        if (!gameWrapper) {
            return;
        }

        gameWrapper.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        if (
            action === "new-quest" &&
            typeof window.showScreen === "function"
        ) {
            window.showScreen("start");
        }
    }

    function handleActionClick(event) {
        if (!(event.target instanceof Element)) {
            return;
        }

        const button = event.target.closest("[data-action]");

        if (!button) {
            return;
        }

        const action = button.dataset.action;

        if (action in ACTION_URLS) {
            if (button.tagName === "A" && button.hasAttribute("href")) {
                return;
            }

            window.location.href = ACTION_URLS[action];
            return;
        }

        if (action === "start-game" || action === "new-quest") {
            event.preventDefault();
            handleGameAction(action);
        }
    }

    function handleLanguageClick(event) {
        if (!(event.target instanceof Element)) {
            return;
        }

        const button = event.target.closest(".language-button");

        if (!button) {
            return;
        }

        const language = button.dataset.lang;

        if (SUPPORTED_LANGUAGES.includes(language)) {
            applyLanguage(language);
        }
    }

    function initializeGameSection() {
        const gameWrapper = document.querySelector(".game-wrapper");

        if (gameWrapper) {
            gameWrapper.id = "play-area";
        }
    }

    function initialize() {
        initializeGameSection();

        document.addEventListener("click", handleLanguageClick);
        document.addEventListener("click", handleActionClick);

        applyLanguage(currentLanguage);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, {
            once: true
        });
    } else {
        initialize();
    }
})();