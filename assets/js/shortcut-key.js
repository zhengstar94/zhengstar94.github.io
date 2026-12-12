// Show the platform-appropriate search shortcut hint (the icon stays untouched)
document.addEventListener("readystatechange", function () {
  if (document.readyState === "interactive") {
    var platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    var kbd = document.querySelector("#search-toggle .search-kbd");
    if (kbd) {
      kbd.textContent = /mac|iphone|ipad/i.test(platform) ? "\u2318K" : "Ctrl K";
    }
  }
});
