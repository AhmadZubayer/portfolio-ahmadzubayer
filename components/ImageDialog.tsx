"use client";

import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import Slide, { type SlideProps } from "@mui/material/Slide";
import CloseIcon from "@mui/icons-material/Close";
import ImageSlider, { type SliderImage } from "@/components/ImageSlider";
import site from "@/library/site.json";

function SlideUp(props: SlideProps) {
  return (
    <Slide
      {...props}
      direction="up"
      easing={{ enter: "var(--image-dialog-ease-in)", exit: "var(--image-dialog-ease-out)" }}
    />
  );
}

type ImageDialogProps = {
  images: SliderImage[];
  open: boolean;
  startIndex: number;
  onClose: () => void;
};

export default function ImageDialog({ images, open, startIndex, onClose }: ImageDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      transitionDuration={{ enter: 320, exit: 220 }}
      slots={{ transition: SlideUp }}
      slotProps={{ paper: { className: "image-dialog" } }}
    >
      <Box className="image-dialog-header">
        <IconButton aria-label={site.closeImagesLabel} onClick={onClose} className="image-dialog-close">
          <CloseIcon />
        </IconButton>
      </Box>
      <Box className="image-dialog-content">
        <ImageSlider
          key={startIndex}
          images={images}
          initialSlide={startIndex}
          frameClassName="image-dialog-frame"
          sizes="(max-width: 900px) 100vw, 900px"
        />
      </Box>
    </Dialog>
  );
}
