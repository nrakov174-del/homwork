"use strict";
const burgerButton = document.querySelector(".header__burger");
const headerMenu = document.querySelector(".header__menu");
burgerButton.addEventListener("click", function () {
	headerMenu.classList.toggle("header__menu--open");
	burgerButton.classList.toggle("burger--open");
});

document.addEventListener("click", (event) => {
	if (!headerMenu.classList.contains("header__menu--open")) return;
	if (
		!event.target.closest(".header__menu") &&
		!event.target.closest(".header__burger")
	) {
		burgerButton.classList.remove("burger--open");
		headerMenu.classList.remove("header__menu--open");
	}
});
