/**
 * Parser: columns-promo
 * Extracts the "For Him / For Her" promotional two-column grid.
 * Source selector: [id*='promo_grid']
 */
export default function parse(element, { document }) {
  const columns = element.querySelectorAll('.flex-grid__item');
  if (!columns.length) return null;

  const rows = [['Columns (promo)']];

  for (const col of columns) {
    const img = col.querySelector('.promo-grid__bg img:not(.mobile-hidden):not([class*="mobile"])');
    const desktopImg = col.querySelector('.promo-grid__bg img.mobile-hidden, .promo-grid__bg img:not([class*="mobile"])');
    const imgSrc = (desktopImg || img)?.getAttribute('src') || '';
    const imgAlt = (desktopImg || img)?.getAttribute('alt') || '';

    const eyebrow = col.querySelector('.subheading')?.textContent?.trim() || '';
    const heading = col.querySelector('h2')?.textContent?.trim() || '';
    const cta = col.querySelector('a.btn');
    const ctaText = cta?.textContent?.trim() || '';
    const ctaHref = cta?.getAttribute('href') || '';

    let cellContent = '';
    if (imgSrc) cellContent += `<img src="${imgSrc}" alt="${imgAlt}">`;
    if (eyebrow) cellContent += `<p><em>${eyebrow}</em></p>`;
    if (heading) cellContent += `<h2>${heading}</h2>`;
    if (ctaHref) cellContent += `<p><a href="${ctaHref}">${ctaText}</a></p>`;

    rows.push([cellContent]);
  }

  return rows;
}
