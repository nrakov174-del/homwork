"use strict";
const revButtonScrollMore = document.querySelector(".reviews-button");
const revMoreArticles = document.querySelector(".reviews-more-articles");
const revBtText = document.querySelector(".reviews-button-text");
const revButtonArrow = document.querySelector(".reviews-button-arrow");
revButtonScrollMore.addEventListener("click", () => {
	revMoreArticles.classList.toggle("container-user-reviews--hidden");
	revButtonArrow.classList.toggle("reviews-button-arrow--open");
	if (revMoreArticles.classList.contains("container-user-reviews--hidden")) {
		revBtText.textContent = "Показать еще";
	} else {
		revBtText.textContent = "Cкрыть";
	}
});

//ссылка на добавление фотогрфий
document.addEventListener("DOMContentLoaded", () => {
	const toggleLinks = document.querySelectorAll(".user-reviews__reviews-link");

	const extraPhotos = [
		"../images/reviews-img.png",
		"../images/reviews-img.png",
	];

	toggleLinks.forEach((link) => {
		const originalText = link.textContent.trim();

		link.addEventListener("click", (event) => {
			event.preventDefault();

			const photosContainer = link.previousElementSibling;
			if (!photosContainer) return;

			const isExpanded = link.dataset.expanded === "true";

			if (!isExpanded) {
				// Находим первую картинку, чтобы скопировать её CSS-классы
				const sampleImg = photosContainer.querySelector("img");
				const imgClassName = sampleImg ? sampleImg.className : "";

				// Создаём и добавляем новые картинки из массива
				extraPhotos.forEach((photoSrc) => {
					const newImg = document.createElement("img");
					newImg.src = photoSrc;
					newImg.alt = "Фото отзыва";
					newImg.className = `${imgClassName} js-added-photo`.trim();

					photosContainer.appendChild(newImg);
				});

				link.textContent = "Скрыть";
				link.dataset.expanded = "true";
			} else {
				// Удаляем добавленные фотографии
				const addedPhotos = photosContainer.querySelectorAll(".js-added-photo");
				addedPhotos.forEach((photo) => photo.remove());

				link.textContent = originalText;
				link.dataset.expanded = "false";
			}
		});
	});
});
