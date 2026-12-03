import fs from "node:fs";
import path from "node:path";
import { type SliderImage } from "@/components/ImageSlider";
import site from "@/library/site.json";

const imageExtensions = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"];

export function getImages(folder: string, title: string): SliderImage[] {
  const directory = path.join(process.cwd(), "public", folder);

  if (!fs.existsSync(directory)) {
    return [];
  }

  return fs
    .readdirSync(directory)
    .filter((file) => imageExtensions.includes(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file, index) => ({
      src: `${folder}/${file}`,
      alt: `${title}, ${site.imageAltLabel} ${index + 1}`,
    }));
}
