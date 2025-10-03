let profileButton = document.querySelector("#profileButton");
let modalWindow = document.querySelector(".login-wrapper");
let closeModal = document.querySelector("#modalClose");
let mobileProfileButton = document.querySelector("#mobileProfileButton");

profileButton.addEventListener("click", () => {
    modalWindow.classList.add("active");
    document.body.classList.add("body-lock");
});

closeModal.addEventListener("click", () => {
    modalWindow.classList.remove("active");
    document.body.classList.remove("body-lock");
});

mobileProfileButton.addEventListener("click", () => {
    window.location.href = "/pages/mobile-login.html";
});