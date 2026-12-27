/* =================================================== */
/* 🌓 SARTAZ PORTFOLIO - THEME & MODERN INTERACTION JS */
/* =================================================== */

(function () {
    "use strict";

    const THEME_STORAGE_KEY = "devbysartaj_theme";

    // 1. Determine Initial Theme:
    // First-time visits on any system default to LIGHT mode.
    // Subsequent visits persist the user's manual choice.
    function getSavedTheme() {
        // Accessing localStorage can throw (private mode, blocked cookies,
        // file:// in some browsers) - never let that break the page.
        try {
            return localStorage.getItem(THEME_STORAGE_KEY);
        } catch (err) {
            return null;
        }
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch (err) {
            /* Storage unavailable - theme still applies for this page view */
        }
    }

    function getInitialTheme() {
        const savedTheme = getSavedTheme();
        if (savedTheme === "dark" || savedTheme === "light") {
            return savedTheme;
        }
        return "light"; // Default initial mode
    }

    // 2. Apply Theme to Document
    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        if (document.body) {
            document.body.setAttribute("data-theme", theme);
        }
        updateToggleIcons(theme);
    }

    // 3. Update Icon States across all Toggle Buttons
    function updateToggleIcons(theme) {
        const toggleButtons = document.querySelectorAll(".theme-toggle-btn");
        toggleButtons.forEach((btn) => {
            const icon = btn.querySelector("i");
            if (!icon) return;

            if (theme === "dark") {
                icon.className = "fa-solid fa-sun";
                btn.setAttribute("title", "Switch to Light Mode");
                btn.setAttribute("aria-label", "Switch to Light Mode");
            } else {
                icon.className = "fa-solid fa-moon";
                btn.setAttribute("title", "Switch to Dark Mode");
                btn.setAttribute("aria-label", "Switch to Dark Mode");
            }
        });
    }

    // Apply immediately to prevent white/dark flash (FOUC)
    const initialTheme = getInitialTheme();
    document.documentElement.setAttribute("data-theme", initialTheme);

    // 4. Initialize event listeners once DOM is ready
    document.addEventListener("DOMContentLoaded", () => {
        applyTheme(initialTheme);

        // Bind all theme toggle buttons (both desktop and mobile)
        const toggleButtons = document.querySelectorAll(".theme-toggle-btn");
        toggleButtons.forEach((btn) => {
            // Prevent double-binding if buttons are duplicated by another script
            if (btn.dataset.themeBound === "true") return;
            btn.dataset.themeBound = "true";

            btn.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();

                const current = document.documentElement.getAttribute("data-theme") || "light";
                const next = current === "dark" ? "light" : "dark";

                saveTheme(next);
                applyTheme(next);
            });
        });
    });

    // If another page is open in a second tab, keep the theme in sync there too
    window.addEventListener("storage", (e) => {
        if (e.key !== THEME_STORAGE_KEY) return;
        if (e.newValue === "dark" || e.newValue === "light") {
            applyTheme(e.newValue);
        }
    });
})();
