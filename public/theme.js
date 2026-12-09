// Puts the last-used color theme on <html> before the page draws, so a light theme never flashes black first.
// The real setting is state.theme on the server; app.js applies it on load and keeps this copy in sync.
try { const t = localStorage.getItem('theme'); if (/^[a-z]+$/.test(t || '')) document.documentElement.dataset.theme = t; } catch {}
