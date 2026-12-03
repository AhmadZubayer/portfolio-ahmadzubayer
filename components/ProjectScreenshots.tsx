"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

type Screenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type ProjectScreenshotsProps = {
  screenshots: Screenshot[];
};

export default function ProjectScreenshots({ screenshots }: ProjectScreenshotsProps) {
  return (
    <Swiper pagination={{ clickable: true }} modules={[Pagination]} className="project-slider">
      {screenshots.map((shot) => (
        <SwiperSlide key={shot.src}>
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="(max-width: 900px) 100vw, 40vw"
            className="project-slider-image"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
