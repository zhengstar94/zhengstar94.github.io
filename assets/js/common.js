$(document).ready(function () {
  // add toggle functionality to abstract, award and bibtex buttons
  $("a.abstract").click(function () {
    $(this).parent().parent().find(".abstract.hidden").toggleClass("open");
    $(this).parent().parent().find(".award.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden.open").toggleClass("open");
  });
  $("a.award").click(function () {
    $(this).parent().parent().find(".abstract.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".award.hidden").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden.open").toggleClass("open");
  });
  $("a.bibtex").click(function () {
    $(this).parent().parent().find(".abstract.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".award.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden").toggleClass("open");
  });
  $("a").removeClass("waves-effect waves-light");

  // homepage "Copy email": <head> adds .can-copy only when the Clipboard API is usable;
  // on failure drop it so the plain mailto address shows, and select that address
  $(".copy-email").on("click", function () {
    var button = this;
    var email = button.getAttribute("data-copy-email");
    var cta = button.closest(".contact-line");
    var status = cta ? cta.querySelector("[data-copy-status]") : null;
    var setStatus = function (text) {
      if (status) status.textContent = text;
    };
    navigator.clipboard
      .writeText(email)
      .then(function () {
        // pin the current width so the shorter label does not shift the rest of the line
        button.style.minWidth = button.getBoundingClientRect().width + "px";
        button.textContent = "Copied \u2713";
        setStatus("Email address copied");
        clearTimeout(button.copyResetTimer);
        button.copyResetTimer = setTimeout(function () {
          button.textContent = "Copy email";
        }, 2000);
      })
      .catch(function () {
        document.documentElement.classList.remove("can-copy");
        var fallback = cta ? cta.querySelector(".email-fallback") : null;
        if (fallback) {
          var range = document.createRange();
          range.selectNodeContents(fallback);
          var selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
          fallback.focus();
        }
        setStatus("Copy failed, email shown");
      });
  });

  // wrap Markdown tables so wide ones scroll horizontally instead of overflowing the page
  // (on pretty_table pages bootstrap-table has already built its own scroll container)
  $("#markdown-content table")
    .not(".rouge-table")
    .filter(function () {
      return !$(this).closest("pre, .highlight, .table-wrapper, .bootstrap-table").length;
    })
    .wrap('<div class="table-wrapper"></div>');

  // bootstrap-toc
  if ($("#toc-sidebar").length) {
    // remove related publications years from the TOC
    $(".publications h2").each(function () {
      $(this).attr("data-toc-skip", "");
    });
    var navSelector = "#toc-sidebar";
    var $myNav = $(navSelector);
    var $tocScope = $("#markdown-content");
    if (!$tocScope.length) $tocScope = $(".cv");
    if (!$tocScope.length) $tocScope = $('[role="main"] .post');
    Toc.init({ $nav: $myNav, $scope: $tocScope });
    $("body").scrollspy({
      target: navSelector,
    });

    // collapsible TOC for small screens, cloned from the sidebar
    var $mobileToc = $(".mobile-toc");
    var $tocList = $myNav.children("ul").clone();
    if ($mobileToc.length && $tocList.find("a").length) {
      $tocList.find("ul").addBack().removeAttr("class");
      $tocList.find("a").removeAttr("class");
      $mobileToc.append($tocList).prop("hidden", false);
      $mobileToc.on("click", "a", function () {
        $mobileToc.prop("open", false);
      });
    }
  }

  // add css to jupyter notebooks
  const cssLink = document.createElement("link");
  cssLink.href = "../css/jupyter.css";
  cssLink.rel = "stylesheet";
  cssLink.type = "text/css";

  let jupyterTheme = determineComputedTheme();

  $(".jupyter-notebook-iframe-container iframe").each(function () {
    $(this).contents().find("head").append(cssLink);

    if (jupyterTheme == "dark") {
      $(this).bind("load", function () {
        $(this).contents().find("body").attr({
          "data-jp-theme-light": "false",
          "data-jp-theme-name": "JupyterLab Dark",
        });
      });
    }
  });
});
