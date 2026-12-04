
const themeButton = document.getElementById("themeButton");
const currentYear = document.getElementById("currentYear");
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

currentYear.textContent = new Date().getFullYear();

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light");

    const lightModeActive = document.body.classList.contains("light");

    if (lightModeActive) {
        themeButton.textContent = "Switch to Dark Mode";
        themeButton.setAttribute("aria-pressed", "true");
    } else {
        themeButton.textContent = "Switch to Light Mode";
        themeButton.setAttribute("aria-pressed", "false");
    }
});

menuToggle.addEventListener("click", function () {
    navigation.classList.toggle("open");

    const menuIsOpen = navigation.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", menuIsOpen);
    menuToggle.setAttribute("aria-label", menuIsOpen ? "Close navigation menu" : "Open navigation menu");
});

navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});
