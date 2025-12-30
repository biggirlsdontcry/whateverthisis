const modeToggle = document.getElementById("modeToggle");

const savedMode = localStorage.getItem("mode");
if (savedMode === "dark") {
    document.body.classList.add("dark");
}

modeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem(
        "mode",
        document.body.classList.contains("dark") ? "dark" : "light"
    );
});
