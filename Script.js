// ===============================
// DY INTELLECT - MAIN SCRIPT
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    showWelcomeMessage();
    setupStartButton();
    setupSubjectNavigation();

});


// ===============================
// 1. WELCOME MESSAGE
// ===============================
function showWelcomeMessage() {
    setTimeout(() => {
        alert("Welcome to DY Intellect 🚀");
    }, 500);
}


// ===============================
// 2. START LEARNING BUTTON
// ===============================
function setupStartButton() {
    const btn = document.querySelector("#startBtn");

    if (btn) {
        btn.addEventListener("click", () => {
            alert("Choose a subject to start learning 📚");
            scrollToSubjects();
        });
    }
}


// Scroll to subjects section
function scrollToSubjects() {
    const subjects = document.querySelector(".subjects");

    if (subjects) {
        subjects.scrollIntoView({ behavior: "smooth" });
    }
}


// ===============================
// 3. SUBJECT NAVIGATION CONTROL
// ===============================
function setupSubjectNavigation() {
    const links = document.querySelectorAll("a[href$='.html']");

    links.forEach(link => {

        link.addEventListener("click", (e) => {
            e.preventDefault(); // stop instant jump

            const targetPage = link.getAttribute("href");

            // small loading effect before moving page
            showLoading(() => {
                window.location.href = targetPage;
            });

        });

    });
}


// ===============================
// 4. LOADING EFFECT
// ===============================
function showLoading(callback) {

    let loader = document.createElement("div");
    loader.id = "pageLoader";

    loader.innerHTML = `
        <div class="spinner"></div>
        <p>Loading...</p>
    `;

    document.body.appendChild(loader);

    setTimeout(() => {
        callback();
    }, 1000);
}