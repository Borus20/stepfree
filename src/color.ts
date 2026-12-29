/** Contrast as WCAG defines it, and the nearest colour that has enough of it. */
export type Rgb = [number, number, number];

const linear = (channel: number) => {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const encoded = (c: number) => 255 * (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);

export function luminance([r, g, b]: Rgb): number {
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

export function contrast(a: Rgb, b: Rgb): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

export function mix(over: Rgb, under: Rgb, alpha: number): Rgb {
  return over.map((c, i) => c * alpha + under[i] * (1 - alpha)) as Rgb;
}

export const hex = (color: Rgb) =>
  '#' + color.map((c) => Math.round(c).toString(16).padStart(2, '0')).join('');

function toOklab(color: Rgb): Rgb {
  const [r, g, b] = color.map(linear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function fromOklab([light, a, b]: Rgb): Rgb {
  const l = (light + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (light - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (light - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    encoded(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    encoded(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    encoded(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

/** The same colour made lighter or darker just enough, or null when neither black nor white would do. */
export function readable(text: Rgb, background: Rgb, wanted: number): Rgb | null {
  const [light, a, b] = toOklab(text);
  for (let step = 0; step <= 1; step += 0.005) {
    for (const l of [light - step, light + step]) {
      if (l < 0 || l > 1) continue;
      // near black and white there is less room for colour
      const room = Math.min(1, 4 * Math.min(l, 1 - l) + 0.02);
      const color = fromOklab([l, a * room, b * room]).map((c) =>
        Math.round(Math.min(255, Math.max(0, c))),
      ) as Rgb;
      if (contrast(color, background) >= wanted) return color;
    }
  }
  return null;
}
