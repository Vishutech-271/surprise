const loadingProgress = document.getElementById("loading-progress");
const loadingPercent = document.getElementById("loading-percent");

const loadingScreen = document.getElementById("loading-screen");
const loginScreen = document.getElementById("login-screen");

let progress = 0;

const loadingInterval = setInterval(() => {

    progress += Math.floor(Math.random() * 5) + 1;

    if (progress >= 100) {
        progress = 100;
        clearInterval(loadingInterval);

        setTimeout(() => {
            loadingScreen.classList.add("hidden");
            loginScreen.classList.remove("hidden");

            document.body.style.overflow = "auto";
        }, 700);
    }

    loadingProgress.style.width = `${progress}%`;
    loadingPercent.textContent = `${progress}%`;

}, 70);