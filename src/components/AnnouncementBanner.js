"use client";
import { useState, useEffect } from "react";
import { Box, Typography, Stack, Button } from "@mui/material";
import { usePathname } from "next/navigation";

const REGISTER_INTEREST_URL =
  "https://one.vedam.org/apply?utm_source=vedam_website&utm_medium=sticky_header&utm_campaign=vsat_apply";

// VSAT Early Bird registration deadline — 2 Dec 2026, 11:59:59 PM IST.
const DEADLINE = new Date("2026-12-02T23:59:59+05:30").getTime();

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
        background: "linear-gradient(95.22deg, #FB7F05 2.91%, #6C10BC 99.18%)",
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
              VSAT Early Bird registration closes in{" "}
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
        <Button
          component="a"
          href={REGISTER_INTEREST_URL}
          target="_blank"
          rel="noopener noreferrer"
          disableElevation
          sx={{
            flexShrink: 0,
            backgroundColor: "#FFFFFF",
            color: "#6C10BC",
            fontFamily: "Inter, sans-serif",
            fontWeight: 700,
            fontSize: { xs: 11, sm: 14 },
            lineHeight: 1,
            textTransform: "none",
            whiteSpace: "nowrap",
            borderRadius: "999px",
            px: { xs: 1.5, sm: 2.25 },
            py: { xs: 0.5, sm: 0.75 },
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.18)",
            transition: "transform 180ms ease, box-shadow 180ms ease",
            "&:hover": {
              backgroundColor: "#FFFFFF",
              transform: "translateY(-1px)",
              boxShadow: "0 4px 14px rgba(0, 0, 0, 0.28)",
            },
          }}
        >
          Register Now
        </Button>
      </Stack>
    </Box>
  );
}
