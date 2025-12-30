const settingsToggle = document.getElementById("settingsToggle");
const settingsPanel = document.getElementById("settingsPanel");
const fontSizeRange = document.getElementById("fontSizeRange");
const themeDots = document.querySelectorAll(".theme-dot");

settingsToggle.addEventListener("click", () => {
    settingsPanel.classList.toggle("hidden");
});

/* FONT SIZE */
const savedFontSize = localStorage.getItem("fontSize") || 16;
document.documentElement.style.fontSize = savedFontSize + "px";
fontSizeRange.value = savedFontSize;

fontSizeRange.addEventListener("input", () => {
    const size = fontSizeRange.value;
    document.documentElement.style.fontSize = size + "px";
    localStorage.setItem("fontSize", size);
});

/* THEMES */
themeDots.forEach(dot => {
    dot.addEventListener("click", () => {
        const theme = dot.dataset.theme;
        document.body.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    });
});

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
    document.body.setAttribute("data-theme", savedTheme);
}
