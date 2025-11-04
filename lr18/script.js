// === НАСТРОЙКА ДОКУМЕНТА ===
document.documentElement.lang = "ru";
document.title = "Форма обратной связи";

const style = document.createElement("style");
style.textContent = `
  body {
    font-family: Arial, sans-serif;
    background: #f5f5f5;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
  }

  form {
    background: #fff;
    padding: 30px 40px;
    border-radius: 10px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    width: 400px;
  }

  h2 {
    text-align: center;
    margin-bottom: 20px;
  }

  label {
    display: block;
    margin-top: 10px;
    font-weight: bold;
  }

  input, textarea {
    width: 100%;
    padding: 8px;
    margin-top: 5px;
    border: 1px solid #ccc;
    border-radius: 5px;
    font-size: 14px;
  }

  textarea {
    resize: none;
    height: 100px;
  }

  button {
    margin-top: 15px;
    width: 100%;
    padding: 10px;
    background: #007bff;
    color: #fff;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-weight: bold;
  }

  button:hover {
    background: #0056b3;
  }

  .error {
    border-color: #ff4d4d;
  }

  .error-message {
    color: #ff4d4d;
    font-size: 12px;
    margin-top: 3px;
  }
`;
document.head.append(style);

// === СОЗДАНИЕ ФОРМЫ ===
const form = document.createElement("form");

const title = document.createElement("h2");
title.textContent = "Форма обратной связи";
form.append(title);

// Утилита для создания поля
function createField(labelText, type, id) {
  const label = document.createElement("label");
  label.setAttribute("for", id);
  label.textContent = labelText;

  const input = document.createElement("input");
  input.type = type;
  input.id = id;
  input.name = id;

  const error = document.createElement("div");
  error.className = "error-message";

  form.append(label, input, error);
  return input;
}

// Поля формы
const nameField = createField("Имя Фамилия:", "text", "fullname");
const emailField = createField("E-mail:", "email", "email");
const phoneField = createField("Номер телефона:", "text", "phone");
const birthField = createField("Дата рождения:", "date", "birth");

const msgLabel = document.createElement("label");
msgLabel.textContent = "Сообщение:";
const messageField = document.createElement("textarea");
messageField.id = "message";
messageField.name = "message";
const msgError = document.createElement("div");
msgError.className = "error-message";

form.append(msgLabel, messageField, msgError);

// Кнопка отправки
const submitBtn = document.createElement("button");
submitBtn.type = "submit";
submitBtn.textContent = "Отправить";
form.append(submitBtn);

document.body.append(form);

// === ВАЛИДАЦИЯ ===

// Приведение имени к верхнему регистру
nameField.addEventListener("input", () => {
  nameField.value = nameField.value.toUpperCase();
});

// Маска белорусского номера
phoneField.addEventListener("input", (e) => {
  let value = e.target.value.replace(/\D/g, "");
  if (!value.startsWith("375")) value = "375" + value;
  if (value.length > 12) value = value.slice(0, 12);
  let formatted = "+" + value.slice(0, 3);
  if (value.length > 3) formatted += " (" + value.slice(3, 5);
  if (value.length > 5) formatted += ") " + value.slice(5, 8);
  if (value.length > 8) formatted += "-" + value.slice(8, 10);
  if (value.length > 10) formatted += "-" + value.slice(10, 12);
  e.target.value = formatted;
});

// Проверка формы
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  // Очистка ошибок
  form.querySelectorAll(".error-message").forEach(err => err.textContent = "");
  form.querySelectorAll("input, textarea").forEach(f => f.classList.remove("error"));

  // Имя Фамилия
  const nameRegex = /^[A-Z]{3,30}\s[A-Z]{3,30}$/;
  if (!nameRegex.test(nameField.value.trim())) {
    nameField.classList.add("error");
    nameField.nextElementSibling.textContent = "Введите имя и фамилию латиницей (по 3–30 символов).";
    valid = false;
  }

  // Email
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(emailField.value.trim())) {
    emailField.classList.add("error");
    emailField.nextElementSibling.textContent = "Введите корректный e-mail.";
    valid = false;
  }

  // Телефон
  const phoneRegex = /^\+375\s\(\d{2}\)\s\d{3}-\d{2}-\d{2}$/;
  if (!phoneRegex.test(phoneField.value.trim())) {
    phoneField.classList.add("error");
    phoneField.nextElementSibling.textContent = "Введите номер в формате +375 (XX) XXX-XX-XX.";
    valid = false;
  }

  // Сообщение
  const msg = messageField.value.trim();
  if (msg.length < 10 || msg.length > 300) {
    messageField.classList.add("error");
    msgError.textContent = "Сообщение должно содержать от 10 до 300 символов.";
    valid = false;
  }

  if (valid) {
    alert("Форма успешно отправлена!");
    form.reset();
  }
});
