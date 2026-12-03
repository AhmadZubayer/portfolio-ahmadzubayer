"use client";

import { useState } from "react";
import ImageDialog from "@/components/ImageDialog";
import ImageSlider, { type SliderImage } from "@/components/ImageSlider";

export default function ZoomableSlider({ images }: { images: SliderImage[] }) {
  const [open, setOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);

  function openImage(index: number) {
    setStartIndex(index);
    setOpen(true);
  }

  return (
    <>
      <ImageSlider images={images} onImageClick={openImage} />
      <ImageDialog images={images} open={open} startIndex={startIndex} onClose={() => setOpen(false)} />
    </>
  );
}
