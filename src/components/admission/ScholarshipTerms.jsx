import React from "react";
import { Typography } from "@mui/material";

export const ScholarshipTerms = () => (
  <Typography
    sx={{
      mt: { xs: 2, md: 2.5 },
      fontFamily: "Inter, sans-serif",
      fontSize: { xs: 12.5, md: 13 },
      lineHeight: 1.5,
      color: "#475467",
    }}
  >
    All scholarships apply to tuition fees only (hostel and mess excluded). To retain a scholarship, you must maintain at least 75% attendance and 75% marks each year.
  </Typography>
);

export default ScholarshipTerms;
