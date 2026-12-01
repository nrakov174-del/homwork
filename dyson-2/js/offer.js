"use strict";
const popularBt = document.querySelector(".pop");
const cheapBt = document.querySelector(".cheap");
const expensiveBt = document.querySelector(".expensive");
const releasesBt = document.querySelector(".new-releases");
const highRatingBt = document.querySelector(".high-rating");
const details = document.querySelector(".offer__dropdown");
const summary = document.querySelector(".offer__dropdown-button");
const container = document.querySelector(".offer__cards-products-container");
const summaryText = document.querySelector(".offer__dropdown-text");

function sortBlocks(direction) {
	const cards = Array.from(container.children);

	cards.sort((a, b) => {
		const priceElA = a.querySelector(".offer__card-product--discounted-price");
		const priceElB = b.querySelector(".offer__card-product--discounted-price");
		const numA =
			parseFloat(
				priceElA.textContent.replace(/\s+/g, "").replace(/[^\d.]/g, ""),
			) || 0;
		const numB =
			parseFloat(
				priceElB.textContent.replace(/\s+/g, "").replace(/[^\d.]/g, ""),
			) || 0;

		return direction === "asc" ? numA - numB : numB - numA;
	});

	cards.forEach((card) => container.appendChild(card));
	details.open = false;
}

expensiveBt.addEventListener("click", () => {
	sortBlocks("desc");
	summaryText.textContent = "Сначала дорогие";
});

cheapBt.addEventListener("click", () => {
	sortBlocks("asc");
	summaryText.textContent = "Сначала дешёвые";
});
popularBt.addEventListener("click", () => {
	summaryText.textContent = "Сначала популярные";
	details.open = false;
});

releasesBt.addEventListener("click", () => {
	summaryText.textContent = "Новинки";
	details.open = false;
});
highRatingBt.addEventListener("click", () => {
	summaryText.textContent = "Высокий рейтинг";
	details.open = false;
});

document.addEventListener("click", (event) => {
	const plusBtn = event.target.closest(".count-button--plus");
	const minusBtn = event.target.closest(".count-button--minus");
	if (!plusBtn && !minusBtn) return;

	const counterContainer = event.target.closest(
		".offer__card-product-add-cart--count",
	);
	const productCount = counterContainer.querySelector(".count-product");

	let currentCount = Number(productCount.textContent);

	if (plusBtn) {
		productCount.textContent = currentCount + 1;
	}

	if (minusBtn && currentCount > 1) {
		productCount.textContent = currentCount - 1;
	}
});

// фильтр
document.addEventListener("DOMContentLoaded", () => {
	const buttonsContainer = document.querySelector(".filters__buttons");
	const showMoreLink = document.querySelector(".filters__link");
	const extraButtons = document.querySelectorAll("[data-extra]");

	let isExpanded = false; // Флаг состояния: открыты ли кнопки

	// 1. Показ / скрытие дополнительных кнопок и смена текста ссылки
	showMoreLink.addEventListener("click", (event) => {
		event.preventDefault();

		isExpanded = !isExpanded; // Переключаем состояние

		extraButtons.forEach((button) => {
			button.classList.toggle("filters__button--hidden", !isExpanded);
		});

		// Меняем текст ссылки в зависимости от состояния
		showMoreLink.textContent = isExpanded ? "Скрыть" : "Показать еще";
	});

	// 2. Смена цвета кнопок при нажатии
	buttonsContainer.addEventListener("click", (event) => {
		const clickedButton = event.target.closest(".filters__button");

		if (clickedButton) {
			clickedButton.classList.toggle("filters__button--active");
		}
	});
});
