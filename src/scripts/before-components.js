// Runs just before the empty-tortilla components are defined (components.js
// imports it first). The page arrives with the plain HTML of each component
// inside its tag, marked `data-raw` (see src/components/ui/): that is what
// is shown until now, and all there is without scripts. The components draw
// their own, so the plain HTML is taken out here. They draw as soon as they
// are defined, before the browser can paint, and look the same: nothing
// flashes.

// A browser that cannot run the components keeps the plain HTML: stopping
// here stops components.js too.
if (!window.customElements || !window.queueMicrotask) throw new Error("No components: the page stays plain HTML.");

const HOSTS = /^EMPTY-TORTILLA-/;

// What the change would lose: the keyboard's place on the page...
const focused = document.activeElement?.closest("[data-raw]");
let host = focused?.parentElement;
while (host && !HOSTS.test(host.tagName)) host = host.parentElement;

// ...and where the products behind the logo are in their animations, which
// start over when an element moves in the page.
const key = (animation) => animation.effect.target;
const startedAt = new Map();
for (const animation of document.getAnimations()) {
  if (!(animation instanceof CSSAnimation) || animation.startTime === null) continue;
  const names = startedAt.get(key(animation)) ?? {};
  names[animation.animationName + (animation.effect.pseudoElement ?? "")] = animation.startTime;
  startedAt.set(key(animation), names);
}

// The file of a picture's `srcset` for this screen. The browser has picked
// one, unless the picture is still waiting to be scrolled to.
const fileFor = (img) => {
  if (img.currentSrc || !img.srcset) return img.currentSrc;
  const files = img.srcset.split(",").map((file) => file.trim().split(/\s+/));
  return (files.find(([, density]) => parseFloat(density) >= devicePixelRatio) ?? files.at(-1))[0];
};

for (const raw of document.querySelectorAll("[data-raw]")) {
  if (raw.dataset.raw !== "drop") {
    raw.replaceWith(...raw.childNodes);
    continue;
  }
  if (raw.localName === "img") {
    const file = fileFor(raw);
    if (file) raw.closest("empty-tortilla-image").setAttribute("src", file);
  }
  raw.remove();
}

// Called once the components are defined. They have drawn by the next frame,
// and this runs before that one is painted.
export const restore = () =>
  requestAnimationFrame(() => {
    host?.querySelector("a")?.focus({ preventScroll: true });
    for (const animation of document.getAnimations()) {
      if (!(animation instanceof CSSAnimation)) continue;
      const start = startedAt.get(key(animation))?.[animation.animationName + (animation.effect.pseudoElement ?? "")];
      if (start !== undefined && animation.startTime !== start) {
        animation.currentTime = document.timeline.currentTime - start;
      }
    }
  });
