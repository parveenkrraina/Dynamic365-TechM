(function () {
  "use strict";

  var progress = document.querySelector(".reading-progress span");
  var backToTop = document.createElement("button");
  backToTop.className = "back-to-top";
  backToTop.type = "button";
  backToTop.setAttribute("aria-label", "Back to top");
  backToTop.textContent = "↑";
  document.body.appendChild(backToTop);

  function updateScrollUi() {
    var top = window.scrollY || document.documentElement.scrollTop;
    var height = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) {
      progress.style.width = (height > 0 ? Math.min(100, top / height * 100) : 100) + "%";
    }
    backToTop.classList.toggle("visible", top > 480);
  }

  window.addEventListener("scroll", updateScrollUi, { passive: true });
  updateScrollUi();
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  var menuToggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".site-nav");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var article = document.querySelector(".page-content");
  var toc = document.querySelector(".table-of-contents");
  var tocNav = toc ? toc.querySelector("nav") : null;
  if (article && toc && tocNav) {
    var headings = Array.prototype.slice.call(article.querySelectorAll("h2, h3"));
    var visibleHeadings = headings.filter(function (heading) {
      return heading.textContent.trim() !== "On this page";
    });

    visibleHeadings.forEach(function (heading, index) {
      if (!heading.id) {
        heading.id = "section-" + (index + 1);
      }
      var link = document.createElement("a");
      link.href = "#" + heading.id;
      link.textContent = heading.textContent;
      if (heading.tagName === "H3") {
        link.style.paddingLeft = "10px";
      }
      tocNav.appendChild(link);
    });

    if (visibleHeadings.length) {
      toc.hidden = false;
      var tocLinks = tocNav.querySelectorAll("a");
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            tocLinks.forEach(function (link) {
              link.classList.toggle("active", link.hash === "#" + entry.target.id);
            });
          }
        });
      }, { rootMargin: "-20% 0px -70% 0px" });
      visibleHeadings.forEach(function (heading) { observer.observe(heading); });
    }
  }

  document.querySelectorAll(".page-shell pre").forEach(function (pre) {
    var button = document.createElement("button");
    button.className = "copy-code";
    button.type = "button";
    button.textContent = "Copy";
    button.addEventListener("click", function () {
      var code = pre.querySelector("code");
      navigator.clipboard.writeText(code ? code.textContent : pre.textContent).then(function () {
        button.textContent = "Copied";
        window.setTimeout(function () { button.textContent = "Copy"; }, 1400);
      });
    });
    pre.appendChild(button);
  });

  var labHeading = Array.prototype.slice.call(document.querySelectorAll("h2")).find(function (heading) {
    return heading.textContent.trim() === "Lab navigation";
  });
  var labTable = labHeading ? labHeading.nextElementSibling : null;

  if (labHeading && labTable && labTable.tagName === "TABLE") {
    var rows = Array.prototype.slice.call(labTable.querySelectorAll("tbody tr"));
    var cards = document.createElement("div");
    cards.className = "lab-card-grid";

    rows.forEach(function (row, index) {
      var cells = row.querySelectorAll("td");
      if (!cells.length) return;
      var link = cells[0].querySelector("a");
      var card = document.createElement("article");
      card.className = "lab-card";
      card.dataset.search = row.textContent.toLowerCase();

      var number = document.createElement("span");
      number.className = "lab-card-number";
      number.textContent = String(index + 1);

      var title = document.createElement("h3");
      var cardLink = document.createElement("a");
      cardLink.href = link ? link.getAttribute("href") : "#";
      cardLink.textContent = link ? link.textContent.replace(/^Lab \d+\s+—\s*/, "") : "Lab";
      title.appendChild(cardLink);

      var description = document.createElement("p");
      description.textContent = cells[1] ? cells[1].textContent : "";

      var duration = document.createElement("span");
      duration.className = "lab-card-duration";
      duration.textContent = cells[2] ? cells[2].textContent : "";

      card.append(number, title, description, duration);
      cards.appendChild(card);
    });

    var search = document.createElement("input");
    search.className = "lab-search";
    search.type = "search";
    search.placeholder = "Search labs by topic or technology";
    search.setAttribute("aria-label", "Search labs");

    var count = document.createElement("div");
    count.className = "lab-count";
    count.textContent = cards.children.length + " labs";

    search.addEventListener("input", function () {
      var term = search.value.trim().toLowerCase();
      var visible = 0;
      cards.querySelectorAll(".lab-card").forEach(function (card) {
        var show = card.dataset.search.indexOf(term) !== -1;
        card.hidden = !show;
        if (show) visible += 1;
      });
      count.textContent = visible + (visible === 1 ? " lab" : " labs");
    });

    labTable.hidden = true;
    labTable.insertAdjacentElement("afterend", count);
    count.insertAdjacentElement("afterend", cards);
    labTable.insertAdjacentElement("beforebegin", search);
  }
})();
