/** @format */

const navToggle = document.getElementById("navbar-toggle");
const navLink = document.querySelector(".navbar-link");

navToggle.addEventListener("click", () => {
	navLink.classList.toggle("active");
});
