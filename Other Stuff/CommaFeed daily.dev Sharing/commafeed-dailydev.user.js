// ==UserScript==
// @name         CommaFeed -> daily.dev share button
// @namespace    https://github.com/Athou/commafeed
// @version      1.0.0
// @description  Adds a daily.dev share button to expanded entries in CommaFeed.
// @match        https://www.commafeed.com/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

// Change the @match line above to your CommaFeed address, for example:
// @match        https://feeds.example.com/*
//
// This uses CommaFeed's DOM, so a future CommaFeed update may require a fix.
// It makes no changes to the CommaFeed application itself.

(() => {
    "use strict";

    if (window.__commafeedDailyDevShare) return;
    window.__commafeedDailyDevShare = true;

    const STYLE_ID = "cf-dailydev-share-style";
    const MARKER = "data-cf-dailydev-share";
    const ICON =
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false"><path d="M18.29 5.706a1.405 1.405 0 0 0-1.987 0L4.716 17.296l1.324-2.65-2.65-2.649 3.312-3.311 2.65 2.65 1.986-1.988-3.642-3.642a1.405 1.405 0 0 0-1.987 0L.411 11.004a1.404 1.404 0 0 0 0 1.987l4.305 4.304.993.993a1.405 1.405 0 0 0 1.987 0L19.285 6.7l-.993-.994Zm-.332 3.647 2.65 2.65-4.306 4.305a1.404 1.404 0 1 0 1.986 1.986l5.299-5.298a1.404 1.404 0 0 0 0-1.987l-4.305-4.304-1.324 2.648Z"/></svg>';

    function ensureStyles() {
        if (document.getElementById(STYLE_ID)) return;

        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = `
            .cf-dailydev-share {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 0.5rem;
                box-sizing: border-box;
                width: 1.75rem;
                height: 1.75rem;
                padding: 0;
                border-radius: var(--mantine-radius-default, 0.5rem);
                color: #ce3df3;
                background-color: transparent;
                font-family: inherit;
                font-size: 0.75rem;
                font-weight: 600;
                line-height: 1;
                white-space: nowrap;
                text-decoration: none;
                transition: background-color 150ms ease;
            }
            .cf-dailydev-share:hover {
                color: #ce3df3;
                background-color: rgba(206, 61, 243, 0.12);
                text-decoration: none;
            }
            .cf-dailydev-share:focus-visible {
                outline: 2px solid #ce3df3;
                outline-offset: 2px;
            }
            .cf-dailydev-share-label {
                display: none;
            }
            @media (min-width: 88em) {
                .cf-dailydev-share {
                    width: auto;
                    height: 1.875rem;
                    padding: 0 0.75rem;
                    border-radius: var(--mantine-radius-sm, 0.25rem);
                }
                .cf-dailydev-share-label {
                    display: inline;
                }
            }
        `;
        document.head.appendChild(style);
    }

    function dailyDevUrl(article) {
        const link = article.querySelector(":scope > a[href]");
        if (!link) return null;

        try {
            const url = new URL(link.getAttribute("href"), document.baseURI);
            if (url.protocol !== "http:" && url.protocol !== "https:") return null;
            return `https://daily.dev/${url.href}`;
        } catch {
            return null;
        }
    }

    function addButton(footer) {
        const removeExisting = () => footer.querySelector(`[${MARKER}]`)?.remove();
        const article = footer.closest("article");
        const group = footer.firstElementChild;
        if (!article || !group) return;

        const shareUrl = dailyDevUrl(article);
        if (!shareUrl) {
            removeExisting();
            return;
        }

        const existing = footer.querySelector(`[${MARKER}] a`);
        if (existing) {
            if (existing.getAttribute("href") !== shareUrl) {
                existing.setAttribute("href", shareUrl);
            }
            return;
        }

        const wrapper = document.createElement("div");
        wrapper.className = "cf-action-button";
        wrapper.setAttribute(MARKER, "");

        const link = document.createElement("a");
        link.className = "cf-dailydev-share";
        link.setAttribute("href", shareUrl);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.title = "Share to daily.dev";
        link.setAttribute("aria-label", "Share to daily.dev");
        link.innerHTML = `${ICON}<span class="cf-dailydev-share-label">daily.dev</span>`;

        wrapper.appendChild(link);
        group.appendChild(wrapper);
    }

    function scan(root) {
        if (root.nodeType === Node.ELEMENT_NODE && root.matches(".cf-footer")) {
            addButton(root);
        }
        if (typeof root.querySelectorAll === "function") {
            root.querySelectorAll(".cf-footer").forEach(addButton);
        }
    }

    function start() {
        ensureStyles();
        scan(document);

        const observer = new MutationObserver(records => {
            for (const record of records) {
                const target = record.target;
                if (target.nodeType === Node.ELEMENT_NODE) {
                    const footer = target.closest(".cf-footer");
                    if (footer) addButton(footer);
                }
                for (const node of record.addedNodes) {
                    if (node.nodeType === Node.ELEMENT_NODE) scan(node);
                }
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
        });
    }

    if (document.body) {
        start();
    } else {
        document.addEventListener("DOMContentLoaded", start, { once: true });
    }
})();
