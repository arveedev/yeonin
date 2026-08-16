import "@testing-library/jest-dom/vitest";

// jsdom doesn't implement window.scrollTo or Element.scrollIntoView;
// components that scroll on mount (e.g. Finale, HeartPath) would otherwise
// throw/log noisy errors per test.
window.scrollTo = () => {};
window.HTMLElement.prototype.scrollIntoView = () => {};
