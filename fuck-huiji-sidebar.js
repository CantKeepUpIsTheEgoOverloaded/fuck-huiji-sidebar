// ==UserScript==
// @name         Fuck Huiji Sidebar
// @namespace    http://tampermonkey.net/
// @version      2026-12-04-2
// @description  remove sidebar from *.huijiwiki.com
// @author       CantKeepUpIsTheEgoOverloaded
// @match        https://*.huijiwiki.com/*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        none
// @license      MIT
// @downloadURL  https://update.greasyfork.org/scripts/608558/Fuck%20Huiji%20Sidebar.user.js
// @updateURL    https://update.greasyfork.org/scripts/608558/Fuck%20Huiji%20Sidebar.meta.js
// ==/UserScript==

(function() {
    'use strict';

    // Source - https://stackoverflow.com/a/61511955
    // Posted by Yong Wang, modified by community. See post 'Timeline' for change history
    // Retrieved 2026-12-01, License - CC BY-SA 4.0
    function waitForElm(selector) {
        return new Promise(resolve => {
            if (document.querySelector(selector)) {
                return resolve(document.querySelector(selector));
            }

            const observer = new MutationObserver(mutations => {
                if (document.querySelector(selector)) {
                    observer.disconnect();
                    resolve(document.querySelector(selector));
                }
            });

            // If you get "parameter 1 is not of type 'Node'" error, see https://stackoverflow.com/a/77855838/492336
            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
        });
    }

    waitForElm('.n-drawer-container').then((element) => {
        element.remove();
    });
    waitForElm('.skin-panel-switch').then((element) => {
        element.remove();
    });
    waitForElm('#wrapper').then((element) => {
        element.style.setProperty('padding-left', 0);

        var dummySidebar = document.createElement("div");
        dummySidebar.classList.add("drawer-left-container")
        dummySidebar.style.position = "fixed";
        dummySidebar.style.zIndex = "-1";
        dummySidebar.style.width = "250px";
        dummySidebar.style.height = "100%";
        element.appendChild(dummySidebar);
    });
    waitForElm('.skin-subnav').then((element) => {
        element.style.setProperty('left', 0);
    });
})();
