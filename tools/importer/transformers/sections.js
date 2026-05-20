/**
 * Transformer: sections
 * Identifies section boundaries in the Mitchum homepage.
 * Inserts <hr> elements to mark EDS section breaks.
 */
export default function transform(hookName, element, payload) {
  if (hookName !== 'afterTransform') return;

  const { document } = payload;
  const main = element.querySelector('#MainContent');
  if (!main) return;

  const sectionDivs = main.querySelectorAll(':scope > .shopify-section');
  for (const section of sectionDivs) {
    const hr = document.createElement('hr');
    section.before(hr);
  }
}
