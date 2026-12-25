/* Royal Nail Salon — small progressive enhancements. The page works without JS. */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  /* ---- Mobile nav ---- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- Open-now status, computed in the salon's time zone (America/Denver) ----
     Hours come from the data-hours attribute on <body>: JSON keyed 0 (Sun) – 6 (Sat),
     each value ["HH:MM","HH:MM"] or null when closed. */
  var hours = null;
  try { hours = JSON.parse(document.body.getAttribute("data-hours") || "null"); } catch (e) { hours = null; }

  function denverNow() {
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Denver", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date());
    var map = {};
    parts.forEach(function (p) { map[p.type] = p.value; });
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { day: days[map.weekday], mins: parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10) };
  }
  function toMins(s) { var p = s.split(":"); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }
  function fmt(s) {
    var p = s.split(":"), h = parseInt(p[0], 10), m = p[1];
    var ap = h >= 12 ? "pm" : "am";
    h = h % 12 || 12;
    return h + (m === "00" ? "" : ":" + m) + " " + ap;
  }
  var dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  if (hours && window.Intl) {
    try {
      var now = denverNow();
      var today = hours[now.day];
      var text, state;
      if (today && now.mins >= toMins(today[0]) && now.mins < toMins(today[1])) {
        state = "is-open";
        text = "Open now · until " + fmt(today[1]);
      } else if (today && now.mins < toMins(today[0])) {
        state = "is-closed";
        text = "Opens today at " + fmt(today[0]);
      } else {
        state = "is-closed";
        text = "Closed now";
        for (var i = 1; i <= 7; i++) {
          var d = (now.day + i) % 7;
          if (hours[d]) {
            text = "Closed · opens " + (i === 1 ? "tomorrow" : dayNames[d]) + " at " + fmt(hours[d][0]);
            break;
          }
        }
      }
      document.querySelectorAll("[data-open-status]").forEach(function (el) {
        el.innerHTML = '<span class="open-dot ' + state + '"></span>' + text;
      });
      var row = document.querySelector('.hours tr[data-day="' + now.day + '"]');
      if (row) row.classList.add("is-today");
    } catch (e) { /* leave the static fallback text in place */ }
  }

  /* ---- Hero video: only on capable connections, never with reduced motion ---- */
  var video = document.querySelector(".hero-media video");
  var vToggle = document.querySelector(".video-toggle");
  if (video) {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var conn = navigator.connection || {};
    var saveData = conn.saveData || /2g/.test(conn.effectiveType || "");
    if (!reduce && !saveData) {
      var src = video.getAttribute("data-src");
      if (src) {
        video.src = src;
        video.addEventListener("playing", function () {
          video.classList.add("is-playing");
          if (vToggle) vToggle.hidden = false;
        }, { once: true });
        video.addEventListener("error", function () { video.remove(); });
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
      }
      if (vToggle) {
        vToggle.addEventListener("click", function () {
          if (video.paused) { video.play(); vToggle.setAttribute("aria-label", "Pause background video"); vToggle.setAttribute("aria-pressed", "false"); }
          else { video.pause(); vToggle.setAttribute("aria-label", "Play background video"); vToggle.setAttribute("aria-pressed", "true"); }
        });
      }
    }
  }

  /* ---- Gallery lightbox ---- */
  var box = document.getElementById("lightbox");
  if (box && box.showModal) {
    var boxImg = box.querySelector("img");
    var boxCap = box.querySelector("p");
    document.querySelectorAll(".gallery button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var img = btn.querySelector("img");
        boxImg.src = img.currentSrc || img.src;
        boxImg.alt = img.alt;
        boxCap.textContent = img.alt;
        box.showModal();
      });
    });
    box.addEventListener("click", function (e) {
      if (e.target === box || e.target.closest(".lightbox-close")) box.close();
    });
  }

  /* ---- Scroll reveal ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---- Current year ---- */
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
})();
