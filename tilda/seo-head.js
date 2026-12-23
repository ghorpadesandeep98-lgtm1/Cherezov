
// SEO для Тильды: страница-загрузчик вставляет приложение в body, поэтому title, description,
// og и микроразметку прописываем в <head> отсюда. Добавляется в конец tilda/support.js в build.py.
(function () {
  try {
    var T = "Ольга Пегушина — бренд-стратег: брендбуки для ЖК и бизнеса";
    var D = "Бренды, в которые влюбляются с первого взгляда. Брендбуки, логотипы и нейминг для ЖК и бизнеса. 7 лет работала на стороне застройщика и знаю, что продаёт.";
    var U = "https://olgapegushina.ru/";
    var IMG = "https://cdn.jsdelivr.net/gh/ghorpadesandeep98-lgtm1/Cherezov@portfolio-site/img/v2/og-image.jpg";
    var head = document.head;
    function meta(attr, key, val) {
      var m = head.querySelector("meta[" + attr + '="' + key + '"]');
      if (!m) { m = document.createElement("meta"); m.setAttribute(attr, key); head.appendChild(m); }
      m.setAttribute("content", val);
    }
    if (location.pathname === "/" || location.pathname === "") {
      document.title = T;
      meta("name", "description", D);
      meta("property", "og:title", "Ольга Пегушина — бренд-стратег и дизайнер");
      meta("property", "og:description", "Бренды, в которые влюбляются с первого взгляда. Брендбуки, логотипы и нейминг для ЖК и бизнеса.");
      meta("property", "og:url", U);
      meta("property", "og:image", IMG);
      meta("property", "og:type", "website");
      meta("name", "twitter:card", "summary_large_image");
      var c = head.querySelector('link[rel="canonical"]');
      if (!c) { c = document.createElement("link"); c.rel = "canonical"; head.appendChild(c); }
      c.href = U;
    }
    if (!head.querySelector("script[data-op-ld]")) {
      var s = document.createElement("script");
      s.type = "application/ld+json";
      s.setAttribute("data-op-ld", "1");
      s.text = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Ольга Пегушина",
        "url": U,
        "image": IMG,
        "jobTitle": "Бренд-стратег, дизайнер брендбуков",
        "description": D,
        "knowsAbout": ["брендбук", "брендбук для ЖК", "логотип", "нейминг", "фирменный стиль",
          "коммуникационная стратегия ЖК", "брендинг девелопмента", "дизайн сайтов"],
        "knowsLanguage": "ru"
      });
      head.appendChild(s);
    }
  } catch (e) {}
})();

// Яндекс.Метрика 115363338 (аккаунт pos.720): Вебвизор, карта кликов, отказы, внешние ссылки.
// Если Тильда уже вставила этот же счётчик из настроек сайта — второй раз не ставим.
(function () {
  try {
    var ID = 115363338;
    if (window['yaCounter' + ID] || document.querySelector('script[src*="tag.js?id=' + ID + '"]')) return;
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) { return; } }
      k = e.createElement(t), a = e.getElementsByTagName(t)[0], k.async = 1, k.src = r, a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=' + ID, 'ym');
    window.ym(ID, 'init', { ssr: true, webvisor: true, clickmap: true, referrer: document.referrer, url: location.href, accurateTrackBounce: true, trackLinks: true, trackHash: false });
  } catch (e) {}
})();
