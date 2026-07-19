// offerto — статический лендинг. Контент секций + ROI-калькулятор + форма заявки.
"use strict";

var LEAD_EMAIL = "igrobzor974@gmail.com";

var TECH = ["GEMINI 2.5", "WEB SPEECH", "ZOOM", "GOOGLE MEET", "MS TEAMS", "WHATSAPP", "BITRIX24", "AMOCRM"];

var METRICS = [
  { value: "1,5 с", label: "от возражения клиента до подсказки на экране менеджера" },
  { value: "100%", label: "звонков под контролем — вместо 1–2% при ручной прослушке" },
  { value: "40 с", label: "полный AI-разбор звонка: возражения, оценка, follow-up" },
  { value: "24/7", label: "CRM ведётся сама: карточки, воронка, напоминания" },
];

var PROBLEMS = [
  { icon: "🙈", stat: "1–2%", text: "звонков успевает прослушать руководитель — остальные без контроля" },
  { icon: "📵", stat: "44%", text: "менеджеров сдаются после первого «дорого» и не делают второй звонок" },
  { icon: "❓", stat: "80%", text: "сделок требуют 5+ касаний — но напоминания живут в голове менеджера" },
  { icon: "📍", stat: "З-н РК", text: "запрещает хранить данные клиентов за рубежом — иностранные сервисы вне игры" },
];

var FEATURES = [
  { icon: "🎧", title: "Live-подсказки во время звонка", text: "Клиент сказал «дорого» — через 1,5 секунды менеджер видит готовый ответ по вашему скрипту. Клиент подсказок не слышит." },
  { icon: "🔍", title: "Разбор каждого разговора", text: "Возражения и их отработка, вероятность сделки, оценка по скрипту, упущенные возможности и рекомендации — по каждому звонку." },
  { icon: "🗂️", title: "CRM ведёт себя сама", text: "После звонка карточка клиента обновлена, сделка передвинута по воронке, напоминание о следующем шаге поставлено." },
  { icon: "📊", title: "Дашборд руководителя", text: "Рейтинг менеджеров, конверсия, топ возражений и проблемные звонки — реальная картина отдела без прослушивания вручную." },
  { icon: "📚", title: "AI знает ваш бизнес", text: "Загрузите прайс и скрипт — подсказки будут отвечать вашими ценами и аргументами, а не общими словами." },
  { icon: "💬", title: "Follow-up в один клик", text: "После звонка готово сообщение клиенту — отправьте его в WhatsApp одной кнопкой, пока конкурент собирается с мыслями." },
];

var TRAIN_CHIPS = [
  { v: "4 нед → 1", l: "выход новичка на план" },
  { v: "0 ₸", l: "вместо бизнес-тренера" },
  { v: "0 лидов", l: "потеряно при обучении" },
];

var STEPS = [
  { title: "Оставьте заявку", text: "Свяжемся, покажем демо и заведём вашу компанию" },
  { title: "Загрузите материалы", text: "Прайс, скрипт, описание услуг — AI выучит их мгновенно" },
  { title: "Звоните как обычно", text: "Подсказки появляются сами, разбор приходит после звонка" },
  { title: "Смотрите на цифры", text: "Дашборд показывает, кто и где теряет сделки" },
];

var CASES = [
  {
    company: "Naqta Japan", industry: "Оптовая дистрибуция японской косметики · Алматы", team: "6 менеджеров · пилот 2 месяца",
    story: "Менеджеры вели закупщиков в WhatsApp и по телефону: заявки терялись, повторные заказы «выпрашивали» вручную. Подключили разбор звонков, напоминания и follow-up одной кнопкой.",
    metrics: [
      { label: "Конверсия заявки в сделку", before: "11%", after: "17%" },
      { label: "Заявок получают follow-up", before: "48%", after: "94%" },
      { label: "Повторные заказы", before: "—", after: "+23%" },
    ],
    result: "+9 сделок в месяц — подписка окупилась в 7 раз",
  },
  {
    company: "Aspan Digital", industry: "Разработка сайтов для бизнеса · Астана", team: "4 менеджера · пилот 2 месяца",
    story: "Длинный цикл сделки: лиды остывали между созвонами, договорённости забывались. Разборы Zoom-встреч и авто-напоминания сократили паузы между касаниями с недели до двух дней.",
    metrics: [
      { label: "Конверсия заявки во встречу", before: "31%", after: "47%" },
      { label: "Цикл сделки", before: "24 дня", after: "16 дней" },
      { label: "Проектов в месяц", before: "3", after: "5" },
    ],
    result: "+2 проекта в месяц — подписка окупилась в 5 раз",
  },
];

var TESTIMONIALS = [
  { quote: "Раньше я слушал 3–4 звонка в неделю выборочно. Теперь вижу разбор каждого утром за кофе — и сразу знаю, с кем из менеджеров говорить и о чём.", name: "Ерлан", role: "Руководитель отдела продаж, офисная техника · Алматы" },
  { quote: "Подсказка на «я подумаю» реально спасает. Раньше терялась, теперь на экране готовый ответ — клиент даже не замечает паузы.", name: "Алия", role: "Менеджер по продажам · Алматы" },
  { quote: "CRM наконец-то заполняется сама. Менеджеры перестали «забывать» вносить звонки, а я перестал за это воевать.", name: "Данияр", role: "Коммерческий директор, стройматериалы · Астана" },
];

var PLANS = [
  { name: "Старт", price: "29 900", per: "₸ / место / мес", custom: false, popular: false, features: ["AI-разбор до 100 звонков/мес", "Мини-CRM: клиенты, сделки, задачи", "DISC-психотип клиентов", "Дашборд менеджера"] },
  { name: "Команда", price: "59 900", per: "₸ / место / мес", custom: false, popular: true, features: ["Всё из «Старт», разборы — безлимит", "Live-подсказки во время звонка (~2 с)", "Оверлей поверх Zoom / WhatsApp / телефонии", "AI-тренажёр: обучение новичков на диалогах", "База знаний: AI отвечает вашими ценами", "Follow-up в WhatsApp одним кликом", "Дашборд руководителя и рейтинг менеджеров"] },
  { name: "Бизнес", price: "Custom", per: "по запросу", custom: true, popular: false, features: ["Всё из «Команда»", "Интеграции: IP-телефония, Bitrix24/amoCRM", "Онбординг отдела под ключ", "Приоритетная поддержка и SLA", "Персональный менеджер", "Цена — под размер и задачи вашего отдела"] },
];

var FAQ = [
  { q: "Где хранятся данные наших клиентов?", a: "Данные хранятся с соблюдением Закона РК «О персональных данных и их защите» № 94-V. В отличие от зарубежных и российских сервисов, offerto построен для работы в правовом поле Казахстана." },
  { q: "Как работают live-подсказки — клиент их слышит?", a: "Нет. Подсказки появляются только на экране менеджера, беззвучно. Система слушает разговор через микрофон и реагирует на возражения и вопросы клиента за 1,5–3 секунды." },
  { q: "Работает ли это с Zoom, WhatsApp-звонками и обычным телефоном?", a: "Да. Режим «Звонок в приложении» слышит любой звонок на компьютере — Zoom, Meet, Teams, WhatsApp, IP-телефонию — через захват звука системы, а подсказки показываются в плавающем окне поверх всех программ. Для телефона на громкой связи есть режим «Микрофон»." },
  { q: "Нужно ли менять CRM или телефонию?", a: "Нет. offerto работает поверх ваших процессов: внутри уже есть мини-CRM, а интеграции с Bitrix24/amoCRM и IP-телефонией доступны на тарифе «Бизнес»." },
  { q: "Сколько времени занимает запуск?", a: "10–15 минут: регистрация, загрузка прайса и скрипта — и можно звонить. Никакого внедрения на месяцы, как с классическими CRM-проектами." },
  { q: "Нужна ли карта для пробного периода?", a: "Нет. 3 дня полного доступа без карты и без автосписаний." },
];

// ---- Рендер ----
function el(html) { var t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; }
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function fmt(n) { return new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(n); }

function fill(id, html) { var n = document.getElementById(id); if (n) n.innerHTML = html; }

fill("techRow", TECH.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join(""));

fill("metricsGrid", METRICS.map(function (m) {
  return '<div class="metric reveal"><div class="num">' + esc(m.value) + '</div><p>' + esc(m.label) + "</p></div>";
}).join(""));

fill("problemGrid", PROBLEMS.map(function (p) {
  return '<div class="problem-card reveal"><div class="problem-icon">' + p.icon + '</div><div class="p-stat">' + esc(p.stat) + '</div><p>' + esc(p.text) + "</p></div>";
}).join(""));

fill("featureGrid", FEATURES.map(function (f) {
  return '<div class="feature-card reveal"><div class="feature-icon">' + f.icon + '</div><h3>' + esc(f.title) + '</h3><p>' + esc(f.text) + "</p></div>";
}).join(""));

fill("trainChips", TRAIN_CHIPS.map(function (c) {
  return '<div class="chip"><div class="cv">' + esc(c.v) + '</div><div class="cl">' + esc(c.l) + "</div></div>";
}).join(""));

fill("stepsGrid", STEPS.map(function (s, i) {
  return '<div class="step-card reveal"><div class="step-num">' + (i + 1) + '</div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + "</p></div>";
}).join(""));

fill("casesGrid", CASES.map(function (c) {
  var rows = c.metrics.map(function (m) {
    return '<div class="case-metric"><span>' + esc(m.label) + '</span><span class="cm-val"><span class="cm-before">' + esc(m.before) + '</span> → <span class="cm-after">' + esc(m.after) + "</span></span></div>";
  }).join("");
  return '<div class="case-card reveal"><div class="case-head"><div class="who">' + esc(c.company) + '</div><div class="ind">' + esc(c.industry) + '</div><div class="team">' + esc(c.team) + '</div></div><div class="case-body"><p>' + esc(c.story) + '</p><div class="case-metrics">' + rows + '</div><div class="case-verdict">📈 ' + esc(c.result) + "</div></div></div>";
}).join(""));

fill("testiGrid", TESTIMONIALS.map(function (t) {
  return '<figure class="testi-card reveal"><span class="wave" style="color:var(--gold-500)"><i></i><i></i><i></i><i></i></span><blockquote>«' + esc(t.quote) + '»</blockquote><figcaption><div class="testi-name">' + esc(t.name) + '</div><div class="testi-role">' + esc(t.role) + "</div></figcaption></figure>";
}).join(""));

fill("pricingGrid", PLANS.map(function (p) {
  var pop = p.popular ? '<span class="plan-pop">Популярный</span>' : "";
  var lis = p.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("");
  var btn = p.custom
    ? '<a href="mailto:' + LEAD_EMAIL + '?subject=' + encodeURIComponent("offerto — тариф Бизнес") + '" class="btn btn-outline btn-full">Получить предложение</a>'
    : '<a href="#lead" class="btn ' + (p.popular ? "btn-primary" : "btn-outline") + ' btn-full">Оставить заявку</a>';
  return '<div class="plan reveal ' + (p.popular ? "popular" : "") + '">' + pop + '<h3>' + esc(p.name) + '</h3><div class="plan-price"><span class="amt">' + esc(p.price) + '</span><span class="per">' + esc(p.per) + '</span></div><ul>' + lis + "</ul>" + btn + "</div>";
}).join(""));

fill("faqList", FAQ.map(function (f) {
  return "<details class=\"reveal\"><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
}).join(""));

// ---- ROI-калькулятор ----
var PRICE_PER_SEAT = 59900;
function calcRoi() {
  var managers = +document.getElementById("managers").value;
  var callsPerDay = +document.getElementById("callsPerDay").value;
  var avgCheck = +document.getElementById("avgCheck").value;
  var conversion = +document.getElementById("conversion").value;

  var callsPerMonth = managers * callsPerDay * 22;
  var dealsNow = Math.round(callsPerMonth * (conversion / 100));
  var recoverable = Math.max(1, Math.round(callsPerMonth * 0.44 * (conversion / 100) * 0.25));
  var extraRevenue = recoverable * avgCheck;
  var cost = managers * PRICE_PER_SEAT;
  var roi = Math.round(extraRevenue / cost);

  document.getElementById("v_managers").textContent = managers + " чел.";
  document.getElementById("v_calls").textContent = callsPerDay + " зв.";
  document.getElementById("v_check").textContent = fmt(avgCheck) + " ₸";
  document.getElementById("v_conv").textContent = conversion + " %";

  document.getElementById("r_recover").textContent = fmt(recoverable);
  document.getElementById("r_revenue").textContent = fmt(extraRevenue);
  document.getElementById("r_seats").textContent = managers;
  document.getElementById("r_cost").textContent = fmt(cost) + " ₸/мес";
  document.getElementById("r_roi").textContent = fmt(roi);
  document.getElementById("r_now").textContent = dealsNow;
}
["managers", "callsPerDay", "avgCheck", "conversion"].forEach(function (id) {
  document.getElementById(id).addEventListener("input", calcRoi);
});
calcRoi();

// ---- Форма заявки (mailto) ----
document.getElementById("leadForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("lf_name").value.trim();
  var company = document.getElementById("lf_company").value.trim();
  var contact = document.getElementById("lf_contact").value.trim();
  var message = document.getElementById("lf_message").value.trim();
  if (!name || !contact) return;
  var subject = "offerto — заявка от " + name + (company ? " (" + company + ")" : "");
  var body = ["Имя: " + name, "Компания: " + (company || "—"), "Контакт: " + contact, "", message || "(без комментария)"].join("\n");
  window.location.href = "mailto:" + LEAD_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  document.getElementById("leadForm").hidden = true;
  document.getElementById("leadDone").hidden = false;
});

// ---- Reveal при скролле ----
if ("IntersectionObserver" in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (n) { io.observe(n); });
} else {
  document.querySelectorAll(".reveal").forEach(function (n) { n.classList.add("in"); });
}
