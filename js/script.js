const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");
const navigationLinks = document.querySelectorAll(".nav a");
const year = document.querySelector("#year");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("active");
  menuButton.setAttribute("aria-expanded", isOpen);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

year.textContent = new Date().getFullYear();
