const passwordInput = document.getElementById("birthday-password");
const unlockButton = document.getElementById("unlock-button");
const togglePassword = document.getElementById("toggle-password");
const loginError = document.getElementById("login-error");

const correctPassword = "20082006";

togglePassword.addEventListener("click", () => {

    const isPassword = passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";

    togglePassword.textContent = isPassword ? "🙈" : "👁";
});

function checkPassword() {

    const enteredPassword = passwordInput.value.trim();

    if (enteredPassword === correctPassword) {

        loginError.textContent = "";

        unlockButton.textContent = "Opening your surprise... ✨";

        unlockButton.disabled = true;

        passwordInput.disabled = true;

        setTimeout(() => {

            const loginScreen = document.getElementById("login-screen");
            const birthdayScreen = document.getElementById("birthday-screen");

            loginScreen.classList.add("hidden");
            birthdayScreen.classList.remove("hidden");

        }, 1200);

    } else {

        loginError.textContent =
            "Hmm... that's not it 👀 Try again.";

        passwordInput.classList.add("wrong-password");

        setTimeout(() => {
            passwordInput.classList.remove("wrong-password");
        }, 500);

    }
}


unlockButton.addEventListener("click", checkPassword);

passwordInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        checkPassword();
    }

});