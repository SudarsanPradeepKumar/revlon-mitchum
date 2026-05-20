/**
 * Parser: hero-video
 * Extracts a YouTube video hero banner from the Mitchum homepage.
 * Source selector: .shopify-section.index-section--hero
 */
export default function parse(element, { document }) {
  const iframe = element.querySelector('iframe[src*="youtube"]');
  if (!iframe) return null;

  const src = iframe.getAttribute('src') || '';
  const videoIdMatch = src.match(/embed\/([a-zA-Z0-9_-]+)/);
  const videoId = videoIdMatch ? videoIdMatch[1] : '';
  const videoUrl = videoId ? `https://www.youtube.com/watch?v=${videoId}` : '';

  const title = iframe.getAttribute('title') || '';

  const cells = [
    ['Hero Video'],
    [videoUrl ? `<a href="${videoUrl}">${title || videoUrl}</a>` : ''],
  ];

  return cells;
}
