"use client";

import { useState } from "react";
import Image from "next/image";
import ButtonBase from "@mui/material/ButtonBase";
import Stack from "@mui/material/Stack";
import ImageDialog from "@/components/ImageDialog";
import { type SliderImage } from "@/components/ImageSlider";
import site from "@/library/site.json";

export default function ImagePreviews({ images }: { images: SliderImage[] }) {
  const [open, setOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);

  function openImage(index: number) {
    setStartIndex(index);
    setOpen(true);
  }

  return (
    <>
      <Stack direction="row" className="image-previews">
        {images.map((image, index) => (
          <ButtonBase
            key={image.src}
            className="image-preview"
            onClick={() => openImage(index)}
            aria-label={`${site.openImageLabel}: ${image.alt}`}
          >
            <Image src={image.src} alt={image.alt} fill sizes="128px" className="image-preview-img" />
          </ButtonBase>
        ))}
      </Stack>

      <ImageDialog images={images} open={open} startIndex={startIndex} onClose={() => setOpen(false)} />
    </>
  );
}
