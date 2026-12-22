/** "Plain view": no boot intro, no 3D, no motion effects — for recruiters, slow devices, accessibility. */
let plain = false;
const listeners = new Set<() => void>();

function apply() {
  document.documentElement.classList.toggle("plain", plain);
}
export function loadPlain() {
  plain = localStorage.getItem("sr-plain") === "1";
  apply();
  listeners.forEach((l) => l());
}
export function setPlain(v: boolean) {
  plain = v;
  localStorage.setItem("sr-plain", v ? "1" : "0");
  apply();
  listeners.forEach((l) => l());
}
export const getPlain = () => plain;
export const subscribePlain = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

let gl: boolean | null = null;
/** Cached WebGL capability check (3D robot falls back to a static one when unavailable). */
export function hasWebGL() {
  if (gl === null) {
    try {
      const c = document.createElement("canvas");
      gl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      gl = false;
    }
  }
  return gl;
}
