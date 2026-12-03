"use client";
import { useState, useEffect } from "react";
import { Box, Typography, Stack } from "@mui/material";
import { usePathname } from "next/navigation";

// VSAT early intake registration deadline — 22 Dec 2026, 11:59:59 PM IST.
const DEADLINE = new Date("2026-12-22T23:59:59+05:30").getTime();

function getRemaining() {
  const diff = DEADLINE - Date.now();
  if (diff <= 0) return null;
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    mins: Math.floor((totalSeconds % 3600) / 60),
    secs: totalSeconds % 60,
  };
}

const pad = (n) => String(n).padStart(2, "0");

export default function AnnouncementBanner() {
  const pathname = usePathname();
  // undefined → not yet mounted (server + first client render show the fallback,
  // so hydration matches); null → deadline passed; object → live countdown.
  const [remaining, setRemaining] = useState(undefined);

  useEffect(() => {
    setRemaining(getRemaining());
    const id = setInterval(() => setRemaining(getRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  // Hidden on the blog section, which uses its own minimal header.
  if (pathname?.startsWith("/blogs")) return null;

  const countdownActive = remaining !== undefined && remaining !== null;

  return (
    <Box
      sx={{
        background: "linear-gradient(90deg, #7C2DE6 0%, #5A17A0 100%)",
        color: "white",
        py: 1,
        position: "sticky",
        top: 0,
        zIndex: 11000,
        boxShadow: 1,
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        spacing={{ xs: 1, sm: 2 }}
        sx={{ px: 2, flexWrap: "wrap" }}
      >
        <Typography
          variant="body2"
          component="span"
          sx={{ fontSize: { xs: 11, sm: 16 }, textAlign: "center", fontWeight: 600 }}
        >
          {countdownActive ? (
            <>
              VSAT early intake registration closes in{" "}
              <Box
                component="span"
                sx={{
                  fontVariantNumeric: "tabular-nums",
                  fontWeight: 500,
                  letterSpacing: "0.3px",
                  whiteSpace: "nowrap",
                }}
              >
                {remaining.days}d {pad(remaining.hours)}h {pad(remaining.mins)}m{" "}
                {pad(remaining.secs)}s
              </Box>
            </>
          ) : (
            "2027 Admissions are open, Register now and give VSAT"
          )}
        </Typography>
      </Stack>
    </Box>
  );
}
