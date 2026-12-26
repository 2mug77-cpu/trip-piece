/* 여행 한 조각 · Trip Piece — 가이드 국가 필터 (의존성 없음) */
(function () {
  "use strict";

  var bar = document.querySelector("[data-filter-bar]");
  if (!bar) return;

  var buttons = Array.prototype.slice.call(bar.querySelectorAll("[data-filter]"));
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-country]"));
  var countEl = document.querySelector("[data-filter-count]");
  var total = items.length;

  function apply(filter) {
    var shown = 0;

    buttons.forEach(function (btn) {
      var on = btn.getAttribute("data-filter") === filter;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    items.forEach(function (item) {
      var match = filter === "all" || item.getAttribute("data-country") === filter;
      item.hidden = !match;
      if (match) shown += 1;
    });

    if (countEl) {
      countEl.textContent = filter === "all"
        ? "전체 " + total + "편의 가이드"
        : "선택한 국가 " + shown + "편";
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      apply(btn.getAttribute("data-filter"));
    });
  });

  /* URL 에 ?country=japan 이 있으면 해당 필터로 시작 */
  var params = new URLSearchParams(window.location.search);
  var initial = params.get("country");
  var allowed = buttons.map(function (b) { return b.getAttribute("data-filter"); });
  apply(initial && allowed.indexOf(initial) !== -1 ? initial : "all");
})();
