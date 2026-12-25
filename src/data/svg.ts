// Turns the logo's SVG file into an icon for src/data/icons.ts: the box it
// is drawn in, its gradient, and its outline filled with that gradient.
export type Icon = { left?: number; top?: number; width: number; height: number; body: string };

export const iconFrom = (svg: string): Icon => {
  const [left, top, width, height] = svg.match(/viewBox="([^"]*)"/)![1].split(" ").map(Number);
  const gradient = svg.match(/<linearGradient[\s\S]*?<\/linearGradient>/)![0];
  const id = gradient.match(/id="([^"]*)"/)![1];
  const outlines = svg.match(/<path[\s\S]*?\/>/g)!.map((path) => path.match(/\sd="[^"]*"/)![0]);
  return {
    left,
    top,
    width,
    height,
    body: `<defs>${gradient}</defs>${outlines.map((d) => `<path fill="url(#${id})"${d}/>`).join("")}`,
  };
};
