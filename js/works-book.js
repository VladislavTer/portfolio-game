document.addEventListener("DOMContentLoaded", () => {
    const book = document.getElementById("worksBook");
    if (!book) return;

    const pages = book.querySelector(".works-book__pages");
    const prev = document.getElementById("bookPrev");
    const next = document.getElementById("bookNext");
    const counter = document.getElementById("bookCounter");

    const projects = [
        {
            title: { en: "TOSMART", ru: "TOSMART" },
            description: {
                en: "Active website: tosmart.ru.",
                ru: "Действующий сайт: tosmart.ru."
            },
            tags: ["Website"]
        },
        {
            title: { en: "VSE369", ru: "VSE369" },
            description: {
                en: "Active website: vse369.ru.",
                ru: "Действующий сайт: vse369.ru."
            },
            tags: ["Website"]
        },
        ...Array.from({ length: 4 }, (_, index) => ({
            title: {
                en: `PROJECT ${String(index + 3).padStart(2, "0")}`,
                ru: `ПРОЕКТ ${String(index + 3).padStart(2, "0")}`
            },
            description: {
                en: "Project description coming soon.",
                ru: "Описание проекта появится позже."
            },
            tags: ["Coming soon"]
        }))
    ];

    let spread = 0;
    const totalSpreads = Math.ceil(projects.length / 2);

    function currentLanguage() {
        return document.documentElement.lang === "ru" ? "ru" : "en";
    }

    function renderPage(side, project, number, lang) {
        const prefix = side === "left" ? "bookLeft" : "bookRight";

        const numberElement =
            document.getElementById(prefix + "Number");
        const titleElement =
            document.getElementById(prefix + "Title");
        const descriptionElement =
            document.getElementById(prefix + "Description");
        const tagsElement =
            document.getElementById(prefix + "Tags");

        numberElement.textContent =
            String(number + 1).padStart(2, "0");

        titleElement.textContent = project.title[lang];
        descriptionElement.textContent =
            project.description[lang];

        tagsElement.replaceChildren();

        project.tags.forEach(tag => {
            const span = document.createElement("span");
            span.textContent = tag;
            tagsElement.appendChild(span);
        });
    }

    function renderBook(animate = false) {
        const lang = currentLanguage();

        renderPage(
            "left",
            projects[spread * 2],
            spread * 2,
            lang
        );

        renderPage(
            "right",
            projects[spread * 2 + 1],
            spread * 2 + 1,
            lang
        );

        counter.textContent = `${spread + 1} / ${totalSpreads}`;

        prev.disabled = spread === 0;
        next.disabled = spread === totalSpreads - 1;

        prev.setAttribute(
            "aria-label",
            lang === "ru" ? "Предыдущий разворот" : "Previous spread"
        );

        next.setAttribute(
            "aria-label",
            lang === "ru" ? "Следующий разворот" : "Next spread"
        );

        if (animate) {
            pages.classList.remove("is-turning");

            // Повторно запускаем CSS-анимацию
            void pages.offsetWidth;

            pages.classList.add("is-turning");
        }
    }

    prev.addEventListener("click", () => {
        if (spread > 0) {
            spread--;
            renderBook(true);
        }
    });

    next.addEventListener("click", () => {
        if (spread < totalSpreads - 1) {
            spread++;
            renderBook(true);
        }
    });

    // Обновление после переключения RU/EN
    document.addEventListener("click", event => {
        if (event.target.closest("[data-lang], .lang-btn")) {
            setTimeout(() => renderBook(), 0);
        }
    });

    // Если другой скрипт меняет lang у <html>
    const observer = new MutationObserver(() => {
        renderBook();
    });

    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
    });

    renderBook();
});
