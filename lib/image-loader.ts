import type { ImageLoaderProps } from "next/image";

const WIDTHS = [256, 390, 640, 828, 1080, 1280, 1600] as const;

// Maps /img/listings/<name>.jpg to pre-sized static WebP variants (/img/listings/<name>-<w>.webp)
// served directly from edge assets so slow connections download 10-35 KB WebPs instead of full JPEGs.
export default function imageLoader({ src, width }: ImageLoaderProps): string {
  if (!src.startsWith("/img/listings/") || !src.endsWith(".jpg")) {
    return src;
  }
  const target = WIDTHS.find((w) => w >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `${src.slice(0, -4)}-${target}.webp`;
}
