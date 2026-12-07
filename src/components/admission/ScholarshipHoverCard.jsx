"use client";

import React from "react";
import { Box, Typography } from "@mui/material";

const CARD_BG = "#201A37";
const ACCENT = "#D0A1FF";

// Desktop-only scholarship card (Figma: Vedam Website Design, node 2198:11569).
// Default: art + title + percent. On hover/keyboard focus a panel (1/3 of the
// card height) slides up from the bottom with title, percent and hover text.
export function ScholarshipHoverCard({ title, percent, hoverText, img }) {
  const titleSx = {
    fontFamily: "Inter, sans-serif",
    fontWeight: 700,
    color: "#fff",
    fontSize: "18px",
    letterSpacing: "-0.36px",
    lineHeight: 1.2,
    m: 0,
  };
  const percentSx = {
    fontFamily: "Inter, sans-serif",
    fontWeight: 600,
    color: ACCENT,
    fontSize: "18px",
    letterSpacing: "-0.36px",
    lineHeight: 1.2,
  };

  return (
    <Box
      tabIndex={0}
      sx={{
        flex: 1,
        minWidth: 0,
        height: "365px",
        bgcolor: CARD_BG,
        borderRadius: "20px",
        overflow: "hidden",
        position: "relative",
        outline: "none",
        "&:focus-visible": { boxShadow: `0 0 0 2px ${ACCENT}` },
        "&:hover .sch-static, &:focus-visible .sch-static": { opacity: 0 },
        "&:hover .sch-panel, &:focus-visible .sch-panel": { transform: "translateY(0)" },
      }}
    >
      {/* Art (glow + icon), fixed height so it never runs into the text area */}
      <Box
        component="img"
        src={img}
        alt=""
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "272px",
          objectFit: "contain",
          objectPosition: "top center",
          pointerEvents: "none",
          WebkitMaskImage: "linear-gradient(to bottom, #000 88%, transparent)",
          maskImage: "linear-gradient(to bottom, #000 88%, transparent)",
        }}
      />

      {/* Default text */}
      <Box
        className="sch-static"
        sx={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "279px",
          px: "16px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          transition: "opacity 250ms ease",
          "@media (prefers-reduced-motion: reduce)": { transition: "none" },
        }}
      >
        <Typography component="h3" sx={titleSx}>{title}</Typography>
        <Typography sx={percentSx}>{percent}</Typography>
      </Box>

      {/* Hover panel: exactly 1/3 of the card height */}
      <Box
        className="sch-panel"
        sx={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: "33.333%",
          boxSizing: "border-box",
          px: "16px",
          py: "10px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: "4px",
          overflow: "hidden",
          background: `linear-gradient(to bottom, rgba(32,26,55,0) 0, rgba(32,26,55,0.96) 14px, ${CARD_BG} 28px)`,
          transform: "translateY(100%)",
          transition: "transform 350ms cubic-bezier(0.22, 0.61, 0.36, 1)",
          "@media (prefers-reduced-motion: reduce)": { transition: "none" },
        }}
      >
        <Box aria-hidden="true" sx={titleSx}>{title}</Box>
        <Box aria-hidden="true" sx={percentSx}>{percent}</Box>
        <Typography
          sx={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 500,
            color: "rgba(255,255,255,0.9)",
            fontSize: { md: "11.5px", lg: "13px" },
            letterSpacing: "-0.2px",
            lineHeight: 1.3,
            mt: "2px",
          }}
        >
          {hoverText}
        </Typography>
      </Box>
    </Box>
  );
}
