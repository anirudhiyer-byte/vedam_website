"use client";
import React from "react";
import { Box } from "@mui/material";
import Image from "next/image";
import { whyVedamUsps } from "@/constants/data";

// Why Vedam — four USP cards. 4 across on desktop, 2×2 on mobile.
// Each card is a finished graphic (illustration + title baked in).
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
        sx={{ position: "relative", width: "100%", borderRadius: { xs: "7px", md: "10px" }, overflow: "hidden" }}
      >
        {/* Mobile */}
        <Box sx={{ display: { xs: "block", md: "none" }, position: "relative", aspectRatio: "676 / 560" }}>
          <Image src={item.mobile} alt={item.title} fill sizes="50vw" style={{ objectFit: "cover" }} />
        </Box>
        {/* Desktop */}
        <Box sx={{ display: { xs: "none", md: "block" }, position: "relative", aspectRatio: "1000 / 976" }}>
          <Image src={item.desktop} alt={item.title} fill sizes="(max-width: 1536px) 25vw, 360px" style={{ objectFit: "cover" }} />
        </Box>
      </Box>
    ))}
  </Box>
);

export default WhyVedam;
