"use client";

import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import site from "@/library/site.json";

type ExpandableTextProps = {
  paragraphs: string[];
  className?: string;
};

export default function ExpandableText({ paragraphs, className = "text-muted" }: ExpandableTextProps) {
  const textRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);

  useEffect(() => {
    const box = textRef.current;
    if (!box || expanded) {
      return;
    }
    const observer = new ResizeObserver(() => setOverflowing(box.scrollHeight > box.clientHeight + 1));
    observer.observe(box);
    return () => observer.disconnect();
  }, [expanded]);

  if (paragraphs.length === 0) {
    return null;
  }

  return (
    <Box>
      <Box ref={textRef} className={expanded ? undefined : "clamp-text"}>
        {paragraphs.map((paragraph, index) => (
          <Typography key={paragraph} variant="body2" className={className} sx={{ mt: index > 0 ? 0.75 : 0 }}>
            {paragraph}
          </Typography>
        ))}
      </Box>

      {(overflowing || expanded) && (
        <Button className="btn-3" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
          {expanded ? site.collapseLabel : site.expandLabel}
        </Button>
      )}
    </Box>
  );
}
