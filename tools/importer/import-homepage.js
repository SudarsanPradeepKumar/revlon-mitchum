/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroVideoParser from './parsers/hero-video.js';
import columnsPromoParser from './parsers/columns-promo.js';
import cardsProductParser from './parsers/cards-product.js';
import cardsLogoParser from './parsers/cards-logo.js';

// TRANSFORMER IMPORTS
import cleanupTransformer from './transformers/cleanup.js';
import sectionsTransformer from './transformers/sections.js';

// PARSER REGISTRY
const parsers = {
  'hero-video': heroVideoParser,
  'columns-promo': columnsPromoParser,
  'cards-product': cardsProductParser,
  'cards-logo': cardsLogoParser,
};

// TRANSFORMER REGISTRY
const transformers = [
  cleanupTransformer,
  sectionsTransformer,
];

// PAGE TEMPLATE CONFIGURATION
const PAGE_TEMPLATE = {
  name: 'homepage',
  path: '/index',
  urls: [
    'https://www.mitchum.com/',
    'https://www.mitchum.com.au/',
    'https://www.mitchum.co.uk/',
    'https://www.mitchum.co.za/',
  ],
  blocks: [
    {
      name: 'hero-video',
      selector: '.shopify-section.index-section--hero',
      parse: true,
    },
    {
      name: 'columns-promo',
      selector: "[id*='promo_grid']",
      parse: true,
    },
    {
      name: 'cards-product',
      selector: "[id*='featured_collection']",
      parse: true,
    },
    {
      name: 'cards-logo',
      selector: "[id*='logo_list']",
      parse: true,
    },
  ],
};

/**
 * Execute all page transformers for a specific hook
 */
function executeTransformers(hookName, element, payload) {
  const enhancedPayload = { ...payload, template: PAGE_TEMPLATE };
  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

/**
 * Find all blocks on the page based on template configuration
 */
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
        section: blockDef.section || null,
      });
    });
  });
  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

// EXPORT DEFAULT CONFIGURATION
export default {
  transform: (payload) => {
    const { document, url, html, params } = payload;
    const main = document.body;

    // 1. Execute beforeTransform transformers (initial cleanup)
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks on page using embedded template
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block using registered parsers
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

    // 4. Execute afterTransform transformers (final cleanup + section breaks)
    executeTransformers('afterTransform', main, payload);

    // 5. Apply WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 6. Generate sanitized path
    const originalUrl = new URL(params.originalURL);
    let path = originalUrl.pathname.replace(/\/$/, '').replace(/\.html$/, '');
    if (!path || path === '') path = '/index';
    path = WebImporter.FileUtils.sanitizePath(path);

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
