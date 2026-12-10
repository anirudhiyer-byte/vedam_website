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
      borderRadius: "14px",
      border: active ? `1px solid ${PURPLE}` : "1px solid transparent",
      background: active ? activeBg : "#e9dcff",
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
        bgcolor: active ? "#fff" : "rgba(118,41,252,0.28)",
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
        sx={{ fontFamily: "Inter, sans-serif", fontSize: 12, lineHeight: 1.35, color: active ? "#fffefe" : "#d0a1ff" }}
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

// Decorative diagonal bars + glow used on the dark detail panel.
const PanelDecor = () => (
  <>
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        background:
          "radial-gradient(70% 90% at 78% 8%, rgba(118,41,252,0.55) 0%, rgba(118,41,252,0) 70%)",
      }}
    />
    <Box
      sx={{
        position: "absolute",
        right: -70,
        bottom: -150,
        width: 52,
        height: 330,
        bgcolor: PURPLE,
        transform: "rotate(38.65deg)",
        pointerEvents: "none",
      }}
    />
    <Box
      sx={{
        position: "absolute",
        right: -20,
        bottom: -120,
        width: 46,
        height: 330,
        bgcolor: "rgba(118,41,252,0.25)",
        transform: "rotate(38.65deg)",
        pointerEvents: "none",
      }}
    />
  </>
);

const Chips = ({ chips, mobile }) => (
  <Box
    sx={{
      position: "relative",
      display: "flex",
      gap: mobile ? "8.8px" : "19px",
      overflowX: mobile ? "auto" : "visible",
      scrollbarWidth: "none",
      "&::-webkit-scrollbar": { display: "none" },
    }}
  >
    {chips.map((chip) => (
      <Box
        key={chip.label}
        sx={{
          position: "relative",
          flexShrink: 0,
          width: mobile ? 97 : 155,
          aspectRatio: "465 / 423",
        }}
      >
        <Image
          src={chip.img}
          alt={chip.label}
          fill
          sizes={mobile ? "97px" : "155px"}
          style={{ objectFit: "contain" }}
        />
      </Box>
    ))}
  </Box>
);

const DesktopPanel = ({ item }) => (
  <Box
    sx={{
      position: "relative",
      overflow: "hidden",
      bgcolor: "#201a37",
      border: `1px solid ${PURPLE}`,
      borderRadius: "20px",
      boxShadow: "0 0 10px rgba(118,41,252,0.7)",
      p: "38px 38px 34px",
      minHeight: 413,
      color: "#fff",
    }}
  >
    <PanelDecor />
    <Box sx={{ position: "relative", display: "flex", flexDirection: "column", gap: "24px" }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: "16px", mt: "8px" }}>
        <Box
          sx={{
            width: 56,
            height: 56,
            flexShrink: 0,
            borderRadius: "14px",
            display: "grid",
            placeItems: "center",
            bgcolor: "rgba(118,41,252,0.39)",
          }}
        >
          <Icon name={item.icon} size={29} color="#fff" />
        </Box>
        <Box>
          <Typography component="h3" sx={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 22, lineHeight: 1.35 }}>
            {item.title}
          </Typography>
          <Typography sx={{ fontFamily: "Inter, sans-serif", fontSize: 14, lineHeight: 1.35 }}>
            {item.panelSubtitle}
          </Typography>
        </Box>
      </Box>
      <Typography sx={{ fontFamily: "Inter, sans-serif", fontSize: 14, lineHeight: 1.35, maxWidth: 540, minHeight: 57 }}>
        {item.description}
      </Typography>
      <Chips chips={item.chips} />
    </Box>
  </Box>
);

const MobilePanel = ({ item }) => (
  <Box
    sx={{
      position: "relative",
      overflow: "hidden",
      bgcolor: "#201a37",
      border: `1px solid ${PURPLE}`,
      borderRadius: "20px",
      p: "20px 20px 22px",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      gap: "14px",
    }}
  >
    <PanelDecor />
    <Typography sx={{ position: "relative", fontFamily: "Inter, sans-serif", fontSize: 12, lineHeight: "21px" }}>
      {item.description}
    </Typography>
    <Chips chips={item.chips} mobile />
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
          gridTemplateColumns: "minmax(300px, 354px) 1fr",
          columnGap: "40px",
          alignItems: "start",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: "14px", mt: "56px" }}>
          {vedamAdvantageData.map((item, i) => (
            <TabButton key={item.key} item={item} active={(openIdx ?? 0) === i} onClick={() => setOpenIdx(i)} />
          ))}
        </Box>
        <DesktopPanel item={desktopItem} />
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
