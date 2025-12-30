document.addEventListener("DOMContentLoaded", () => {
    const settingsBtn = document.getElementById("settingsToggle");
    const settingsPanel = document.getElementById("settingsPanel");

    if (settingsBtn && settingsPanel) {
        settingsBtn.addEventListener("click", () => {
            settingsPanel.classList.toggle("hidden");
        });
    }
});
