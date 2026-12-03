"use client";

import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import useMediaQuery from "@mui/material/useMediaQuery";
import { type Theme } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";

type SideDrawerProps = {
  open: boolean;
  onClose: () => void;
  closeLabel: string;
  children: React.ReactNode;
};

export default function SideDrawer({ open, onClose, closeLabel, children }: SideDrawerProps) {
  const isMobile = useMediaQuery((theme: Theme) => theme.breakpoints.down("md"));

  return (
    <Drawer anchor={isMobile ? "bottom" : "right"} open={open} onClose={onClose} slotProps={{ paper: { className: "side-drawer" } }}>
      <Box className="side-drawer-header">
        <IconButton aria-label={closeLabel} onClick={onClose} className="side-drawer-close">
          <CloseIcon />
        </IconButton>
      </Box>
      <Box className="side-drawer-content">{children}</Box>
    </Drawer>
  );
}
