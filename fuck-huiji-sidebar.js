// ==UserScript==
// @name               Fuck Huiji Sidebar
// @description        Remove sidebar from *.huijiwiki.com.
// @description:zh-CN  移除 *.huijiwiki.com 的侧边栏。
// @namespace          CantKeepUpIsTheEgoOverLoaded
// @version            1.0.0
// @match              https://*.huijiwiki.com/*
// @license            MIT
// @supportURL         https://github.com/CantKeepUpIsTheEgoOverloaded/fuck-huiji-sidebar/issues
// ==/UserScript==

(function () {
    "use strict";

    // Source - https://stackoverflow.com/a/61511955
    // Posted by Yong Wang, modified by community. See post 'Timeline' for change history
    // Retrieved 2026-12-01, License - CC BY-SA 4.0
    function waitForElement(selector) {
        return new Promise((resolve) => {
            if (document.querySelector(selector)) {
                return resolve(document.querySelector(selector));
            }

            const observer = new MutationObserver((mutations) => {
                if (document.querySelector(selector)) {
                    observer.disconnect();
                    resolve(document.querySelector(selector));
                }
            });

            // If you get "parameter 1 is not of type 'Node'" error, see https://stackoverflow.com/a/77855838/492336
            observer.observe(document.body, {
                childList: true,
                subtree: true,
            });
        });
    }

    waitForElement(".n-drawer-container").then((element) => {
        element.remove();
    });
    waitForElement(".skin-panel-switch").then((element) => {
        element.remove();
    });
    waitForElement("#wrapper").then((element) => {
        element.style.setProperty("padding-left", 0);

        var dummySidebar = document.createElement("div");
        dummySidebar.classList.add("drawer-left-container");
        dummySidebar.style.position = "fixed";
        dummySidebar.style.zIndex = "-1";
        dummySidebar.style.width = "250px";
        dummySidebar.style.height = "100%";
        element.appendChild(dummySidebar);
    });
    waitForElement(".skin-subnav").then((element) => {
        element.style.setProperty("left", 0);
    });
})();
