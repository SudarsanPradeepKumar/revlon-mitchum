/**
 * Parser: cards-logo
 * Extracts retailer logo grid from the store locator section.
 * Source selector: [id*='logo_list']
 */
export default function parse(element, { document }) {
  const sectionTitle = element.querySelector('.section-header__title')?.textContent?.trim() || '';
  const logos = element.querySelectorAll('.logo-bar__item');
  if (!logos.length) return null;

  const rows = [['Cards (logo)']];

  for (const logo of logos) {
    const link = logo.querySelector('a.logo-bar__link');
    const href = link?.getAttribute('href') || '';
    const img = logo.querySelector('img');
    const imgSrc = img?.getAttribute('src') || '';
    const imgAlt = img?.getAttribute('alt') || '';

    const imageCell = imgSrc ? `<img src="${imgSrc}" alt="${imgAlt}">` : '';
    const linkCell = href ? `<a href="${href}">${imgAlt || href}</a>` : '';

    rows.push([imageCell, linkCell]);
  }

  return { sectionTitle, rows };
}
