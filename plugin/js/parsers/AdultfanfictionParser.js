"use strict";

parserFactory.registerRule(
    (url) => AdultfanfictionParser.isAdultFanFiction(url) * 0.9,
    () => new AdultfanfictionParser()
);

class AdultfanfictionParser extends Parser {
    constructor() {
        super();
    }

    static isAdultFanFiction(url) {
        return (util.extractHostName(url).indexOf(".adult-fanfiction.org") != -1);
    }

    async getChapterUrls(dom) {
        let legacyMenu = dom.querySelector("ul#dropdown1");
        if (legacyMenu != null) {
            return util.hyperlinksToChapterList(legacyMenu);
        }

        let storyUrl = new URL(dom.baseURI);
        if (!storyUrl.searchParams.has("no")) {
            return [];
        }
        storyUrl.hash = "";

        let menu = dom.querySelector("select.chapter-select");
        let chapters = [];
        for (let option of menu?.options ?? []) {
            if (option.disabled || !/^[1-9]\d*$/.test(option.value)) {
                continue;
            }
            let chapterUrl = new URL(storyUrl);
            chapterUrl.searchParams.set("chapter", option.value);
            let label = `Chapter ${option.value}`;
            let title = option.textContent.trim() || label;
            chapters.push({
                sourceUrl: chapterUrl.href,
                title: title === `${label} - ${label}` ? label : title
            });
        }
        if (chapters.length === 0 && this.findContent(dom) != null) {
            chapters.push({
                sourceUrl: storyUrl.href,
                title: this.findChapterTitle(dom)?.textContent.trim() || this.extractTitle(dom)
            });
        }
        return chapters;
    }

    findContent(dom) {
        return dom.querySelector(".chapter-content-card .chapter-body")
            ?? dom.querySelector("#contentdata");
    }

    extractTitleImpl(dom) {
        return dom.querySelector(".story-header-left h1") ?? dom.querySelector("h4");
    }

    extractAuthor(dom) {
        return dom.querySelector(".story-header-author a")?.textContent.trim()
            || super.extractAuthor(dom);
    }

    findChapterTitle(dom) {
        return dom.querySelector(".chapter-content-card .chapter-title");
    }

    removeUnwantedElementsFromContentElement(element) {
        util.removeChildElementsMatchingSelector(element, "ul#dropdown1, a.dropdown-trigger, ul.pagination");
        super.removeUnwantedElementsFromContentElement(element);
        // EPUB 2 requires a block container for line breaks directly under the chapter body.
        if (element.querySelector(":scope > br")) {
            util.wrapInnerContentInTag(element, "div");
        }
    }
}
