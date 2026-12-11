/* The hero example: tap a skill you know, it appears on the resume line with the green change mark, and the job match goes up.
   Once, a moment after the page opens, the example taps "Power BI" by itself to show the idea; it never does it again,
   and never when the visitor prefers reduced motion or has already tapped something. */
(function () {
  "use strict";
  var BASE = 44;
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var scoreEl = document.getElementById("score");
  var bar = document.getElementById("bar");
  if (!chips.length || !scoreEl || !bar) return;

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var shown = BASE;
  var touched = false;
  var timer = null;

  function target() {
    return chips.reduce(function (sum, chip) {
      return sum + (chip.getAttribute("aria-pressed") === "true" ? Number(chip.dataset.gain || 0) : 0);
    }, BASE);
  }

  function count(to) {
    if (timer) window.clearInterval(timer);
    if (reduce) {
      shown = to;
      scoreEl.textContent = String(to);
      return;
    }
    timer = window.setInterval(function () {
      if (shown === to) {
        window.clearInterval(timer);
        timer = null;
        return;
      }
      shown += shown < to ? 1 : -1;
      scoreEl.textContent = String(shown);
    }, 28);
  }

  function render() {
    chips.forEach(function (chip) {
      var on = chip.getAttribute("aria-pressed") === "true";
      var add = document.querySelector('.add[data-skill="' + chip.dataset.skill + '"]');
      if (add) add.hidden = !on;
    });
    document.querySelectorAll(".p-line[data-line]").forEach(function (line) {
      var changed = Array.prototype.some.call(line.querySelectorAll(".add"), function (add) { return !add.hidden; });
      line.classList.toggle("changed", changed);
    });
    var to = target();
    bar.style.width = to + "%";
    count(to);
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      touched = true;
      chip.setAttribute("aria-pressed", chip.getAttribute("aria-pressed") === "true" ? "false" : "true");
      render();
    });
  });

  if (!reduce) {
    window.setTimeout(function () {
      if (touched) return;
      var first = chips[0];
      first.setAttribute("aria-pressed", "true");
      render();
    }, 1600);
  }
})();
