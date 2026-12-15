"use client";

import React, { useState, useRef, useEffect } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import { OutcomeDisclaimer } from "@/components/common/OutcomeDisclaimer";

// ─────────────────────────────────────────────────────────────────────────────
// Shared design tokens
// ─────────────────────────────────────────────────────────────────────────────
const gradientText = {
    background: "linear-gradient(90deg, #FB7F05 0%, #6C10BC 42%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    fontFamily: "Inter, sans-serif",
    fontWeight: 700,
    fontSize: { xs: "20px", md: "36px" },
    lineHeight: 1.2,
    letterSpacing: { xs: "-0.4px", md: "-0.72px" },
    display: "inline-block",
};

const bodyText = {
    fontFamily: "Inter, sans-serif",
    fontWeight: 600,
    fontSize: { xs: "12px", md: "16px" },
    color: "#1E1E1E",
    lineHeight: 1.6,
    letterSpacing: { xs: "-0.2px", md: "-0.32px" },
};

// Every section gets this — nothing bleeds edge-to-edge
const homePageWidth = {
    maxWidth: "1280px",
    width: { xs: "100%", md: "1024px", xl: "1280px" },
    mx: "auto",
    boxSizing: "border-box",
};

const sectionPad = {
    ...homePageWidth,
    px: "10px",
    py: { xs: "20px", md: "40px" },
};

const visuallyHidden = {
    position: "absolute",
    width: 1,
    height: 1,
    overflow: "hidden",
    clip: "rect(0 0 0 0)",
    whiteSpace: "nowrap",
};

// ─────────────────────────────────────────────────────────────────────────────
// StatCards — reusable for both placement and tech expertise sections
// ─────────────────────────────────────────────────────────────────────────────

function StatCards1({ stats }) {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "row",
                gap: { xs: "10px", md: "16px" },
            }}
        >
            {stats.map((s, i) => (
                <Box
                    key={i}
                    sx={{
                        flex: 1,
                        minWidth: 0,
                        p: { xs: "10px", md: "20px" },
                        bgcolor: "#F9F2FF",
                        borderRadius: { xs: "10px", md: "14px" },
                    }}
                >
                    <Typography
                        sx={{
                            fontFamily: "Inter, sans-serif",
                            fontWeight: 800,
                            color: "#6C10BC",
                            fontSize: { xs: "16px", md: "32px" },
                            lineHeight: 1.3,
                            mb: "6px",
                        }}
                    >
                        {s.num}
                    </Typography>
                    <Typography
                        sx={{
                            fontFamily: "Inter, sans-serif",
                            fontWeight: 500,
                            color: "#838383",
                            fontSize: { xs: "10px", md: "20px" },
                            lineHeight: 1.5,
                        }}
                    >
                        {s.label}
                    </Typography>
                </Box>
            ))}
        </Box>
    );
}

function StatCards({ stats }) {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                gap: { xs: "10px", md: "16px" },
            }}
        >
            {stats.map((s, i) => (
                <Box
                    key={i}
                    sx={{
                        flex: 1,
                        minWidth: 0,
                        px: { xs: "14px", md: "20px" },
                        py: { xs: "12px", md: "24px" },
                        bgcolor: "#F6F6F6",
                        borderRadius: { xs: "10px", md: "14px" },
                    }}
                >
                    <Typography
                        sx={{
                            fontFamily: "Inter, sans-serif",
                            fontWeight: 800,
                            color: "#8800FF",
                            fontSize: { xs: "16px", md: "24px" },
                            lineHeight: 1.3,
                            mb: "6px",
                        }}
                    >
                        {s.num}
                    </Typography>
                    <Typography
                        sx={{
                            fontFamily: "Inter, sans-serif",
                            fontWeight: 500,
                            color: "#838383",
                            fontSize: { xs: "12px", md: "20px" },
                            lineHeight: 1.5,
                        }}
                    >
                        {s.label}
                    </Typography>
                </Box>
            ))}
        </Box>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// LogoMarquee — RAF-based infinite marquee for placement partner logos (mobile)
// ─────────────────────────────────────────────────────────────────────────────
function LogoMarquee({ logos }) {
    const trackRef = useRef(null);
    const animIdRef = useRef(null);
    const posRef = useRef(0);
    const pausedRef = useRef(false);

    useEffect(() => {
        const track = trackRef.current;
        if (!track || logos.length === 0) return;

        const speed = 0.6;

        const animate = () => {
            if (!pausedRef.current) {
                posRef.current -= speed;
                const halfWidth = track.scrollWidth / 2;
                if (Math.abs(posRef.current) >= halfWidth) {
                    posRef.current = 0;
                }
                track.style.transform = `translateX(${posRef.current}px)`;
            }
            animIdRef.current = requestAnimationFrame(animate);
        };

        animIdRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animIdRef.current);
    }, [logos]);

    // Triple-duplicate for a seamless loop even on wider mobile screens
    const repeated = [...logos, ...logos, ...logos];

    return (
        <Box
            sx={{
                overflow: "hidden",
                maskImage:
                    "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
                WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
            }}
            onMouseEnter={() => {
                pausedRef.current = true;
            }}
            onMouseLeave={() => {
                pausedRef.current = false;
            }}
        >
            <Box
                ref={trackRef}
                sx={{
                    display: "inline-flex",
                    gap: { xs: "36px", md: "48px" },
                    alignItems: "center",
                    flexWrap: "nowrap",
                    willChange: "transform",
                }}
            >
                {repeated.map(({ src, alt }, i) => (
                    <Box
                        key={`${alt}-${i}`}
                        component="img"
                        src={src}
                        alt={alt}
                        sx={{
                            height: { xs: "16px", md: "32px" },
                            width: "auto",
                            objectFit: "contain",
                            flexShrink: 0,
                            opacity: 0.85,
                            transition: "opacity 0.2s",
                            "&:hover": { opacity: 1 },
                        }}
                    />
                ))}
            </Box>
        </Box>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// TestimonialCard
// ─────────────────────────────────────────────────────────────────────────────
function TestimonialCard({ item }) {
    const hiddenHeadingSuffix = item.heading?.startsWith(item.name)
        ? item.heading.slice(item.name.length)
        : "";

    return (
        <Box
            sx={{
                flexShrink: 0,
                width: { xs: "281px", md: "330px" },
                height: { xs: "286px", md: "348px" },
                border: "1px solid #00000033",
                borderRadius: { xs: "12px", md: "16px" },
                p: { xs: "20px", md: "20px" },
                display: "flex",
                flexDirection: "column",
                gap: { xs: "10px", md: "14px" },
                bgcolor: "#fff",
                boxShadow: "0 2px 12px rgba(108,16,188,0.06)",
            }}
        >
            <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Box
                    component="img"
                    src={item.photo}
                    alt={item.name}
                    sx={{
                        width: { xs: "60px", md: "60px" },
                        height: { xs: "60px", md: "60px" },
                        borderRadius: "50%",
                        objectFit: "cover",
                        flexShrink: 0,
                        bgcolor: "rgba(108,16,188,0.1)",
                    }}
                />
                <Box>
                    <Typography
                        component="h3"
                        sx={{
                            fontFamily: "Inter, sans-serif",
                            fontWeight: 700,
                            fontSize: { xs: "18px", md: "18px" },
                            color: "#1E1E1E",
                            lineHeight: "22px",
                            m: 0,
                        }}
                    >
                        {item.name}
                        {hiddenHeadingSuffix && (
                            <Box component="span" sx={visuallyHidden}>
                                {hiddenHeadingSuffix}
                            </Box>
                        )}
                    </Typography>
                    <Typography
                        sx={{
                            fontFamily: "Inter, sans-serif",
                            fontWeight: 500,
                            fontSize: { xs: "16px", md: "16px" },
                            color: "#838383",
                            lineHeight: "24px",
                        }}
                    >
                        {item.role}
                    </Typography>
                </Box>
            </Box>

            <Typography
                sx={{
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 500,
                    fontSize: { xs: "12px", md: "16px" },
                    color: "#838383",
                    flex: 1,
                }}
            >
                {item.quote}
            </Typography>

            <Box
                component="img"
                src={item.companyLogo}
                alt={item.company}
                sx={{
                    height: { xs: "22px", md: "28px" },
                    width: "auto",
                    objectFit: "contain",
                    alignSelf: "flex-start",
                }}
            />
        </Box>
    );
}

function getYouTubeVideoId(url = "") {
    const patterns = [
        /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([^&?/]+)/,
        /^([^&?/]+)$/,
    ];

    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match?.[1]) return match[1];
    }

    return null;
}

function getYouTubeEmbedUrl(url) {
    const videoId = getYouTubeVideoId(url);
    return videoId
        ? `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&rel=0&modestbranding=1`
        : null;
}

function getYouTubeThumbnailUrl(video) {
    const videoId = getYouTubeVideoId(video.videoUrl);
    return video.thumbnail ?? (videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : "");
}

function OutcomesVideoSection({ section }) {
    const scrollRef = useRef(null);
    const [activeVideo, setActiveVideo] = useState(null);

    if (!section?.videos?.length) return null;

    const scrollVideos = (dir) => {
        scrollRef.current?.scrollBy({
            left: dir === "left" ? -440 : 440,
            behavior: "smooth",
        });
    };

    return (
        <Box
            sx={{
                ...sectionPad,
                display: "flex",
                flexDirection: "column",
                gap: { xs: "12px", md: "24px" },
            }}
        >
            <Typography component="h2" sx={gradientText}>
                {section.heading}
            </Typography>

            <Box sx={{ position: "relative" }}>
                <IconButton
                    aria-label="Scroll outcomes videos left"
                    onClick={() => scrollVideos("left")}
                    sx={{
                        display: { xs: "none", md: "flex" },
                        position: "absolute",
                        left: 0,
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 2,
                        bgcolor: "#fff",
                        boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
                        border: "1px solid rgba(108,16,188,0.2)",
                        "&:hover": { bgcolor: "#fff" },
                    }}
                >
                    <ChevronLeftIcon sx={{ color: "#6C10BC" }} />
                </IconButton>

                <IconButton
                    aria-label="Scroll outcomes videos right"
                    onClick={() => scrollVideos("right")}
                    sx={{
                        display: { xs: "none", md: "flex" },
                        position: "absolute",
                        right: 0,
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 2,
                        bgcolor: "#fff",
                        boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
                        border: "1px solid rgba(108,16,188,0.2)",
                        "&:hover": { bgcolor: "#fff" },
                    }}
                >
                    <ChevronRightIcon sx={{ color: "#6C10BC" }} />
                </IconButton>

                <Box
                    ref={scrollRef}
                    sx={{
                        display: "flex",
                        flexDirection: { xs: "column", md: "row" },
                        gap: { xs: "12px", md: "20px" },
                        overflowX: { xs: "visible", md: "auto" },
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                        "&::-webkit-scrollbar": { display: "none" },
                        px: { xs: 0, md: "44px" },
                    }}
                >
                    {section.videos.map((video) => {
                        const embedUrl = getYouTubeEmbedUrl(video.videoUrl);
                        const thumbnail = getYouTubeThumbnailUrl(video);
                        const thumbnailMobile = video.thumbnailMobile ?? thumbnail;
                        const isActive = activeVideo === video.id;

                        return (
                            <Box
                                key={video.id}
                                sx={{
                                    flexShrink: 0,
                                    width: { xs: "100%", md: "420px" },
                                    aspectRatio: "16 / 9",
                                    borderRadius: { xs: "14px", md: "16px" },
                                    overflow: "hidden",
                                    bgcolor: "#000",
                                    boxShadow: "0 10px 24px rgba(0,0,0,0.08)",
                                }}
                            >
                                {isActive && embedUrl ? (
                                    <Box
                                        component="iframe"
                                        src={embedUrl}
                                        title={video.title}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        allowFullScreen
                                        sx={{
                                            display: "block",
                                            width: "100%",
                                            height: "100%",
                                            border: 0,
                                        }}
                                    />
                                ) : (
                                    <Box
                                        component="button"
                                        type="button"
                                        onClick={() => setActiveVideo(video.id)}
                                        aria-label={`Play ${video.title}`}
                                        sx={{
                                            width: "100%",
                                            height: "100%",
                                            border: 0,
                                            p: 0,
                                            cursor: "pointer",
                                            position: "relative",
                                            backgroundImage: {
                                                xs: `url(${thumbnailMobile})`,
                                                md: `url(${thumbnail})`,
                                            },
                                            backgroundSize: "cover",
                                            backgroundPosition: "center",
                                            backgroundRepeat: "no-repeat",
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                position: "absolute",
                                                top: "50%",
                                                left: "50%",
                                                transform: "translate(-50%, -50%)",
                                                width: { xs: 58, md: 66 },
                                                height: { xs: 58, md: 66 },
                                                borderRadius: "50%",
                                                bgcolor: "rgba(0,0,0,0.6)",
                                                color: "#fff",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                transition: "all 0.25s ease",
                                                "&:hover": {
                                                    bgcolor: "rgba(0,0,0,0.8)",
                                                    transform: "translate(-50%, -50%) scale(1.08)",
                                                },
                                            }}
                                        >
                                            <PlayArrowRoundedIcon sx={{ fontSize: { xs: 40, md: 48 } }} />
                                        </Box>
                                    </Box>
                                )}
                            </Box>
                        );
                    })}
                </Box>
            </Box>
        </Box>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// PlacementsPage
// ─────────────────────────────────────────────────────────────────────────────
export default function PlacementsPage({ config }) {
    const scrollRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const [playHeroVideo, setPlayHeroVideo] = useState(false);

    const { hero, placementExpertise, techExpertise, testimonials, outcomesInVedam, globalOutcomes, internships } =
        config;

    const handleScroll = (dir) => {
        const el = scrollRef.current;
        if (!el) return;
        el.scrollBy({ left: dir === "left" ? -360 : 360, behavior: "smooth" });
        setTimeout(() => {
            setCanScrollLeft(el.scrollLeft > 0);
            setCanScrollRight(el.scrollLeft + el.offsetWidth < el.scrollWidth - 4);
        }, 350);
    };

    return (
        <Box sx={{ bgcolor: "#fff", display: "flex", flexDirection: "column", width: "100%", maxWidth: "100%", overflowX: "hidden" }}>

            {/* ── 1. HERO ───────────────────────────────────────────────────── */}
            <Box
                sx={{
                    ...sectionPad,
                    pt: { xs: "12px", md: "124px" },
                    pb: { xs: "12px", md: "24px" },
                }}
            >
                <Box
                    sx={{
                        width: "100%",
                        aspectRatio: { xs: "16 / 9", md: "16 / 9" },
                        borderRadius: { xs: "14px", md: "24px" },
                        overflow: "hidden",
                        bgcolor: "#000",
                    }}
                >
                    {playHeroVideo ? (
                        <Box
                            component="iframe"
                            src={`https://www.youtube.com/embed/${hero.videoId}?autoplay=1&rel=0&modestbranding=1`}
                            title="Your Tech Journey, Powered by Vedam"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            sx={{
                                display: "block",
                                width: "100%",
                                height: "100%",
                                border: 0,
                            }}
                        />
                    ) : (
                        <Box
                            component="button"
                            type="button"
                            onClick={() => setPlayHeroVideo(true)}
                            aria-label="Play placement video"
                            sx={{
                                width: "100%",
                                height: "100%",
                                border: 0,
                                p: 0,
                                cursor: "pointer",
                                position: "relative",
                                backgroundImage: `url(${hero.videoThumbnail})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                backgroundRepeat: "no-repeat",
                            }}
                        >
                            <Box
                                sx={{
                                    position: "absolute",
                                    top: "50%",
                                    left: "50%",
                                    transform: "translate(-50%, -50%)",
                                    width: { xs: 58, md: 76 },
                                    height: { xs: 58, md: 76 },
                                    borderRadius: "50%",
                                    bgcolor: "rgba(0,0,0,0.6)",
                                    color: "#fff",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    transition: "all 0.25s ease",
                                    "&:hover": {
                                        bgcolor: "rgba(0,0,0,0.8)",
                                        transform: "translate(-50%, -50%) scale(1.08)",
                                    },
                                }}
                            >
                                <PlayArrowRoundedIcon sx={{ fontSize: { xs: 40, md: 54 } }} />
                            </Box>
                        </Box>
                    )}
                </Box>
            </Box>

            {/* ── 2. PROVEN PLACEMENT EXPERTISE ───────────────────────────── */}
            <Box
                sx={{
                    ...sectionPad,
                    display: "flex",
                    flexDirection: "column",
                    gap: { xs: "12px", md: "20px" },
                }}
            >
                <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <Typography component="h1" sx={gradientText}>{placementExpertise.heading}</Typography>
                    <Typography sx={{ ...bodyText, fontWeight: 400, fontSize: { xs: "10px", md: "12px" }, color: "#667085", maxWidth: 840 }}>
                        {placementExpertise.description}
                    </Typography>
                </Box>

                {/* ── Stat cards ── */}
                <StatCards1 stats={placementExpertise.stats} />
                <OutcomeDisclaimer />

                {/* Pre-designed image */}
                <Box
                    component="img"
                    src={placementExpertise.imageDesktop}
                    alt="Placement expertise"
                    sx={{
                        display: { xs: "none", md: "block" },
                        width: "100%",
                        height: "auto",
                        borderRadius: "16px",
                    }}
                />
                <Box
                    component="img"
                    src={placementExpertise.imageMobile}
                    alt="Placement expertise"
                    sx={{
                        display: { xs: "block", md: "none" },
                        width: "100%",
                        height: "auto",
                        borderRadius: "10px",
                    }}
                />

                {/* Placement Partners */}
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: { xs: "14px", md: "20px" },
                        mt: "40px",
                    }}
                >
                    <Typography
                        component="h3"
                        sx={{
                            fontFamily: "Inter, sans-serif",
                            fontWeight: 700,
                            fontSize: { xs: "16px", md: "24px" },
                            color: "#6C10BC",
                        }}
                    >
                        {placementExpertise.partners.heading}
                    </Typography>

                    {/* Infinite marquee for both mobile and desktop */}
                    <LogoMarquee logos={placementExpertise.partners.logos} />
                </Box>
            </Box>

            {/* ── 3. PROVEN TECH EXPERTISE ─────────────────────────────────── */}
            <Box
                sx={{
                    ...sectionPad,
                    display: "flex",
                    flexDirection: "column",
                    gap: { xs: "12px", md: "24px" },
                }}
            >
                <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <Typography component="h2" sx={gradientText}>{techExpertise.heading}</Typography>
                    <Typography sx={{ ...bodyText, maxWidth: 840 }}>
                        {techExpertise.description}
                    </Typography>
                </Box>

                {/* ── Stat cards ── */}
                <StatCards stats={techExpertise.stats} />
                <OutcomeDisclaimer />
            </Box>

            {/* ── 4. TESTIMONIALS ──────────────────────────────────────────── */}
            <Box
                sx={{
                    ...homePageWidth,
                    px: "10px",
                    display: "flex",
                    flexDirection: "column",
                    gap: { xs: "20px", md: "20px" },
                }}
            >
                <Typography
                    component="h3"
                    sx={{
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 700,
                        fontSize: { xs: "20px", md: "24px" },
                        color: "#6C10BC",
                        letterSpacing: { xs: "-0.32px", md: "-0.48px" },
                    }}
                >
                    {testimonials.heading}
                </Typography>

                {testimonials.intro && (
                    <Typography
                        sx={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: { xs: "12px", md: "14px" },
                            lineHeight: 1.5,
                            color: "#475467",
                            mt: "-8px",
                        }}
                    >
                        {testimonials.intro}
                    </Typography>
                )}

                <Box sx={{ position: "relative" }}>
                    {canScrollLeft && (
                        <Box
                            onClick={() => handleScroll("left")}
                            sx={{
                                display: { xs: "none", md: "flex" },
                                position: "absolute",
                                left: 8,
                                top: "50%",
                                transform: "translateY(-50%)",
                                zIndex: 2,
                                width: 40,
                                height: 40,
                                borderRadius: "50%",
                                bgcolor: "#fff",
                                boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                border: "1px solid rgba(108,16,188,0.2)",
                            }}
                        >
                            <ChevronLeftIcon sx={{ color: "#6C10BC" }} />
                        </Box>
                    )}
                    {canScrollRight && (
                        <Box
                            onClick={() => handleScroll("right")}
                            sx={{
                                display: { xs: "none", md: "flex" },
                                position: "absolute",
                                right: 8,
                                top: "50%",
                                transform: "translateY(-50%)",
                                zIndex: 2,
                                width: 40,
                                height: 40,
                                borderRadius: "50%",
                                bgcolor: "#fff",
                                boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                border: "1px solid rgba(108,16,188,0.2)",
                            }}
                        >
                            <ChevronRightIcon sx={{ color: "#6C10BC" }} />
                        </Box>
                    )}

                    <Box
                        ref={scrollRef}
                        onScroll={(e) => {
                            const el = e.currentTarget;
                            setCanScrollLeft(el.scrollLeft > 0);
                            setCanScrollRight(
                                el.scrollLeft + el.offsetWidth < el.scrollWidth - 4
                            );
                        }}
                        sx={{
                            display: "flex",
                            gap: { xs: "10px", md: "16px" },
                            overflowX: "auto",
                            maxWidth: "100%",
                            scrollbarWidth: "none",
                            msOverflowStyle: "none",
                            "&::-webkit-scrollbar": { display: "none" },
                            pb: "4px",
                        }}
                    >
                        {testimonials.items.map((item) => (
                            <TestimonialCard key={item.name} item={item} />
                        ))}
                    </Box>
                </Box>
            </Box>

            <OutcomesVideoSection section={outcomesInVedam} />

            {/* ── 5. GLOBAL OUTCOMES ───────────────────────────────────────── */}
            <Box
                sx={{
                    ...sectionPad,
                    display: "flex",
                    flexDirection: "column",
                    gap: { xs: "12px", md: "24px" },
                }}
            >
                <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <Typography component="h2" sx={gradientText}>{globalOutcomes.heading}</Typography>
                    {globalOutcomes.subheading && (
                        <Typography
                            sx={{
                                fontFamily: "Inter, sans-serif",
                                fontWeight: 600,
                                fontSize: { xs: "12px", md: "16px" },
                                color: "#1E1E1E",
                            }}
                        >
                            {globalOutcomes.subheading}
                        </Typography>
                    )}
                </Box>

                {/* Desktop: side by side */}
                <Box sx={{ display: { xs: "none", md: "flex" }, gap: "16px" }}>
                    {globalOutcomes.cards.map((card, i) => (
                        <Box key={i} sx={{ flex: "1 1 0", minWidth: 0, position: "relative" }}>
                            <Typography component="h3" sx={visuallyHidden}>{card.heading}</Typography>
                            <Box
                                component="img"
                                src={card.desktop}
                                alt={card.alt}
                                sx={{
                                    width: "100%",
                                    height: "auto",
                                    borderRadius: "20px",
                                    objectFit: "cover",
                                }}
                            />
                        </Box>
                    ))}
                </Box>

                {/* Mobile: stacked */}
                <Box
                    sx={{
                        display: { xs: "flex", md: "none" },
                        flexDirection: "column",
                        gap: "10px",
                    }}
                >
                    {globalOutcomes.cards.map((card, i) => (
                        <Box key={i} sx={{ position: "relative" }}>
                            <Typography component="h3" sx={visuallyHidden}>{card.heading}</Typography>
                            <Box
                                component="img"
                                src={card.mobile}
                                alt={card.alt}
                                sx={{
                                    width: "100%",
                                    height: "auto",
                                    borderRadius: "12px",
                                    objectFit: "cover",
                                }}
                            />
                        </Box>
                    ))}
                </Box>

                <OutcomeDisclaimer />
            </Box>

            {/* ── 6. INTERNSHIPS IN FIRST YEAR ─────────────────────────────── */}
            <Box
                sx={{
                    ...homePageWidth,
                    px: "10px",
                    pb: { xs: "20px", md: "40px" },
                    display: "flex",
                    flexDirection: "column",
                    gap: { xs: "12px", md: "24px" },
                }}
            >
                <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <Typography component="h2" sx={gradientText}>{internships.heading}</Typography>
                    <Typography
                        sx={{
                            fontFamily: "Inter, sans-serif",
                            fontWeight: 600,
                            fontSize: { xs: "12px", md: "16px" },
                            color: "#1E1E1E",
                        }}
                    >
                        {internships.subheading}
                    </Typography>
                </Box>

                {/* Desktop: 2 per row */}
                <Box
                    sx={{
                        display: { xs: "none", md: "grid" },
                        gridTemplateColumns: "1fr 1fr",
                        gap: "16px",
                    }}
                >
                    {internships.items.map((item, i) => (
                        <Box key={i} sx={{ position: "relative" }}>
                            <Typography component="h3" sx={visuallyHidden}>{item.heading}</Typography>
                            <Box
                                component="img"
                                src={item.desktop}
                                alt={item.alt}
                                sx={{
                                    width: "80%",
                                    height: "auto",
                                    borderRadius: "14px",
                                    objectFit: "cover",
                                    display: "block",
                                }}
                            />
                        </Box>
                    ))}
                </Box>

                {/* Mobile: 1 per row stacked */}
                <Box
                    sx={{
                        display: { xs: "flex", md: "none" },
                        flexDirection: "column",
                        gap: "10px",
                    }}
                >
                    {internships.items.map((item, i) => (
                        <Box key={i} sx={{ position: "relative" }}>
                            <Typography component="h3" sx={visuallyHidden}>{item.heading}</Typography>
                            <Box
                                component="img"
                                src={item.mobile}
                                alt={item.alt}
                                sx={{
                                    width: "100%",
                                    height: "auto",
                                    borderRadius: "10px",
                                    objectFit: "cover",
                                    display: "block",
                                }}
                            />
                        </Box>
                    ))}
                </Box>

                <OutcomeDisclaimer />
            </Box>

        </Box>
    );
}
