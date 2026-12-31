/* 亳州市谷实农业有限公司 · 官网交互脚本 */
(function () {
  "use strict";

  /* ---------- 顶部导航：滚动阴影 ---------- */
  var header = document.getElementById("siteHeader");
  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* ---------- 移动端菜单 ---------- */
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");
  function closeNav() {
    if (!siteNav || !navToggle) return;
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "打开菜单");
  }
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var open = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    });
    siteNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });
    document.addEventListener("click", function (e) {
      if (!siteNav.classList.contains("open")) return;
      if (!e.target.closest("#siteNav") && !e.target.closest("#navToggle")) closeNav();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---------- 滚动显现动画 ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ---------- 回到顶部 ---------- */
  var toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener(
      "scroll",
      function () {
        toTop.classList.toggle("show", window.scrollY > 480);
      },
      { passive: true }
    );
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- 产品与服务：分类筛选 ---------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var groups = document.querySelectorAll(".product-group");
  if (filterBtns.length && groups.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        groups.forEach(function (g) {
          var show = filter === "all" || g.getAttribute("data-group") === filter;
          g.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  /* ---------- 联系表单：生成邮件草稿（纯静态方案，无需后端） ---------- */
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (form.elements["name"].value || "").trim();
      var phone = (form.elements["phone"].value || "").trim();
      var topic = form.elements["topic"].value || "一般咨询";
      var message = (form.elements["message"].value || "").trim();
      var status = document.getElementById("formStatus");
      var mail = form.getAttribute("data-mail") || "XXX@XXX.com";

      var subject = "【官网留言】" + topic + " - " + name;
      var body =
        "姓名：" + name + "\n" +
        "电话：" + phone + "\n" +
        "咨询类型：" + topic + "\n\n" +
        "留言内容：\n" + message + "\n";

      var href =
        "mailto:" + mail +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      if (status) {
        status.textContent =
          "正在打开您的邮件客户端…若未弹出，请直接发送邮件至 " + mail + " 或致电联系我们。";
      }
      window.location.href = href;
    });
  }

  /* ---------- 页脚年份 ---------- */
  var yearEls = document.querySelectorAll("[data-year]");
  yearEls.forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
