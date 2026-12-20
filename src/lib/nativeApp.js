// Detects the installed iOS / Android store build.
// Store builds load the published site inside a native shell, so ONLY shell
// changes may be gated on this — never the viewport size, which also matches
// the mobile website. The flag is captured at load, before any navigation
// rewrites the URL.
const loadedInShell =
  typeof window !== "undefined" &&
  (!!window.base44App || /[?&]base44_native=1(&|$)/.test(window.location.search));

export function isNativeApp() {
  if (typeof window === "undefined") return false;
  return loadedInShell || !!window.base44App;
}

// 'ios' | 'android' when the shell reports it, otherwise null.
export function nativePlatform() {
  if (typeof window === "undefined") return null;
  return window.base44App?.platform ?? null;
}