"use client";

import Image from "next/image";
import ButtonBase from "@mui/material/ButtonBase";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import site from "@/library/site.json";

export type SliderImage = {
  src: string;
  alt: string;
};

type ImageSliderProps = {
  images: SliderImage[];
  initialSlide?: number;
  frameClassName?: string;
  sizes?: string;
  onImageClick?: (index: number) => void;
};

export default function ImageSlider({
  images,
  initialSlide = 0,
  frameClassName = "image-slider-frame",
  sizes = "(max-width: 900px) 100vw, 40vw",
  onImageClick,
}: ImageSliderProps) {
  return (
    <Swiper
      pagination={{ clickable: true }}
      autoplay={{ delay: site.sliderAutoplayDelay, disableOnInteraction: false, pauseOnMouseEnter: true }}
      rewind
      modules={[Autoplay, Pagination]}
      initialSlide={initialSlide}
      className="image-slider"
    >
      {images.map((image, index) => (
        <SwiperSlide key={image.src}>
          <ButtonBase
            className={frameClassName}
            disabled={!onImageClick}
            disableRipple
            onClick={() => onImageClick?.(index)}
            aria-label={onImageClick ? `${site.openImageLabel}: ${image.alt}` : undefined}
          >
            <Image src={image.src} alt={image.alt} fill sizes={sizes} className="image-slider-image" />
          </ButtonBase>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
