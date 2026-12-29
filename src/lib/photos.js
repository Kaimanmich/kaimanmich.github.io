// Photos from Pexels, hosted on our own server (public/photos/<file>-<width>.webp) so that
// no visitor data reaches Pexels/Cloudflare and no third-party cookies are set.
// Never link to images.pexels.com directly: the cookie policy says we don't.
const WIDTHS = [480, 720, 1080, 1440, 1920];

const photoUrl = (file, width) => `${import.meta.env.BASE_URL}photos/${file}-${width}.webp`;

/**
 * Props for a responsive <img>: src + srcSet + sizes. `max` is the largest width
 * available in public/photos; `maxWidth` lets a small slot cap it further.
 */
export function photoProps({ file, max, alt }, sizes = '100vw', maxWidth = 1920) {
  const widths = WIDTHS.filter((w) => w <= Math.min(max, maxWidth));
  return {
    src: photoUrl(file, widths[Math.min(2, widths.length - 1)]),
    srcSet: widths.map((w) => `${photoUrl(file, w)} ${w}w`).join(', '),
    sizes,
    alt,
    decoding: 'async',
  };
}
