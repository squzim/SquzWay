// ==========================================
// AMAZING ONLINE — JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

console.log("Amazing Online запущен!");

// ======================================
// 1. ПОИСК ВОПРОСОВ
// ======================================

const searchInput = document.querySelector(".search-box input");
const questions = document.querySelectorAll(".question-card");
const resultsInfo = document.querySelector(".results-info");

// Обновление списка вопросов
function filterQuestions() {

    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const activeCategory = document.querySelector(".category.active");

    const selectedCategory = activeCategory
        ? activeCategory.textContent.toLowerCase().trim()
        : "все вопросы";

    let visibleCount = 0;

    questions.forEach(function (question) {

        const questionText = question.textContent.toLowerCase();

        const matchesSearch = questionText.includes(searchText);

        // Пока категории только переключают выделение.
        // Фильтрация по ним появится после добавления
        // категорий в HTML каждого вопроса.

        const matchesCategory =
            selectedCategory === "все вопросы";

        if (matchesSearch && matchesCategory) {
            question.style.display = "";
            visibleCount++;
        } else {
            question.style.display = "none";
        }

    });

    if (resultsInfo) {
        resultsInfo.textContent =
            "Найдено вопросов: " + visibleCount;
    }
}

if (searchInput) {
    searchInput.addEventListener("input", filterQuestions);
}


// ======================================
// 2. КНОПКИ КАТЕГОРИЙ
// ======================================

const categories = document.querySelectorAll(".category");

categories.forEach(function (category) {

    category.addEventListener("click", function () {

        categories.forEach(function (item) {
            item.classList.remove("active");
        });

        category.classList.add("active");

        filterQuestions();

    });

});


// ======================================
// 3. ПЕРВОНАЧАЛЬНОЕ ОТОБРАЖЕНИЕ
// ======================================

filterQuestions();
});