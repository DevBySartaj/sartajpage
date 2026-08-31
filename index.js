document.addEventListener("DOMContentLoaded", () => {
    const wrapper = document.querySelector(".bh-trigger-wrapper");

    if (wrapper) {
        // होवर करने पर सेंटर से विज़िबल होकर लेफ्ट-राइट जाएंगे
        wrapper.addEventListener("mouseenter", () => {
            wrapper.classList.add("reveal-cards");
        });

        // होवर हटाने पर दोबारा सेंटर में आकर गायब हो जाएंगे
        wrapper.addEventListener("mouseleave", () => {
            wrapper.classList.remove("reveal-cards");
        });
    }
});
