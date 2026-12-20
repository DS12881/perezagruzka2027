/**
 * Ссылки на оплату и выдачу товаров — единственное место, которое нужно править,
 * когда Продамус выдаст платёжные ссылки (или появится ссылка на бесплатный PDF).
 *
 * Вставьте полный URL в кавычки вместо пустой строки. Кнопки на главной
 * странице обновятся сами: вместо неактивной «Скоро» появится рабочая ссылка.
 *
 *   revizia — ссылка на выдачу бесплатного PDF (это не оплата)
 *   planer  — Продамус, годовой планер «Перезагрузка 2027», 499 ₽
 *   finance — Продамус, «Финансовый ресет 2027», 490 ₽
 *   arka    — Продамус, «90 дней. Зимняя арка», 590 ₽
 *   bundle  — Продамус, комплект «Перезагрузка 2027»: все 3 планера, 990 ₽
 */
window.PEREZAGRUZKA_PAYMENTS = {
  revizia: "https://t.me/perezagruzka2027_bot",
  planer: "https://link.payform.ru/?paymentLinkId=af3c8e52-eb3a-4c95-9e12-f0f83ba9cc2c",
  finance: "https://link.payform.ru/?paymentLinkId=43c7d0cc-7dbc-4a8f-88cb-c2fd8c65b28d",
  arka: "https://link.payform.ru/?paymentLinkId=cc41a0bb-3415-40d1-b356-3f1942cb9fbf",
  bundle: "https://link.payform.ru/?paymentLinkId=4ed5406a-4cd5-47d6-a115-eda6652d2b32"
};

(function () {
  var links = window.PEREZAGRUZKA_PAYMENTS || {};

  function apply() {
    var nodes = document.querySelectorAll("[data-pay]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-pay");
      var url = (links[key] || "").trim();
      var readyLabel = el.getAttribute("data-label") || el.textContent.trim();
      if (url) {
        el.setAttribute("href", url);
        el.removeAttribute("aria-disabled");
        el.classList.remove("is-soon");
        el.textContent = readyLabel;
        if (/^https?:/i.test(url)) {
          el.setAttribute("rel", "noopener");
        }
      } else {
        el.setAttribute("href", "#");
        el.setAttribute("aria-disabled", "true");
        el.classList.add("is-soon");
        el.textContent = "Скоро";
        el.addEventListener("click", function (e) {
          e.preventDefault();
        });
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply);
  } else {
    apply();
  }
})();
