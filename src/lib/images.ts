import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

export type ResponsiveImage = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
};

/**
 * Pre-optimises an image for use inside React islands (which can't use <Image />).
 * Returns a WebP src + srcset limited to sizes the original can actually support.
 */
export async function responsive(
  src: ImageMetadata,
  widths: number[] = [480, 800, 1200, 1600],
): Promise<ResponsiveImage> {
  const usable = [...new Set([...widths.filter((w) => w < src.width), Math.min(src.width, Math.max(...widths))])].sort(
    (a, b) => a - b,
  );
  const img = await getImage({ src, widths: usable, format: 'webp', quality: 82 });
  return { src: img.src, srcSet: img.srcSet.attribute, width: src.width, height: src.height };
}
