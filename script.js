const TELEGRAM_USERNAME = "kinetik_web";

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const button = item.querySelector(".faq-question");
  button.addEventListener("click", () => {
    item.classList.toggle("open");
  });
});

const briefForm = document.getElementById("briefForm");
const formResult = document.getElementById("formResult");

briefForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("nameInput").value.trim();
  const contact = document.getElementById("contactInput").value.trim();
  const task = document.getElementById("taskInput").value.trim();

  if (!name || !contact || !task) return;

  const messageText = [
    "Нова заявка на сторінку:",
    `Ім'я/нік: ${name}`,
    `Контакт: ${contact}`,
    `Задача: ${task}`
  ].join("\n");

  const tgUrl = `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(messageText)}`;

  formResult.hidden = false;
  formResult.innerHTML = `
    <strong>Заявку підготовлено:</strong><br />
    Контакт: <span>${escapeHtml(name)} (${escapeHtml(contact)})</span><br />
    Задача: <span>${escapeHtml(task)}</span><br /><br />
    <a href="${tgUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">
      Відкрити чат з готовим текстом (@${TELEGRAM_USERNAME})
    </a>
  `;

  window.open(tgUrl, "_blank", "noopener,noreferrer");
  briefForm.reset();
});

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}