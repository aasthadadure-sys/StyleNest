
// ===================================
// STYLENEST - AUTHENTICATION JAVASCRIPT
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    // ELEMENTS

    const loginTab = document.getElementById("loginTab");
    const signupTab = document.getElementById("signupTab");

    const loginPanel = document.getElementById("loginPanel");
    const signupPanel = document.getElementById("signupPanel");

    const goToSignup = document.getElementById("goToSignup");
    const goToLogin = document.getElementById("goToLogin");

    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    const forgotPassword = document.getElementById("forgotPassword");

    const USERS_KEY = "styleNestUsers";


    // GET REGISTERED USERS

    function getUsers() {

        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];

    }


    // SWITCH TO LOGIN

    function showLogin() {

        loginPanel.style.display = "block";
        signupPanel.style.display = "none";

        loginTab.classList.add("active");
        signupTab.classList.remove("active");

    }


    // SWITCH TO SIGNUP

    function showSignup() {

        loginPanel.style.display = "none";
        signupPanel.style.display = "block";

        signupTab.classList.add("active");
        loginTab.classList.remove("active");

    }


    // TAB EVENTS

    loginTab.addEventListener("click", showLogin);
    signupTab.addEventListener("click", showSignup);

    goToSignup.addEventListener("click", showSignup);
    goToLogin.addEventListener("click", showLogin);


    // ===================================
    // SHOW / HIDE PASSWORD
    // ===================================

    const passwordToggles = document.querySelectorAll(".password-toggle");

    passwordToggles.forEach(button => {

        button.addEventListener("click", function () {

            const targetId = this.getAttribute("data-target");

            const passwordInput = document.getElementById(targetId);

            const icon = this.querySelector("i");

            if (!passwordInput || !icon) return;

            if (passwordInput.type === "password") {

                passwordInput.type = "text";

                icon.classList.remove("bi-eye");
                icon.classList.add("bi-eye-slash");

            } else {

                passwordInput.type = "password";

                icon.classList.remove("bi-eye-slash");
                icon.classList.add("bi-eye");

            }

        });

    });


    // ===================================
    // SIGNUP FORM
    // ===================================

    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("signupName").value.trim();

        const email = document.getElementById("signupEmail").value.trim().toLowerCase();

        const password = document.getElementById("signupPassword").value;

        const confirmPassword = document.getElementById("confirmPassword").value;

        const acceptTerms = document.getElementById("acceptTerms").checked;


        // PASSWORD VALIDATION

        if (password.length < 6) {

            alert("Password must contain at least 6 characters.");

            return;

        }


        // CONFIRM PASSWORD

        if (password !== confirmPassword) {

            alert("Password and Confirm Password do not match!");

            return;

        }


        // TERMS VALIDATION

        if (!acceptTerms) {

            alert("Please accept Terms & Conditions.");

            return;

        }


        let users = getUsers();


        // CHECK DUPLICATE EMAIL

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {

            alert("This email is already registered. Please Login.");

            showLogin();

            return;

        }


        // CREATE NEW USER

        const newUser = {

            id: Date.now(),

            name: name,

            email: email,

            password: password

        };


        // SAVE USER

        users.push(newUser);

        localStorage.setItem(USERS_KEY, JSON.stringify(users));


        alert("Account created successfully! Please Login.");


        signupForm.reset();

        showLogin();

        document.getElementById("loginEmail").value = email;

    });


    // ===================================
    // LOGIN FORM
    // ===================================

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();

        const password = document.getElementById("loginPassword").value;


        const users = getUsers();


        // CHECK USER DETAILS

        const loggedInUser = users.find(user =>

            user.email === email && user.password === password

        );


        if (!loggedInUser) {

            alert("Invalid email or password. Please try again.");

            return;

        }


        // SAVE LOGIN SESSION

        localStorage.setItem(

            "styleNestLoggedInUser",

            JSON.stringify({

                id: loggedInUser.id,

                name: loggedInUser.name,

                email: loggedInUser.email

            })

        );


        // SAVE WELCOME MESSAGE FOR HOME PAGE

        sessionStorage.setItem(

            "styleNestLoginMessage",

            "Welcome to StyleNest, " + loggedInUser.name + "!"

        );


        // REDIRECT TO HOME PAGE

        window.location.href = "index.html";

    });


    // ===================================
    // FORGOT PASSWORD
    // ===================================

    forgotPassword.addEventListener("click", function (event) {

        event.preventDefault();

        alert(
            "Password recovery is not available in this demo. Please create a new account if needed."
        );

    });

});
