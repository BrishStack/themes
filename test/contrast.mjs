// How well one colour can be read on another: WCAG 2 contrast.
export const channels = (hex) => [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16) / 255);
export const linear = (part) => (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4);
export const light = (rgb) => rgb.map(linear).reduce((sum, part, at) => sum + part * [0.2126, 0.7152, 0.0722][at], 0);
export const contrast = (a, b) => {
  const [low, high] = [light(a), light(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
};
/** A colour with strength (#rrggbbaa) laid over another. */
export const over = (hex, under) => {
  const strength = hex.length === 9 ? Number.parseInt(hex.slice(7), 16) / 255 : 1;
  return channels(hex).map((part, at) => part * strength + channels(under)[at] * (1 - strength));
};
