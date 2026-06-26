/* ============================================================
   Генератор микроразметки Schema.org (JSON-LD)
   Чистый ванильный JS, без зависимостей.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Описание полей по типам разметки ---------- */
  // Каждый тип — это набор полей. Поля бывают:
  //   text / textarea / url / select  — одиночные;
  //   repeat — повторяемая группа (например вопросы FAQ).

  const SCHEMAS = {
    Organization: {
      title: "Организация",
      hint: "Базовая разметка компании, бренда или сайта.",
      fields: [
        { key: "name", label: "Название организации", type: "text", placeholder: "ООО «Ромашка»", value: "Веб-студия «Ромашка»", required: true },
        { key: "url", label: "Сайт", type: "url", placeholder: "https://example.ru", value: "https://romashka-web.ru" },
        { key: "logo", label: "URL логотипа", type: "url", placeholder: "https://example.ru/logo.png", value: "https://romashka-web.ru/logo.png" },
        { key: "description", label: "Описание", type: "textarea", placeholder: "Чем занимается компания", value: "Разработка сайтов и интернет-магазинов под ключ." },
        { key: "telephone", label: "Телефон", type: "text", placeholder: "+7 495 000-00-00", value: "+7 495 123-45-67" },
        { key: "email", label: "E-mail", type: "text", placeholder: "info@example.ru", value: "info@romashka-web.ru" },
        { key: "sameAs", label: "Профили в соцсетях", type: "textarea", placeholder: "По одной ссылке на строку", value: "https://vk.com/romashka\nhttps://t.me/romashka", hint: "По одной ссылке на строку — попадут в массив sameAs." }
      ]
    },

    LocalBusiness: {
      title: "Локальный бизнес",
      hint: "Для компаний с физическим адресом: кафе, салон, магазин, сервис.",
      fields: [
        { key: "name", label: "Название", type: "text", placeholder: "Кофейня «Зерно»", value: "Кофейня «Зерно»", required: true },
        { key: "url", label: "Сайт", type: "url", placeholder: "https://example.ru", value: "https://zerno-coffee.ru" },
        { key: "image", label: "URL фото", type: "url", placeholder: "https://example.ru/photo.jpg", value: "https://zerno-coffee.ru/photo.jpg" },
        { key: "telephone", label: "Телефон", type: "text", placeholder: "+7 495 000-00-00", value: "+7 812 765-43-21" },
        { key: "priceRange", label: "Ценовой диапазон", type: "text", placeholder: "₽₽", value: "₽₽", hint: "Условное обозначение: ₽, ₽₽ или ₽₽₽." },
        { key: "streetAddress", label: "Улица, дом", type: "text", placeholder: "ул. Невская, 12", value: "ул. Рубинштейна, 15" },
        { key: "addressLocality", label: "Город", type: "text", placeholder: "Москва", value: "Санкт-Петербург" },
        { key: "postalCode", label: "Индекс", type: "text", placeholder: "190000", value: "191002" },
        { key: "openingHours", label: "Часы работы", type: "text", placeholder: "Mo-Fr 09:00-21:00", value: "Mo-Su 08:00-22:00", hint: "Формат Schema.org, напр. Mo-Fr 09:00-18:00." }
      ]
    },

    Product: {
      title: "Товар",
      hint: "Карточка товара с ценой и наличием — для расширенного сниппета в поиске.",
      fields: [
        { key: "name", label: "Название товара", type: "text", placeholder: "Кофемашина XCafe 200", value: "Кофемашина XCafe 200", required: true },
        { key: "image", label: "URL изображения", type: "url", placeholder: "https://example.ru/product.jpg", value: "https://shop.ru/img/xcafe200.jpg" },
        { key: "description", label: "Описание", type: "textarea", placeholder: "Краткое описание товара", value: "Автоматическая кофемашина с капучинатором и сенсорным экраном." },
        { key: "brand", label: "Бренд", type: "text", placeholder: "XCafe", value: "XCafe" },
        { key: "sku", label: "Артикул (SKU)", type: "text", placeholder: "XC-200", value: "XC-200-BLK" },
        { key: "price", label: "Цена", type: "text", placeholder: "29990", value: "29990", required: true },
        { key: "priceCurrency", label: "Валюта", type: "select", options: ["RUB", "USD", "EUR", "KZT", "BYN", "UAH"], value: "RUB" },
        { key: "availability", label: "Наличие", type: "select",
          options: [
            { v: "InStock", t: "В наличии" },
            { v: "OutOfStock", t: "Нет в наличии" },
            { v: "PreOrder", t: "Предзаказ" },
            { v: "BackOrder", t: "Под заказ" }
          ], value: "InStock" },
        { key: "ratingValue", label: "Рейтинг", type: "text", placeholder: "4.8", value: "4.8", hint: "Средняя оценка от 1 до 5. Оставьте пустым, если отзывов нет." },
        { key: "reviewCount", label: "Кол-во отзывов", type: "text", placeholder: "126", value: "126" }
      ]
    },

    Article: {
      title: "Статья / запись в блоге",
      hint: "Разметка BlogPosting для статей, новостей и записей блога.",
      fields: [
        { key: "headline", label: "Заголовок", type: "text", placeholder: "Как выбрать кофемашину", value: "Как выбрать кофемашину для дома", required: true },
        { key: "image", label: "URL обложки", type: "url", placeholder: "https://example.ru/cover.jpg", value: "https://blog.ru/img/coffee-cover.jpg" },
        { key: "description", label: "Краткое описание", type: "textarea", placeholder: "О чём статья", value: "Разбираем типы кофемашин и помогаем выбрать модель под ваши задачи." },
        { key: "authorName", label: "Автор", type: "text", placeholder: "Иван Петров", value: "Иван Петров" },
        { key: "publisherName", label: "Издатель / сайт", type: "text", placeholder: "Журнал «Кофе»", value: "Журнал «Кофе»" },
        { key: "publisherLogo", label: "URL логотипа издателя", type: "url", placeholder: "https://example.ru/logo.png", value: "https://blog.ru/logo.png" },
        { key: "datePublished", label: "Дата публикации", type: "date", value: "2026-05-12" },
        { key: "dateModified", label: "Дата обновления", type: "date", value: "2026-06-01" },
        { key: "url", label: "URL статьи", type: "url", placeholder: "https://example.ru/article", value: "https://blog.ru/kak-vybrat-kofemashinu" }
      ]
    },

    FAQPage: {
      title: "Часто задаваемые вопросы",
      hint: "Список вопрос-ответ. Google может показать их прямо в выдаче.",
      repeat: {
        key: "items",
        label: "Вопрос",
        min: 1,
        fields: [
          { key: "question", label: "Вопрос", type: "text", placeholder: "Есть ли доставка?" },
          { key: "answer", label: "Ответ", type: "textarea", placeholder: "Да, доставляем по всей России." }
        ],
        default: [
          { question: "Сколько стоит доставка?", answer: "Доставка по городу бесплатная при заказе от 3000 ₽, в остальных случаях — 300 ₽." },
          { question: "Можно ли вернуть товар?", answer: "Да, возврат возможен в течение 14 дней при сохранении товарного вида." },
          { question: "Какие способы оплаты доступны?", answer: "Принимаем оплату картой онлайн, через СБП и наличными при получении." }
        ]
      }
    },

    BreadcrumbList: {
      title: "Хлебные крошки",
      hint: "Навигационная цепочка страницы — показывается в сниппете вместо длинного URL.",
      repeat: {
        key: "items",
        label: "Уровень",
        min: 1,
        fields: [
          { key: "name", label: "Название", type: "text", placeholder: "Каталог" },
          { key: "url", label: "Ссылка", type: "url", placeholder: "https://example.ru/catalog" }
        ],
        default: [
          { name: "Главная", url: "https://shop.ru/" },
          { name: "Кофемашины", url: "https://shop.ru/coffee-machines" },
          { name: "XCafe 200", url: "https://shop.ru/coffee-machines/xcafe-200" }
        ]
      }
    }
  };

  /* ---------- Состояние ---------- */
  let currentType = "Organization";
  const state = {}; // state[type] = { поля... } или { items: [...] }

  /* ---------- DOM ---------- */
  const form = document.getElementById("form");
  const output = document.getElementById("output");
  const formTitle = document.getElementById("formTitle");
  const formHint = document.getElementById("formHint");
  const copyBtn = document.getElementById("copyBtn");
  const validBadge = document.getElementById("validBadge");
  const toast = document.getElementById("toast");
  const typeButtons = Array.prototype.slice.call(document.querySelectorAll(".type-btn"));

  /* ---------- Инициализация состояния значениями по умолчанию ---------- */
  function initState() {
    Object.keys(SCHEMAS).forEach(function (type) {
      const def = SCHEMAS[type];
      if (def.repeat) {
        state[type] = { items: def.repeat.default.map(function (o) { return Object.assign({}, o); }) };
      } else {
        const obj = {};
        def.fields.forEach(function (f) { obj[f.key] = f.value != null ? f.value : ""; });
        state[type] = obj;
      }
    });
  }

  /* ---------- Построение формы для текущего типа ---------- */
  function buildForm() {
    const def = SCHEMAS[currentType];
    formTitle.textContent = def.title;
    formHint.textContent = def.hint;
    form.innerHTML = "";

    if (def.repeat) {
      buildRepeatForm(def.repeat);
    } else {
      def.fields.forEach(function (f) {
        form.appendChild(renderField(f, state[currentType][f.key], function (val) {
          state[currentType][f.key] = val;
          render();
        }));
      });
    }
  }

  function buildRepeatForm(rep) {
    const list = document.createElement("div");
    list.className = "repeat-list";
    list.style.display = "grid";
    list.style.gap = "16px";

    state[currentType].items.forEach(function (item, idx) {
      list.appendChild(renderGroup(rep, item, idx));
    });
    form.appendChild(list);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn-add";
    addBtn.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg> Добавить ' + rep.label.toLowerCase();
    addBtn.addEventListener("click", function () {
      const blank = {};
      rep.fields.forEach(function (f) { blank[f.key] = ""; });
      state[currentType].items.push(blank);
      buildForm();
      render();
    });
    form.appendChild(addBtn);
  }

  function renderGroup(rep, item, idx) {
    const group = document.createElement("div");
    group.className = "group";

    const head = document.createElement("div");
    head.className = "group-head";
    const lbl = document.createElement("span");
    lbl.textContent = rep.label + " " + (idx + 1);
    head.appendChild(lbl);

    if (state[currentType].items.length > rep.min) {
      const rm = document.createElement("button");
      rm.type = "button";
      rm.className = "btn-remove";
      rm.textContent = "Удалить";
      rm.addEventListener("click", function () {
        state[currentType].items.splice(idx, 1);
        buildForm();
        render();
      });
      head.appendChild(rm);
    }
    group.appendChild(head);

    rep.fields.forEach(function (f) {
      group.appendChild(renderField(f, item[f.key], function (val) {
        item[f.key] = val;
        render();
      }));
    });
    return group;
  }

  /* ---------- Рендер одного поля ---------- */
  function renderField(f, value, onInput) {
    const wrap = document.createElement("div");
    wrap.className = "field";

    const label = document.createElement("label");
    const id = "fld_" + Math.random().toString(36).slice(2, 8);
    label.setAttribute("for", id);
    label.textContent = f.label;
    if (!f.required) {
      const opt = document.createElement("span");
      opt.className = "opt";
      opt.textContent = " — необязательно";
      label.appendChild(opt);
    }
    wrap.appendChild(label);

    let input;
    if (f.type === "textarea") {
      input = document.createElement("textarea");
    } else if (f.type === "select") {
      input = document.createElement("select");
      f.options.forEach(function (o) {
        const opt = document.createElement("option");
        if (typeof o === "string") { opt.value = o; opt.textContent = o; }
        else { opt.value = o.v; opt.textContent = o.t; }
        input.appendChild(opt);
      });
    } else {
      input = document.createElement("input");
      input.type = f.type === "url" ? "url" : (f.type === "date" ? "date" : "text");
    }

    input.id = id;
    if (f.placeholder) input.placeholder = f.placeholder;
    input.value = value != null ? value : "";
    input.addEventListener("input", function () { onInput(input.value); });
    wrap.appendChild(input);

    if (f.hint) {
      const hint = document.createElement("p");
      hint.className = "field-hint";
      hint.textContent = f.hint;
      wrap.appendChild(hint);
    }
    return wrap;
  }

  /* ---------- Утилиты ---------- */
  function clean(v) { return (v == null ? "" : String(v)).trim(); }
  function has(v) { return clean(v) !== ""; }

  function linesToArray(text) {
    return clean(text)
      .split("\n")
      .map(function (s) { return s.trim(); })
      .filter(Boolean);
  }

  function numberOrString(v) {
    const s = clean(v);
    if (s === "") return "";
    // Нормализуем запятую в точку для дробных
    const norm = s.replace(",", ".");
    return /^\d+(\.\d+)?$/.test(norm) ? norm : s;
  }

  /* ---------- Сборка JSON-LD объекта по типу ---------- */
  function buildJsonLd() {
    const s = state[currentType];

    if (currentType === "Organization") {
      const o = { "@context": "https://schema.org", "@type": "Organization" };
      if (has(s.name)) o.name = clean(s.name);
      if (has(s.url)) o.url = clean(s.url);
      if (has(s.logo)) o.logo = clean(s.logo);
      if (has(s.description)) o.description = clean(s.description);
      if (has(s.telephone) || has(s.email)) {
        const cp = { "@type": "ContactPoint", contactType: "customer support" };
        if (has(s.telephone)) cp.telephone = clean(s.telephone);
        if (has(s.email)) cp.email = clean(s.email);
        o.contactPoint = cp;
      }
      const same = linesToArray(s.sameAs);
      if (same.length) o.sameAs = same;
      return o;
    }

    if (currentType === "LocalBusiness") {
      const o = { "@context": "https://schema.org", "@type": "LocalBusiness" };
      if (has(s.name)) o.name = clean(s.name);
      if (has(s.url)) o.url = clean(s.url);
      if (has(s.image)) o.image = clean(s.image);
      if (has(s.telephone)) o.telephone = clean(s.telephone);
      if (has(s.priceRange)) o.priceRange = clean(s.priceRange);
      if (has(s.streetAddress) || has(s.addressLocality) || has(s.postalCode)) {
        const addr = { "@type": "PostalAddress" };
        if (has(s.streetAddress)) addr.streetAddress = clean(s.streetAddress);
        if (has(s.addressLocality)) addr.addressLocality = clean(s.addressLocality);
        if (has(s.postalCode)) addr.postalCode = clean(s.postalCode);
        o.address = addr;
      }
      if (has(s.openingHours)) o.openingHours = clean(s.openingHours);
      return o;
    }

    if (currentType === "Product") {
      const o = { "@context": "https://schema.org", "@type": "Product" };
      if (has(s.name)) o.name = clean(s.name);
      if (has(s.image)) o.image = clean(s.image);
      if (has(s.description)) o.description = clean(s.description);
      if (has(s.brand)) o.brand = { "@type": "Brand", name: clean(s.brand) };
      if (has(s.sku)) o.sku = clean(s.sku);
      if (has(s.price)) {
        o.offers = {
          "@type": "Offer",
          price: numberOrString(s.price),
          priceCurrency: clean(s.priceCurrency) || "RUB",
          availability: "https://schema.org/" + (clean(s.availability) || "InStock")
        };
      }
      if (has(s.ratingValue) && has(s.reviewCount)) {
        o.aggregateRating = {
          "@type": "AggregateRating",
          ratingValue: numberOrString(s.ratingValue),
          reviewCount: numberOrString(s.reviewCount)
        };
      }
      return o;
    }

    if (currentType === "Article") {
      const o = { "@context": "https://schema.org", "@type": "BlogPosting" };
      if (has(s.headline)) o.headline = clean(s.headline);
      if (has(s.image)) o.image = clean(s.image);
      if (has(s.description)) o.description = clean(s.description);
      if (has(s.authorName)) o.author = { "@type": "Person", name: clean(s.authorName) };
      if (has(s.publisherName)) {
        const pub = { "@type": "Organization", name: clean(s.publisherName) };
        if (has(s.publisherLogo)) pub.logo = { "@type": "ImageObject", url: clean(s.publisherLogo) };
        o.publisher = pub;
      }
      if (has(s.datePublished)) o.datePublished = clean(s.datePublished);
      if (has(s.dateModified)) o.dateModified = clean(s.dateModified);
      if (has(s.url)) o.mainEntityOfPage = { "@type": "WebPage", "@id": clean(s.url) };
      return o;
    }

    if (currentType === "FAQPage") {
      const entities = s.items
        .filter(function (it) { return has(it.question) && has(it.answer); })
        .map(function (it) {
          return {
            "@type": "Question",
            name: clean(it.question),
            acceptedAnswer: { "@type": "Answer", text: clean(it.answer) }
          };
        });
      return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: entities
      };
    }

    if (currentType === "BreadcrumbList") {
      const list = s.items
        .filter(function (it) { return has(it.name); })
        .map(function (it, i) {
          const li = { "@type": "ListItem", position: i + 1, name: clean(it.name) };
          if (has(it.url)) li.item = clean(it.url);
          return li;
        });
      return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: list
      };
    }

    return {};
  }

  /* ---------- Подсветка JSON (простая, безопасная) ---------- */
  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function highlight(jsonString) {
    const esc = escapeHtml(jsonString);
    // Токенизируем по строкам/числам/булевым/ключам.
    return esc.replace(
      /("(\\.|[^"\\])*"\s*:)|("(\\.|[^"\\])*")|(\b-?\d+(\.\d+)?([eE][+-]?\d+)?\b)|(\btrue\b|\bfalse\b|\bnull\b)/g,
      function (match, key, _k2, str, _s2, num, _n2, _n3, bool) {
        if (key) {
          const name = key.replace(/\s*:$/, "");
          return '<span class="tok-key">' + name + '</span><span class="tok-punc">:</span>';
        }
        if (str) return '<span class="tok-str">' + str + "</span>";
        if (num) return '<span class="tok-num">' + num + "</span>";
        if (bool) return '<span class="tok-bool">' + bool + "</span>";
        return match;
      }
    );
  }

  /* ---------- Рендер вывода ---------- */
  let lastScript = "";

  function render() {
    const obj = buildJsonLd();
    const json = JSON.stringify(obj, null, 2);
    const script =
      '<script type="application/ld+json">\n' + json + "\n<\/script>";
    lastScript = script;

    // Подсветка: помечаем теги script отдельно.
    const highlighted =
      '<span class="tok-punc">&lt;script type=&quot;application/ld+json&quot;&gt;</span>\n' +
      highlight(json) +
      '\n<span class="tok-punc">&lt;/script&gt;</span>';
    output.innerHTML = highlighted;

    updateValidity(obj);
  }

  /* ---------- Простая проверка «полноты» разметки ---------- */
  function updateValidity(obj) {
    let ok = true;
    let msg = "Валидно";

    if (currentType === "FAQPage") {
      if (!obj.mainEntity || obj.mainEntity.length === 0) { ok = false; msg = "Добавьте хотя бы один вопрос"; }
    } else if (currentType === "BreadcrumbList") {
      if (!obj.itemListElement || obj.itemListElement.length === 0) { ok = false; msg = "Добавьте хотя бы один уровень"; }
    } else if (currentType === "Product") {
      if (!obj.name) { ok = false; msg = "Укажите название"; }
      else if (!obj.offers) { ok = false; msg = "Укажите цену"; }
    } else if (currentType === "Article") {
      if (!obj.headline) { ok = false; msg = "Укажите заголовок"; }
    } else {
      if (!obj.name) { ok = false; msg = "Укажите название"; }
    }

    validBadge.textContent = ok ? "Готово к вставке" : msg;
    validBadge.className = "badge " + (ok ? "badge-ok" : "badge-bad");
  }

  /* ---------- Копирование ---------- */
  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        resolve();
      } catch (e) { reject(e); }
    });
  }

  function showToast(text) {
    toast.textContent = text;
    toast.classList.add("is-visible");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  copyBtn.addEventListener("click", function () {
    copyToClipboard(lastScript).then(function () {
      copyBtn.classList.add("is-done");
      copyBtn.querySelector("span").textContent = "Скопировано";
      showToast("Разметка скопирована в буфер обмена");
      setTimeout(function () {
        copyBtn.classList.remove("is-done");
        copyBtn.querySelector("span").textContent = "Скопировать";
      }, 1600);
    }).catch(function () {
      showToast("Не удалось скопировать — выделите код вручную");
    });
  });

  /* ---------- Переключение типов ---------- */
  typeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (btn.dataset.type === currentType) return;
      typeButtons.forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      currentType = btn.dataset.type;
      buildForm();
      render();
    });
  });

  /* ---------- Старт ---------- */
  initState();
  buildForm();
  render();
})();
