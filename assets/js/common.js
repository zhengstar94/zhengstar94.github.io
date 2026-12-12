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
