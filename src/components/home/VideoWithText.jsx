"use client";
import React from "react";
import { Box, Typography } from "@mui/material";
import Button from "@mui/material/Button";

export const VideoWithText = ({ title, subtitle, isImg, videoUrl, imageUrl, imageAlt = "Vedam School of Technology - 4-year CS & AI program, BTech degree by UGC-approved universities" }) => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "95vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        aspectRatio: "16/9",
        minHeight: "100vh",
        backgroundColor: "#000",

      }}
    >
      {/* Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          zIndex: 1,
        }}
      />

      {/* Background Media */}
      {!isImg ? (
        <>
          {/* Background Video — now plays on mobile and desktop
              (muted + playsInline lets it autoplay on phones; the poster
              image shows instantly while the video loads) */}
          <Box
            sx={{
              display: "block",
              position: "absolute",
              inset: 0,
              zIndex: 0,
            }}
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster="/img/college-poster.webp"
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            >
              {/* Optimized 20s Video Sources */}
              <source
                src="/vid/videoBgOptimized20s.webm"
                type="video/webm"
              />

              <source
                src="/vid/videoBgOptimized20s.mp4"
                type="video/mp4"
              />

              Your browser does not support the video tag.
            </video>
          </Box>
        </>
      ) : (
        <img
          src={imageUrl || "/img/life_vedam_bg.webp"}
          fetchPriority="high"
          alt={imageAlt}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
          className="responsive-image"
        />
      )}

      {/* Content Container */}
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          color: "white",
          textAlign: "center",
          padding: { xs: "20px", md: "40px" },
          maxWidth: { xs: "90%", sm: "80%", md: "70%", lg: "60%" },
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transform: "translateY(-20px)",
        }}
      >
        {/* Title with Animation */}
        <Typography
          component="h1"
          variant="h1"
          sx={{
            fontWeight: "bold",
            whiteSpace: "pre-line",
            fontFamily: "Inter",
            fontSize: {
              xs: "1.75rem",
              sm: "2.25rem",
              md: "2.75rem",
              lg: "3.5rem",
            },
            lineHeight: {
              xs: "2rem",
              sm: "2.5rem",
              md: "3rem",
              lg: "3.75rem",
            },
            marginBottom: { xs: "1rem", md: "1.5rem" },
            textAlign: "center",
            maxWidth: "100%",
            animation: "slideDownFadeIn 1.2s ease-out forwards",
            "@keyframes slideDownFadeIn": {
              "0%": {
                opacity: 0,
              },
              "100%": {
                opacity: 1,
              },
            },
          }}
        >
          {title}
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{
            marginBottom: { xs: "1.5rem", md: "2rem" },
            fontFamily: "Inter",
            fontSize: {
              xs: "1rem",
              sm: "1.125rem",
              md: "1.25rem",
              lg: "1.5rem",
            },
            fontWeight: 400,
            textAlign: "center",
            maxWidth: "100%",
            lineHeight: 1.5,
          }}
        >
          {subtitle}
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "center",
            alignItems: "center",
            gap: { xs: "1rem", sm: "1.5rem" },
            width: "100%",
            maxWidth: "500px",
          }}
        >
          <Button
            sx={{
              position: "relative",
              fontSize: { xs: "0.875rem", sm: "1rem" },
              color: "#FFFFFF",
              order: { xs: 1, sm: 2 },
              backgroundColor: "transparent",
              borderRadius: "14px",
              padding: {
                xs: "12px 28px",
                sm: "14px 38px",
              },
              minWidth: {
                xs: "190px",
                sm: "auto",
              },
              textTransform: "none",
              transition:
                "transform 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease",
              // Thin orange→purple gradient border over a fully transparent fill
              "&::before": {
                content: '""',
                position: "absolute",
                inset: 0,
                padding: "1.5px",
                borderRadius: "inherit",
                background:
                  "linear-gradient(95deg, #FB7F05 0%, #6C10BC 100%)",
                WebkitMask:
                  "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
                pointerEvents: "none",
              },
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                transform: "translateY(-2px)",
                boxShadow: "0 4px 20px rgba(108, 16, 188, 0.3)",
              },
            }}
            href="https://one.vedam.org/apply?utm_source=vedam_website&utm_medium=home_video&utm_campaign=vsat_apply"
            target="_blank"
          >
            Apply Now
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
