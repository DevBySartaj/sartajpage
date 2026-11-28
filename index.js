document.addEventListener("DOMContentLoaded", () => {
    const showcase = document.querySelector(".hero-right-showcase");
    const portrait = document.querySelector(".hero-portrait-img");
    const watermark = document.querySelector(".hero-portrait-watermark");

    if (showcase && portrait && watermark && window.matchMedia("(pointer: fine)").matches) {
        showcase.addEventListener("mousemove", (e) => {
            const rect = showcase.getBoundingClientRect();
            const relX = (e.clientX - rect.left) / rect.width - 0.5;
            const relY = (e.clientY - rect.top) / rect.height - 0.5;

            portrait.style.transform = `translate3d(${relX * 10}px, ${relY * 8}px, 0)`;
            watermark.style.transform = `translate3d(${relX * -14}px, ${relY * -10}px, 0)`;
        });

        showcase.addEventListener("mouseleave", () => {
            portrait.style.transform = "";
            watermark.style.transform = "";
        });
    }
});
