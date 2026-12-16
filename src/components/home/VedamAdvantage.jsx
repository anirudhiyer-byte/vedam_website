"use client";
import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { vedamAdvantageData } from "@/constants/data";

const PURPLE = "#7629fc";

// Simple stroke icons (24x24 viewBox) for the four tabs.
const iconPaths = {
  building: (
    <>
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4M10 10h4M10 14h4M10 18h4" />
    </>
  ),
  rocket: (
    <>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </>
  ),
  terminal: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="m7 9 3 3-3 3M13 15h4" />
    </>
  ),
  branch: (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="8" r="2.5" />
      <path d="M6 8.5v7M18 10.5c0 4-6 3-11 6" />
    </>
  ),
};

const Icon = ({ name, size, color }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {iconPaths[name]}
  </svg>
);

const activeBg = "radial-gradient(120% 220% at 0% 50%, #7629fc 0%, #8a18ff 100%)";

// One tab (desktop) / accordion header (mobile).
const TabButton = ({ item, active, onClick, mobile }) => (
  <Box
    component="button"
    type="button"
    onClick={onClick}
    aria-expanded={active}
    sx={{
      all: "unset",
      boxSizing: "border-box",
      cursor: "pointer",
      width: "100%",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      px: "16px",
      py: "14px",
      borderRadius: mobile ? "16px" : "14px",
      minHeight: mobile ? 67 : "auto",
      border: active ? `1px solid ${PURPLE}` : mobile ? "1px solid transparent" : "1px solid #ecdcff",
      background: active ? activeBg : mobile ? "#e9dcff" : "#f7eeff",
      boxShadow: active ? "2px 2px 20px rgba(118,41,252,0.7)" : "none",
      transition: "background 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease",
      "&:hover": { transform: active ? "none" : "translateX(2px)" },
      "&:focus-visible": { outline: "2px solid #6C10BC", outlineOffset: "2px" },
    }}
  >
    <Box
      sx={{
        width: 34,
        height: 34,
        flexShrink: 0,
        borderRadius: "10px",
        display: "grid",
        placeItems: "center",
        bgcolor: active ? "#fff" : "#e2cbff",
      }}
    >
      <Icon name={item.icon} size={18} color={active ? PURPLE : "#fff"} />
    </Box>
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <Typography
        sx={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 16, lineHeight: 1.35, color: active ? "#fff" : "#8e20ff" }}
      >
        {item.title}
      </Typography>
      <Typography
        sx={{ fontFamily: "Inter, sans-serif", fontSize: 12, lineHeight: 1.35, color: active ? "#fffefe" : "#cfa6fb" }}
      >
        {item.tabSubtitle}
      </Typography>
    </Box>
    <Box
      component="span"
      sx={{
        fontFamily: "Inter, sans-serif",
        fontWeight: 600,
        fontSize: 18,
        lineHeight: 1,
        color: active ? "#fff" : "#8e20ff",
        transform: mobile && active ? "rotate(90deg)" : "none",
        transition: "transform 0.25s ease",
      }}
    >
      ›
    </Box>
  </Box>
);

// Desktop detail panel: finished graphic (title, text and chips baked in).
const DesktopPanel = ({ item }) => (
  <Box
    key={item.key}
    sx={{
      position: "relative",
      width: "100%",
      aspectRatio: "1875 / 1236",
      filter: "drop-shadow(0 10px 24px rgba(118,41,252,0.25))",
      animation: "vaFade 0.3s ease",
      "@keyframes vaFade": { from: { opacity: 0 }, to: { opacity: 1 } },
    }}
  >
    <Image
      src={item.panel}
      alt={`${item.title} — ${item.panelSubtitle}. ${item.description} ${item.chips
        .map((c) => c.label)
        .join(", ")}.`}
      fill
      sizes="(max-width: 1536px) 60vw, 940px"
      style={{ objectFit: "contain" }}
    />
  </Box>
);

// Mobile panel: finished graphic (text + chips baked in), same as desktop.
const MobilePanel = ({ item }) => (
  <Box
    sx={{
      position: "relative",
      width: "100%",
      aspectRatio: item.mobilePanelRatio,
      filter: "drop-shadow(0 10px 24px rgba(118,41,252,0.25))",
    }}
  >
    <Image
      src={item.mobilePanel}
      alt={`${item.title} — ${item.panelSubtitle}. ${item.description} ${item.chips
        .map((c) => c.label)
        .join(", ")}.`}
      fill
      sizes="(max-width: 900px) 100vw, 400px"
      style={{ objectFit: "contain" }}
    />
  </Box>
);

export const VedamAdvantage = () => {
  // Desktop always shows one panel; mobile accordion can be fully collapsed.
  const [openIdx, setOpenIdx] = useState(0);
  const desktopItem = vedamAdvantageData[openIdx ?? 0];

  return (
    <>
      {/* Desktop: tab rail + detail panel */}
      <Box
        sx={{
          display: { xs: "none", md: "grid" },
          gridTemplateColumns: "minmax(300px, 0.565fr) 1fr",
          columnGap: "5%",
          alignItems: "center",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {vedamAdvantageData.map((item, i) => (
            <TabButton key={item.key} item={item} active={(openIdx ?? 0) === i} onClick={() => setOpenIdx(i)} />
          ))}
        </Box>
        <DesktopPanel key={desktopItem.key} item={desktopItem} />
      </Box>

      {/* Mobile: accordion */}
      <Box sx={{ display: { xs: "flex", md: "none" }, flexDirection: "column", gap: "16px" }}>
        {vedamAdvantageData.map((item, i) => (
          <React.Fragment key={item.key}>
            <TabButton
              item={item}
              mobile
              active={openIdx === i}
              onClick={() => setOpenIdx(openIdx === i ? null : i)}
            />
            {openIdx === i && <MobilePanel item={item} />}
          </React.Fragment>
        ))}
      </Box>
    </>
  );
};

export default VedamAdvantage;
