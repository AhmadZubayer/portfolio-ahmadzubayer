"use client";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";

type SleekCardProps = {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

export default function SleekCard({ children, className = "", onClick }: SleekCardProps) {
  return (
    <Card className={`sleek-card ${className}`} onClick={onClick}>
      <Box className="sleek-card-shine" />
      <Box className="sleek-card-glow" />
      <Box className="sleek-card-content">{children}</Box>
    </Card>
  );
}
