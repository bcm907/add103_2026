const themeKey = "bcnd-theme";
const savedTheme = localStorage.getItem(themeKey);
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches 
    ? "dark"   
    : "light";

document.documentElement.setAttribute(
    "data-bs-theme",
    savedTheme || systemTheme
);

document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    if (!toggle) return;

    toggle.setAttribute(
        "aria-pressed",
        String(document.documentElement.getAttribute("data-bs-theme") === "dark")
    );

    toggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-bs-theme");
        const next = current === "dark" ? "light" : "dark";

        document.documentElement.setAttribute("data-bs-theme", next);
        localStorage.setItem(themeKey, next);
        toggle.setAttribute("aria-pressed", String(next === "dark"));
    });
});

