const paths={home:'<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/>',people:'<circle cx="9" cy="7" r="3"/><path d="M2 21v-3a7 7 0 0 1 14 0v3M17 4a3 3 0 0 1 0 6m1 4a5 5 0 0 1 4 5v2"/>',policies:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h8"/>',safety:'<path d="M3 17h18v3H3zM5 17v-4a7 7 0 0 1 14 0v4M12 6v7"/>',training:'<path d="m2 9 10-5 10 5-10 5zM6 11v6l6 3 6-3v-6m4-2v8"/>',resources:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 11h18"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',bell:'<path d="M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zM10 21h4"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="m12 12 9-9"/>',news:'<path d="m3 9 17-5v16L3 15zM6 16l2 5h4l-2-5"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3l-1 2m0 3v1"/>',arrow:'<path d="m9 5 7 7-7 7"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V4h8v3M2 12l10 3 10-3m-12 2h4"/>',
  checklist: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 11 2 2 5-5m-7 9h8"/>',
  finance: '<path d="M3 21h18M5 21V12h3v9m3 0V8h3v13m3 0V3h3v18"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m10 2-1 3-2 1-3-1-2 4 2 2v2l-2 2 2 4 3-1 2 1 1 3h4l1-3 2-1 3 1 2-4-2-2v-2l2-2-2-4-3 1-2-1-1-3z"/>',
  profile: '<circle cx="12" cy="8" r="3.5"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  link: '<path d="m11 13 2-2m-5 6-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m2 8a4 4 0 0 0 6 0l5-5a4 4 0 0 0-6-6l-2 2" transform="translate(2 2) scale(.83)"/>',
  external: '<path d="M13 4h7v7m0-7-9 9m7 0v7H4V6h7"/>',
  book: '<path d="M12 6v15M12 6C8 3 4 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-2-1-6-1-10 2Z"/>',
  tools: '<path d="m14 6 3 3 4-4a6 6 0 0 1-7 8l-8 8-3-3 8-8a6 6 0 0 1 8-7Zm-9-3 3 3m8 10 5 5 2-2-5-5"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  pin: '<path d="M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 1 1 14 0Z"/><circle cx="12" cy="9" r="2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  cloud: '<path d="M6 20a4 4 0 1 1 1-8 5 5 0 0 1 9-2 5 5 0 1 1 3 10z"/>',
  partly: '<path d="M20 10a4 4 0 1 0-7-4m4-5v2m5 2 1-1m-1 6h2M5 21a4 4 0 1 1 1-8 5 5 0 0 1 9-2 5 5 0 1 1 3 10z"/>'
};

export const icon=(name)=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.grid}</svg>`;
