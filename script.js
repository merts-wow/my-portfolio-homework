// Смена светлой / тёмной темы
const themeToggle = document.getElementById("theme-toggle");

// Восстанавливаем сохранённую тему при загрузке
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");

    themeToggle.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Автоматический год в подвале
document.getElementById("year").textContent = new Date().getFullYear();

console.log("Портфолио Мерц Марии загружено ✅");