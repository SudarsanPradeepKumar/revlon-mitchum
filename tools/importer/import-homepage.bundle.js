/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-video.js
  function parse(element, { document }) {
    const iframe = element.querySelector('iframe[src*="youtube"]');
    if (!iframe) return null;
    const src = iframe.getAttribute("src") || "";
    const videoIdMatch = src.match(/embed\/([a-zA-Z0-9_-]+)/);
    const videoId = videoIdMatch ? videoIdMatch[1] : "";
    const videoUrl = videoId ? `https://www.youtube.com/watch?v=${videoId}` : "";
    const title = iframe.getAttribute("title") || "";
    const cells = [
      ["Hero Video"],
      [videoUrl ? `<a href="${videoUrl}">${title || videoUrl}</a>` : ""]
    ];
    return cells;
  }

  // tools/importer/parsers/columns-promo.js
  function parse2(element, { document }) {
    var _a, _b, _c, _d, _e, _f, _g;
    const columns = element.querySelectorAll(".flex-grid__item");
    if (!columns.length) return null;
    const rows = [["Columns (promo)"]];
    for (const col of columns) {
      const img = col.querySelector('.promo-grid__bg img:not(.mobile-hidden):not([class*="mobile"])');
      const desktopImg = col.querySelector('.promo-grid__bg img.mobile-hidden, .promo-grid__bg img:not([class*="mobile"])');
      const imgSrc = ((_a = desktopImg || img) == null ? void 0 : _a.getAttribute("src")) || "";
      const imgAlt = ((_b = desktopImg || img) == null ? void 0 : _b.getAttribute("alt")) || "";
      const eyebrow = ((_d = (_c = col.querySelector(".subheading")) == null ? void 0 : _c.textContent) == null ? void 0 : _d.trim()) || "";
      const heading = ((_f = (_e = col.querySelector("h2")) == null ? void 0 : _e.textContent) == null ? void 0 : _f.trim()) || "";
      const cta = col.querySelector("a.btn");
      const ctaText = ((_g = cta == null ? void 0 : cta.textContent) == null ? void 0 : _g.trim()) || "";
      const ctaHref = (cta == null ? void 0 : cta.getAttribute("href")) || "";
      let cellContent = "";
      if (imgSrc) cellContent += `<img src="${imgSrc}" alt="${imgAlt}">`;
      if (eyebrow) cellContent += `<p><em>${eyebrow}</em></p>`;
      if (heading) cellContent += `<h2>${heading}</h2>`;
      if (ctaHref) cellContent += `<p><a href="${ctaHref}">${ctaText}</a></p>`;
      rows.push([cellContent]);
    }
    return rows;
  }

  // tools/importer/parsers/cards-product.js
  function parse3(element, { document }) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const sectionTitle = ((_b = (_a = element.querySelector(".section-header__title")) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim()) || "";
    const products = element.querySelectorAll(".grid-product");
    if (!products.length) return null;
    const rows = [["Cards (product)"]];
    for (const product of products) {
      const link = product.querySelector("a.grid-product__link");
      const href = (link == null ? void 0 : link.getAttribute("href")) || "";
      const img = product.querySelector(".grid-product__image");
      const imgSrc = (img == null ? void 0 : img.getAttribute("src")) || "";
      const imgAlt = (img == null ? void 0 : img.getAttribute("alt")) || "";
      const collection = ((_d = (_c = product.querySelector(".grid-product__primary_pdp_collection")) == null ? void 0 : _c.textContent) == null ? void 0 : _d.trim()) || "";
      const gender = ((_f = (_e = product.querySelector(".grid-product__product-gender")) == null ? void 0 : _e.textContent) == null ? void 0 : _f.trim()) || "";
      const title = ((_h = (_g = product.querySelector(".grid-product__title")) == null ? void 0 : _g.textContent) == null ? void 0 : _h.trim()) || "";
      const imageCell = imgSrc ? `<img src="${imgSrc}" alt="${imgAlt}">` : "";
      let textCell = "";
      if (collection) textCell += `<p>${collection}</p>`;
      if (gender) textCell += `<p>${gender}</p>`;
      if (title && href) textCell += `<p><a href="${href}">${title}</a></p>`;
      else if (title) textCell += `<p>${title}</p>`;
      rows.push([imageCell, textCell]);
    }
    return { sectionTitle, rows };
  }

  // tools/importer/parsers/cards-logo.js
  function parse4(element, { document }) {
    var _a, _b;
    const sectionTitle = ((_b = (_a = element.querySelector(".section-header__title")) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim()) || "";
    const logos = element.querySelectorAll(".logo-bar__item");
    if (!logos.length) return null;
    const rows = [["Cards (logo)"]];
    for (const logo of logos) {
      const link = logo.querySelector("a.logo-bar__link");
      const href = (link == null ? void 0 : link.getAttribute("href")) || "";
      const img = logo.querySelector("img");
      const imgSrc = (img == null ? void 0 : img.getAttribute("src")) || "";
      const imgAlt = (img == null ? void 0 : img.getAttribute("alt")) || "";
      const imageCell = imgSrc ? `<img src="${imgSrc}" alt="${imgAlt}">` : "";
      const linkCell = href ? `<a href="${href}">${imgAlt || href}</a>` : "";
      rows.push([imageCell, linkCell]);
    }
    return { sectionTitle, rows };
  }

  // tools/importer/transformers/cleanup.js
  function transform(hookName, element, payload) {
    var _a;
    if (hookName !== "beforeTransform") return;
    const { document } = payload;
    const selectorsToRemove = [
      "#NavDrawer",
      "#CartDrawer",
      ".drawer",
      ".skip-link",
      ".site-header__search-container",
      "predictive-search",
      ".shopify-section-group-header-group",
      ".shopify-section-group-footer-group",
      "#SiteHeader",
      "#HeaderWrapper",
      ".header-sticky-wrapper",
      ".toolbar",
      ".site-header__desktop-nav",
      "#StickyHeaderWrap",
      "#PageContainer > .transition-body > .shopify-section-group-header-group",
      "#PageContainer > .transition-body > .shopify-section-group-footer-group",
      "footer",
      ".site-footer",
      ".footer-promotions",
      ".mobile-nav",
      ".disclosure-list",
      ".multi-selectors",
      ".video-wrapper--modal",
      "script",
      "style",
      "noscript"
    ];
    for (const selector of selectorsToRemove) {
      const elements = element.querySelectorAll(selector);
      for (const el of elements) {
        el.remove();
      }
    }
    const main = element.querySelector("#MainContent");
    if (main) {
      let sibling = (_a = main.parentElement) == null ? void 0 : _a.firstElementChild;
      while (sibling && sibling !== main && !main.contains(sibling)) {
        const next = sibling.nextElementSibling;
        sibling.remove();
        sibling = next;
      }
      let afterMain = main.nextElementSibling;
      while (afterMain) {
        const next = afterMain.nextElementSibling;
        afterMain.remove();
        afterMain = next;
      }
    }
  }

  // tools/importer/transformers/sections.js
  function transform2(hookName, element, payload) {
    if (hookName !== "afterTransform") return;
    const { document } = payload;
    const main = element.querySelector("#MainContent");
    if (!main) return;
    const sectionDivs = main.querySelectorAll(":scope > .shopify-section");
    for (const section of sectionDivs) {
      const hr = document.createElement("hr");
      section.before(hr);
    }
  }

  // tools/importer/import-homepage.js
  var parsers = {
    "hero-video": parse,
    "columns-promo": parse2,
    "cards-product": parse3,
    "cards-logo": parse4
  };
  var transformers = [
    transform,
    transform2
  ];
  var PAGE_TEMPLATE = {
    name: "homepage",
    path: "/index",
    urls: [
      "https://www.mitchum.com/",
      "https://www.mitchum.com.au/",
      "https://www.mitchum.co.uk/",
      "https://www.mitchum.co.za/"
    ],
    blocks: [
      {
        name: "hero-video",
        selector: ".shopify-section.index-section--hero",
        parse: true
      },
      {
        name: "columns-promo",
        selector: "[id*='promo_grid']",
        parse: true
      },
      {
        name: "cards-product",
        selector: "[id*='featured_collection']",
        parse: true
      },
      {
        name: "cards-logo",
        selector: "[id*='logo_list']",
        parse: true
      }
    ]
  };
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), { template: PAGE_TEMPLATE });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template) {
    const pageBlocks = [];
    template.blocks.forEach((blockDef) => {
      const elements = document.querySelectorAll(blockDef.selector);
      if (elements.length === 0) {
        console.warn(`Block "${blockDef.name}" selector not found: ${blockDef.selector}`);
      }
      elements.forEach((element) => {
        pageBlocks.push({
          name: blockDef.name,
          selector: blockDef.selector,
          element,
          section: blockDef.section || null
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, html, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        const parser = parsers[block.name];
        if (parser) {
          try {
            parser(block.element, { document, url, params });
          } catch (e) {
            console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
          }
        } else {
          console.warn(`No parser found for block: ${block.name}`);
        }
      });
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const originalUrl = new URL(params.originalURL);
      let path = originalUrl.pathname.replace(/\/$/, "").replace(/\.html$/, "");
      if (!path || path === "") path = "/index";
      path = WebImporter.FileUtils.sanitizePath(path);
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
