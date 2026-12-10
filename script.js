/* Управление мобильной навигацией и демонстрационной формой */
document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  const bookingForm = document.querySelector("#booking-form");
  const serviceSelect = document.querySelector("#service-choice");
  const nameInput = document.querySelector("#customer-name");
  const phoneInput = document.querySelector("#customer-phone");
  const formMessage = document.querySelector("#form-message");

  // Открываем и закрываем меню на маленьком экране.
  menuButton.addEventListener("click", function () {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute("aria-label", isExpanded ? "Открыть меню" : "Закрыть меню");
    navigation.classList.toggle("is-open", !isExpanded);
  });

  // После выбора пункта меню закрываем мобильную навигацию.
  navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Открыть меню");
      navigation.classList.remove("is-open");
    });
  });

  // Кнопка услуги переносит выбор в форму записи.
  document.querySelectorAll(".service-booking").forEach(function (button) {
    button.addEventListener("click", function () {
      serviceSelect.value = button.dataset.service;
      formMessage.textContent = "";
      formMessage.classList.remove("is-error");
      document.querySelector("#booking").scrollIntoView();
      window.setTimeout(function () {
        nameInput.focus({ preventScroll: true });
      }, 450);
    });
  });

  // При новом вводе снимаем предыдущую ошибку имени.
  nameInput.addEventListener("input", function () {
    nameInput.setCustomValidity("");
    formMessage.textContent = "";
    formMessage.classList.remove("is-error");
  });

  // При новом вводе снимаем предыдущую ошибку номера.
  phoneInput.addEventListener("input", function () {
    phoneInput.setCustomValidity("");
    formMessage.textContent = "";
    formMessage.classList.remove("is-error");
  });

  // Проверяем поля локально: данные формы никуда не отправляются.
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formMessage.classList.remove("is-error");

    if (!nameInput.value.trim()) {
      nameInput.setCustomValidity("Введите имя.");
    } else {
      nameInput.setCustomValidity("");
    }

    phoneInput.setCustomValidity("");
    if (!bookingForm.checkValidity()) {
      bookingForm.reportValidity();
      formMessage.textContent = "Проверьте обязательные поля формы.";
      formMessage.classList.add("is-error");
      return;
    }

    const digits = phoneInput.value.replace(/\D/g, "");
    const localNumber = digits.length === 11 && (digits[0] === "7" || digits[0] === "8")
      ? digits.slice(1)
      : digits;
    const phoneFormatIsValid = /^(?:\+7|7|8)?[\s().-]*(?:\d[\s().-]*){10}$/.test(phoneInput.value.trim());
    const isValidRussianPhone = phoneFormatIsValid && localNumber.length === 10 && /^[3-9]\d{9}$/.test(localNumber);

    if (!isValidRussianPhone) {
      phoneInput.setCustomValidity("Введите российский номер в формате +7 900 123-45-67.");
      phoneInput.reportValidity();
      formMessage.textContent = "Проверьте формат номера телефона.";
      formMessage.classList.add("is-error");
      return;
    }

    bookingForm.reset();
    nameInput.setCustomValidity("");
    phoneInput.setCustomValidity("");
    formMessage.textContent = "Заполнение формы успешно проверено. Реальная заявка не отправлена.";
  });
});
