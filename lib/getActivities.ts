import { type SliderImage } from "@/components/ImageSlider";
import { getImages } from "@/lib/getImages";
import cocurricular from "@/library/cocurricular.json";

export type Activity = (typeof cocurricular.items)[number] & {
  gallery: SliderImage[];
};

export function getActivities(): Activity[] {
  return cocurricular.items.map((item) => ({
    ...item,
    gallery: getImages(`${cocurricular.imageFolder}/${item.id}`, item.title),
  }));
}
