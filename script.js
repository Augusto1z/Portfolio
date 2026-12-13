
const menuToggle = document.querySelector("#menuToggle");
const navMenu = document.querySelector("#navMenu");
const year = document.querySelector("#year");

// Menu mobile
menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Fechar menu ao clicar em um link
navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Atualizar ano automaticamente
year.textContent = new Date().getFullYear();
