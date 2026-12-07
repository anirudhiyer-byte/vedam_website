import React from "react";
import { Box, Typography } from "@mui/material";
import { ScholarshipTerms } from "./ScholarshipTerms";
import { ScholarshipHoverCard } from "./ScholarshipHoverCard";

const scholarships = {
  description: "Talent shouldn't wait on finances. Vedam rewards merit, achievement, and potential — with scholarships that make the best education accessible to the best students.",
  items: [
    { title: "Merit Based Scholarship", percent: "Upto 100%", cardImg: "/img/program/scholarship-card-merit.webp", hoverText: "Decided on your overall application: VSAT score, Class 12 / JEE performance and your personal interview." },
    { title: "Women in Tech Scholarship", percent: "Upto 20%", cardImg: "/img/program/scholarship-card-women.webp", hoverText: "Awarded to eligible women applicants on the strength of their overall profile." },
    { title: "Need Based Scholarship", percent: "Upto 30%", cardImg: "/img/program/scholarship-card-need.webp", hoverText: "Granted against the required proof-of-need documents." },
  ],
};

export const ScholarshipProgram = () => {
  const { description, items } = scholarships;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        marginTop: "-32px",
        marginBottom: "-32px",
        padding: { xs: "24px 0", md: "32px 0" },
      }}
    >
      {/* Description */}
      <Typography
        sx={{
          fontSize: { xs: "14px", md: "16px" },
          color: "#1E1E1E",
          fontFamily: "Inter",
          fontWeight: 400,
          lineHeight: "150%",
          marginBottom: { xs: "12px", md: "16px" },
        }}
      >
        {description}
      </Typography>

      {/* ── Mobile cards ── */}
      <Box sx={{ display: { xs: "flex", md: "none" }, flexDirection: "column", gap: "4px" }}>
        {items.map(({ title, percent, hoverText, cardImg }) => (
          <Box
            key={title}
            sx={{
              bgcolor: "#201A37",
              border: "0.216px solid rgba(132,132,132,0.5)",
              borderRadius: "10px",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              px: "10px",
              py: "6px",
            }}
          >
            <Box
              component="img"
              src={cardImg}
              alt={title}
              sx={{
                width: "84px",
                height: "84px",
                objectFit: "cover",
                objectPosition: "50% 38%",
                flexShrink: 0,
                transform: "scale(1.15)",
                WebkitMaskImage: "radial-gradient(circle at center, #000 45%, transparent 72%)",
                maskImage: "radial-gradient(circle at center, #000 45%, transparent 72%)",
              }}
            />
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                sx={{
                  fontFamily: "Inter",
                  fontWeight: 700,
                  color: "white",
                  fontSize: "10px",
                  letterSpacing: "-0.2px",
                  lineHeight: 1.2,
                  mb: "4px",
                }}
              >
                {`${title} (${percent})`}
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Inter",
                  fontWeight: 500,
                  color: "white",
                  fontSize: "8px",
                  letterSpacing: "-0.16px",
                  lineHeight: 1.2,
                }}
              >
                {hoverText}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>

      {/* ── Desktop cards ── */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flexDirection: "row",
          gap: "20px",
          justifyContent: "space-between",
        }}
      >
        {items.map(({ title, percent, hoverText, cardImg }) => (
          <ScholarshipHoverCard key={title} title={title} percent={percent} hoverText={hoverText} img={cardImg} />
        ))}
      </Box>

      <ScholarshipTerms />
    </Box>
  );
};