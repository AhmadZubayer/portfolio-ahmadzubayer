"use client";

import { useEffect, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Collapse from "@mui/material/Collapse";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import navbar from "@/library/navbar.json";

const ACTIVE_OFFSET = 120;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    function updateActiveSection() {
      let current = "";

      navbar.items.forEach((item) => {
        const section = document.getElementById(item.id);
        const isVisible = section && section.offsetHeight > 0;
        if (isVisible && section.getBoundingClientRect().top <= ACTIVE_OFFSET) {
          current = item.id;
        }
      });

      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      if (atBottom) {
        current = navbar.items[navbar.items.length - 1].id;
      }

      setActiveId(current);
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection);
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  function linkClass(item: { id: string; className?: string }, baseClass: string) {
    const extraClass = item.className || "";
    const activeClass = item.id === activeId ? "navbar-link-active" : "";
    return `${baseClass} ${extraClass} ${activeClass}`;
  }

  return (
    <Box sx={{ position: "sticky", top: 12, zIndex: 1100, px: 2, mt: 1.5 }}>
      <Container maxWidth={false} disableGutters className="content-width">
        <AppBar
          position="static"
          elevation={0}
          className={menuOpen ? "navbar-glass navbar-open" : "navbar-glass"}
        >
          <Toolbar variant="dense" sx={{ minHeight: "var(--navbar-height)" }}>
            <Box
              component="a"
              href="#home"
              className="navbar-logo"
              sx={{ flexGrow: 1 }}
              onClick={() => setMenuOpen(false)}
            >
              {navbar.logo}
            </Box>

            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 0.5 }}>
              {navbar.items.map((item) => (
                <Button key={item.id} href={`#${item.id}`} className={linkClass(item, "navbar-link")}>
                  {item.label}
                </Button>
              ))}
            </Box>

            <IconButton
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="navbar-menu-icon"
              sx={{ display: { xs: "inline-flex", md: "none" } }}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </IconButton>
          </Toolbar>

          <Collapse in={menuOpen} timeout="auto" sx={{ display: { xs: "block", md: "none" } }}>
            <List sx={{ px: 1.5, pb: 1.5, pt: 0 }}>
              {navbar.items.map((item) => (
                <ListItemButton
                  key={item.id}
                  component="a"
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={linkClass(item, "navbar-mobile-link")}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              ))}
            </List>
          </Collapse>
        </AppBar>
      </Container>
    </Box>
  );
}
