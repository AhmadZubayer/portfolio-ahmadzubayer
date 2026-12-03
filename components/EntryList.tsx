"use client";

import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";

export default function EntryList({ children }: { children: React.ReactNode }) {
  return (
    <Stack spacing={3} divider={<Divider className="divider" />}>
      {children}
    </Stack>
  );
}
