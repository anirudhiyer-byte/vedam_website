"use client";
import React from "react";
import { Box } from "@mui/material";
import Image from "next/image";
import { whyVedamUsps } from "@/constants/data";

// Why Vedam — four USP cards. Each card is a finished graphic
// (icon + title + subtitle baked in). 4 across on desktop, 2x2 on mobile.
// Mobile uses `mobileImg` when set, otherwise falls back to the desktop graphic.
const WhyVedam = () => (
  <Box
    sx={{
      width: "100%",
      display: "grid",
      gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
      gap: { xs: "12px", md: "16px" },
    }}
  >
    {whyVedamUsps.map((item) => (
      <Box
        key={item.key}
        sx={{
          position: "relative",
          width: "100%",
          aspectRatio: { xs: "507 / 492", md: "750 / 690" },
          filter: "drop-shadow(0 6px 14px rgba(118,41,252,0.18))",
        }}
      >
        <Box sx={{ display: { xs: "none", md: "block" }, position: "absolute", inset: 0 }}>
          <Image
            src={item.img}
            alt={`${item.title} — ${item.subtitle}`}
            fill
            sizes="(max-width: 1536px) 25vw, 360px"
            style={{ objectFit: "cover" }}
          />
        </Box>
        <Box sx={{ display: { xs: "block", md: "none" }, position: "absolute", inset: 0 }}>
          <Image
            src={item.mobileImg || item.img}
            alt={`${item.title} — ${item.subtitle}`}
            fill
            sizes="50vw"
            style={{ objectFit: "cover" }}
          />
        </Box>
      </Box>
    ))}
  </Box>
);

export default WhyVedam;
