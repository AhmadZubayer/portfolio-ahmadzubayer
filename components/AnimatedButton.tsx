"use client";

import Button from "@mui/material/Button";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

type AnimatedButtonProps = {
  children: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
};

export default function AnimatedButton({
  children,
  href,
  target,
  rel,
  type = "button",
  disabled = false,
  className = "",
  onClick,
}: AnimatedButtonProps) {
  const content = (
    <>
      <ArrowForwardIcon className="btn-5-arrow btn-5-arrow-left" />
      <span className="btn-5-text">{children}</span>
      <span className="btn-5-circle" />
      <ArrowForwardIcon className="btn-5-arrow btn-5-arrow-right" />
    </>
  );

  if (href) {
    return (
      <Button className={`btn-5 ${className}`} href={href} target={target} rel={rel} onClick={onClick} disableRipple>
        {content}
      </Button>
    );
  }

  return (
    <Button className={`btn-5 ${className}`} type={type} disabled={disabled} onClick={onClick} disableRipple>
      {content}
    </Button>
  );
}
