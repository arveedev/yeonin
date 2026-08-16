import "@testing-library/jest-dom/vitest";

// jsdom doesn't implement window.scrollTo; components that scroll on mount
// (e.g. Finale) would otherwise log a noisy "Not implemented" error per test.
window.scrollTo = () => {};
