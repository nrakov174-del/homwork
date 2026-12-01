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

// Запоминаем исходный порядок карточек для кнопки "Сначала популярные"
const initialCardsOrder = container ? Array.from(container.children) : [];

// --- ЛОГИКА СЛАЙДЕРА (ПАГИНАЦИИ) ---
let currentPage = 1;

const paginationBlock = container?.nextElementSibling;
const paginationButtons = paginationBlock
	? paginationBlock.querySelectorAll("button, a")
	: [];
const prevBtn = paginationButtons[0];
const nextBtn = paginationButtons[1];
const counterEl = paginationBlock
	? Array.from(paginationBlock.querySelectorAll("*")).find(
			(el) => el.children.length === 0 && el.textContent.includes("из"),
		)
	: null;

function getItemsPerPage() {
	if (window.innerWidth <= 576) return 2;
	if (window.innerWidth <= 992) return 4;
	return 6;
}

function updateSlider(resetToFirstPage = false) {
	if (!container) return;

	if (resetToFirstPage) {
		currentPage = 1;
	}

	const cards = Array.from(container.children);
	const perPage = getItemsPerPage();
	const totalPages = Math.max(1, Math.ceil(cards.length / perPage));

	if (currentPage > totalPages) {
		currentPage = totalPages;
	}

	const start = (currentPage - 1) * perPage;
	const end = start + perPage;

	cards.forEach((card, index) => {
		if (index >= start && index < end) {
			card.classList.remove("offer__card-product--hidden");
		} else {
			card.classList.add("offer__card-product--hidden");
		}
	});

	if (counterEl) {
		counterEl.textContent = `${currentPage} из ${totalPages}`;
	}

	if (prevBtn) {
		prevBtn.classList.toggle("offer__arrow--disabled", currentPage === 1);
	}

	if (nextBtn) {
		nextBtn.classList.toggle(
			"offer__arrow--disabled",
			currentPage === totalPages,
		);
	}
}

if (prevBtn) {
	prevBtn.addEventListener("click", (e) => {
		e.preventDefault();
		if (currentPage > 1) {
			currentPage--;
			updateSlider(false);
		}
	});
}

if (nextBtn) {
	nextBtn.addEventListener("click", (e) => {
		e.preventDefault();
		const totalPages = Math.ceil(container.children.length / getItemsPerPage());
		if (currentPage < totalPages) {
			currentPage++;
			updateSlider(false);
		}
	});
}

window.addEventListener("resize", () => updateSlider(false));

// --- ЛОГИКА СОРТИРОВКИ ---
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

	// Обновляем слайдер и возвращаем на 1-ю страницу
	updateSlider(true);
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
	// Возвращаем карточки в исходный порядок и обновляем слайдер
	initialCardsOrder.forEach((card) => container.appendChild(card));
	summaryText.textContent = "Сначала популярные";
	details.open = false;
	updateSlider(true);
});

releasesBt.addEventListener("click", () => {
	summaryText.textContent = "Новинки";
	details.open = false;
});

highRatingBt.addEventListener("click", () => {
	summaryText.textContent = "Высокий рейтинг";
	details.open = false;
});

// --- СЧЁТЧИК ТОВАРОВ В КАРТОЧКЕ (+ / -) ---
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

// --- ФИЛЬТРЫ (КНОПКИ-ТЕГИ) ---
document.addEventListener("DOMContentLoaded", () => {
	// Запускаем слайдер при загрузке страницы
	updateSlider(true);

	const buttonsContainer = document.querySelector(".filters__buttons");
	const showMoreLink = document.querySelector(".filters__link");
	const extraButtons = document.querySelectorAll("[data-extra]");

	let isExpanded = false;

	showMoreLink.addEventListener("click", (event) => {
		event.preventDefault();

		isExpanded = !isExpanded;

		extraButtons.forEach((button) => {
			button.classList.toggle("filters__button--hidden", !isExpanded);
		});

		showMoreLink.textContent = isExpanded ? "Скрыть" : "Показать еще";
	});

	buttonsContainer.addEventListener("click", (event) => {
		const clickedButton = event.target.closest(".filters__button");

		if (clickedButton) {
			clickedButton.classList.toggle("filters__button--active");
		}
	});
});
