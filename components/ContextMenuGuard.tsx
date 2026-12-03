"use client";

import { useEffect } from "react";
import site from "@/library/site.json";

const editableFields = "input, textarea, [contenteditable='true']";

export default function ContextMenuGuard() {
  useEffect(() => {
    if (!site.blockContextMenu) {
      return;
    }

    function blockMenu(event: MouseEvent) {
      const target = event.target as Element | null;
      if (!target?.closest(editableFields)) {
        event.preventDefault();
      }
    }

    function blockImageDrag(event: DragEvent) {
      if ((event.target as Element | null)?.closest("img")) {
        event.preventDefault();
      }
    }

    document.addEventListener("contextmenu", blockMenu);
    document.addEventListener("dragstart", blockImageDrag);
    return () => {
      document.removeEventListener("contextmenu", blockMenu);
      document.removeEventListener("dragstart", blockImageDrag);
    };
  }, []);

  return null;
}
