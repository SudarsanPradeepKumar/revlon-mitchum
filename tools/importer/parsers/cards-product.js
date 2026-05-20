/**
 * Parser: cards-product
 * Extracts featured product cards from collection sections.
 * Source selector: [id*='featured_collection']
 */
export default function parse(element, { document }) {
  const sectionTitle = element.querySelector('.section-header__title')?.textContent?.trim() || '';
  const products = element.querySelectorAll('.grid-product');
  if (!products.length) return null;

  const rows = [['Cards (product)']];

  for (const product of products) {
    const link = product.querySelector('a.grid-product__link');
    const href = link?.getAttribute('href') || '';
    const img = product.querySelector('.grid-product__image');
    const imgSrc = img?.getAttribute('src') || '';
    const imgAlt = img?.getAttribute('alt') || '';
    const collection = product.querySelector('.grid-product__primary_pdp_collection')?.textContent?.trim() || '';
    const gender = product.querySelector('.grid-product__product-gender')?.textContent?.trim() || '';
    const title = product.querySelector('.grid-product__title')?.textContent?.trim() || '';

    const imageCell = imgSrc ? `<img src="${imgSrc}" alt="${imgAlt}">` : '';
    let textCell = '';
    if (collection) textCell += `<p>${collection}</p>`;
    if (gender) textCell += `<p>${gender}</p>`;
    if (title && href) textCell += `<p><a href="${href}">${title}</a></p>`;
    else if (title) textCell += `<p>${title}</p>`;

    rows.push([imageCell, textCell]);
  }

  return { sectionTitle, rows };
}
