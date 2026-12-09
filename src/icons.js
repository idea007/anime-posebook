const strokes = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  heart:
    '<path d="M20.8 8.5c0 4.3-8.8 9.9-8.8 9.9S3.2 12.8 3.2 8.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.8 1.5Z"/>',
  license: '<path d="M12 22s7-3.4 7-9V5.8L12 3 5 5.8V13c0 5.6 7 9 7 9Z"/><path d="m9 12 2 2 4-4"/>',
  search: '<circle cx="10.7" cy="10.7" r="6.2"/><path d="m15.4 15.4 4.2 4.2"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14a4.5 4.5 0 0 0 8 0M9 9.5h.01m5.99 0h.01"/>',
  pose: '<circle cx="14.5" cy="4.5" r="1.8"/><path d="m6 9 5-1.5 3 3.5 4 1M11 7.5l-1.5 5.2 3.9 3.1.6 5.2m-4.5-8.3L8 17.8l-4 2.1"/>',
  shuffle:
    '<path d="M3 7h2c4.5 0 5.7 10 10 10h5m-4-4 4 4-4 4M3 17h2c1.7 0 3-1.7 4.1-3.7M12.6 9.3C13.3 7.7 14 7 15 7h5m-4-4 4 4-4 4"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M15 4H6a2 2 0 0 0-2 2v9"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M5 16v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3"/>',
  left: '<path d="m14 6-6 6 6 6"/>',
  right: '<path d="m10 6 6 6-6 6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
};

export function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${strokes[name]}</svg>`;
}
