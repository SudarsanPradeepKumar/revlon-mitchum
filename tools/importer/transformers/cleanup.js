/**
 * Transformer: cleanup
 * Removes non-content elements from the DOM before parsing.
 */
export default function transform(hookName, element, payload) {
  if (hookName !== 'beforeTransform') return;

  const { document } = payload;

  const selectorsToRemove = [
    '#NavDrawer',
    '#CartDrawer',
    '.drawer',
    '.skip-link',
    '.site-header__search-container',
    'predictive-search',
    '.shopify-section-group-header-group',
    '.shopify-section-group-footer-group',
    '#SiteHeader',
    '#HeaderWrapper',
    '.header-sticky-wrapper',
    '.toolbar',
    '.site-header__desktop-nav',
    '#StickyHeaderWrap',
    '#PageContainer > .transition-body > .shopify-section-group-header-group',
    '#PageContainer > .transition-body > .shopify-section-group-footer-group',
    'footer',
    '.site-footer',
    '.footer-promotions',
    '.mobile-nav',
    '.disclosure-list',
    '.multi-selectors',
    '.video-wrapper--modal',
    '.quick-shop-modal',
    '.modal',
    '[id*="QuickShop"]',
    '.cookie-message',
    '#onetrust-consent-sdk',
    'script',
    'style',
    'noscript',
  ];

  for (const selector of selectorsToRemove) {
    const elements = element.querySelectorAll(selector);
    for (const el of elements) {
      el.remove();
    }
  }

  // Remove everything before #MainContent
  const main = element.querySelector('#MainContent');
  if (main) {
    let sibling = main.parentElement?.firstElementChild;
    while (sibling && sibling !== main && !main.contains(sibling)) {
      const next = sibling.nextElementSibling;
      sibling.remove();
      sibling = next;
    }

    // Remove everything after #MainContent within the same parent
    let afterMain = main.nextElementSibling;
    while (afterMain) {
      const next = afterMain.nextElementSibling;
      afterMain.remove();
      afterMain = next;
    }
  }
}
