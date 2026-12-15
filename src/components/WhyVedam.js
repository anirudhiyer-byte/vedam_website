"use client";
import React from "react";
import { Box } from "@mui/material";
import Image from "next/image";
import { whyVedamUsps } from "@/constants/data";

// Why Vedam — four USP cards. Each card is a finished graphic
// (icon + title + subtitle baked in). 4 across on desktop; on mobile the
// text inside the graphic is too small for a 2x2 grid, so the cards sit in a
// swipeable row instead.
const WhyVedam = () => (
  <Box
    sx={{
      width: "100%",
      display: { xs: "flex", md: "grid" },
      gridTemplateColumns: { md: "repeat(4, 1fr)" },
      gap: { xs: "12px", md: "16px" },
      overflowX: { xs: "auto", md: "visible" },
      scrollSnapType: { xs: "x mandatory", md: "none" },
      scrollbarWidth: "none",
      "&::-webkit-scrollbar": { display: "none" },
    }}
  >
    {whyVedamUsps.map((item) => (
      <Box
        key={item.key}
        sx={{
          position: "relative",
          flexShrink: 0,
          width: { xs: "72%", md: "100%" },
          scrollSnapAlign: "start",
          aspectRatio: "750 / 690",
          filter: { xs: "none", md: "drop-shadow(0 6px 14px rgba(118,41,252,0.18))" },
        }}
      >
        <Image
          src={item.img}
          alt={`${item.title} — ${item.subtitle}`}
          fill
          sizes="(max-width: 900px) 72vw, (max-width: 1536px) 25vw, 360px"
          style={{ objectFit: "cover" }}
        />
      </Box>
    ))}
  </Box>
);

export default WhyVedam;
