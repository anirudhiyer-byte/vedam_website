import { AIYear1 } from "@/components/home/AIFirstCurriculum/AIYear1";
import { AIYear2 } from "@/components/home/AIFirstCurriculum/AIYear2";
import { AIYear3 } from "@/components/home/AIFirstCurriculum/AIYear3";
import { AIYear4 } from "@/components/home/AIFirstCurriculum/AIYear4";
import AI1 from "@/components/life/ScrollComponent/AI1";
import Robotics2 from "@/components/life/ScrollComponent/Robotics2";
import Drone3 from "@/components/life/ScrollComponent/Drone3";
import Vc4 from "@/components/life/ScrollComponent/Vc4";
import Project5 from "@/components/life/ScrollComponent/Project5";
import Image from "next/image";

export const testimonialData = [
  {
    image: "/img/testimonials/img1.webp",
    text: `My experience at Vedam School of Technology so far has been nothing short of mesmerizing. 🌟
      From the very first day, I felt a sense of belonging, surrounded by mentors who genuinely care, peers who constantly inspire, and an environment that encourages curiosity and innovation.
`,
    name: "Nishtha Vadhwani",
    designation: "Student at Vedam",
    linkedInUrl: "https://www.linkedin.com/in/nishtha-vadhwani-9a95a2219/",
  },
  {
    image: "/img/testimonials/img2.webp",
    text: `My journey at Vedam School of Technology has been truly enriching. I’ve had the opportunity to learn many new things and grow both academically and personally. The guidance from our mentors has been extremely valuable. They don’t just teach, they guide like seniors who genuinely care about our progress and well-being.
`,
    name: "Sharav Yadav",
    designation: "Student at Vedam",
    linkedInUrl: "https://www.linkedin.com/in/sharav-yadav-s52/",
  },
  {
    image: "/img/testimonials/img3.webp",
    text: `My first 100 days at Vedam School of Technology have been full of learning and new experiences. The supportive environment, hands-on sessions, and encouraging faculty have helped me grow both technically and personally. I’ve learned to think more practically, collaborate better, and stay curious about new technologies.`,
    name: "Awaneesh Gupta",
    designation: "Student at Vedam",
    linkedInUrl: "https://www.linkedin.com/in/awaneesh-gupta/",
  },
  {
    image: "/img/testimonials/img4.webp",
    text: `My journey at Vedam has been truly transformative! Under the guidance of Subhesh Sir, we’ve grown from learners to builders ; creating real-world projects and products for Vedam students. Problem-solving in DSA now feels effortless and genuinely fun!`,
    name: "Sidhant Pande",
    designation: "Student at Vedam",
    linkedInUrl: "https://www.linkedin.com/in/sidhantpande/",
  },
  {
    image: "/img/testimonials/img5.webp",
    text: `My experience at Vedam has been amazing! With mentors like Subhesh Sir and Rupesh Sir for DSA, Prasanna Sir for Web Development, and Pankaj Sir for Math, learning has been truly engaging. The contests make learning fun, and I’m excited for the next four years to be as incredible as these first few months!`,
    name: "Aayush Bhatt",
    designation: "Student at Vedam",
    linkedInUrl: "https://www.linkedin.com/in/aayush-bhatt217/",
  },
  {
    image: "/img/testimonials/img6.webp",
    text: `My academic journey at Vedam has been truly enriching! From Shubesh Sir’s Java classes to Prasanna Sir’s creative web sessions and Anuj Khanna Sir’s engaging communication classes — every lesson has boosted my skills and confidence`,
    name: "Aaradhy Chinche",
    designation: "Student at Vedam",
    linkedInUrl: "https://www.linkedin.com/in/aaradhy-chinche/",
  },
  {
    image: "/img/testimonials/img7.webp",
    text: `So far it has been a great journey .I have enjoyed the activities and club events .The teacher are amazing ,especially Subhesh sir's class is the most interesting. I solved more than 60 dsa problems and its not been as hard as i was told on internet, special thanks to subhesh sir for that.`,
    name: "Krishiv Mahajan",
    designation: "Student at Vedam",
    linkedInUrl: "https://www.linkedin.com/in/krishiv-mahajan/",
  },
  {
    image: "/img/testimonials/img8.webp",
    text: `It has been really good experience , got to know a lot about tech since I joined this college and get to know a lot of things even everyday. I am able to really see the advantage which Vedam promised that it would be really good learning through Industry Based Mentors and thats the same case.`,
    name: "Navneet Singh",
    designation: "Student at Vedam",
    linkedInUrl: "https://www.linkedin.com/in/navneet-singh7307/",
  },
];

export const expertsData = [
  {
    imageUrl: "/img/experts/ashishG.webp",
    name: "Ashish G",
    logo: "/img/companies/apple.webp",
    designation: "Software Engineer",
    info: "Google, Salesforce & Amazon",
    rating: 4.2,
    linkedIn: "https://www.linkedin.com/in/ashishgautamdev/",
  },
  {
    imageUrl: "/img/experts/amanpreet.webp",
    name: "Amanpreet Singh",
    logo: "/img/companies/google.webp",
    designation: "Software Engineer",
    info: "NSIT, Ex Mentor Graphics & OYO",
    rating: 4.9,
    linkedIn:
      "https://www.linkedin.com/in/amanpreet-singh-b79598a3/?originalSubdomain=in",
  },
  {
    imageUrl: "/img/experts/senthurpandian.webp",
    name: "Manivannan",
    logo: "/img/companies/microsoft-logo.webp",
    designation: "Senior Software Engineer",
    info: "13+ Years of Experience, Amazon Interview Panel Member",
    rating: 4.9,
    linkedIn: "https://www.linkedin.com/in/manivannan21/",
  },

  {
    imageUrl: "/img/experts/ekta.webp",
    name: "Ekta Shah",
    logo: "/img/companies/msci_logo.webp",
    designation: "Data Scientist ",
    info: "Board Member-Board of Studies at NMIMS, Visiting Faculty at MU",
    rating: 4.9,
    linkedIn: "https://www.linkedin.com/in/ekta-shah30/",
  },

  {
    imageUrl: "/img/experts/bradford.webp",
    name: "Bradford Tuckfield",
    logo: "/img/companies/wharton_logo.webp",
    designation: "PhD",
    info: "Founder, Author and Instructor ; Ex American Express and Accenture",
    rating: 4.9,
    linkedIn: "https://www.linkedin.com/in/bradford-tuckfield-80565b25/",
  },
  {
    imageUrl: "/img/experts/nischay.webp",
    name: "Nishchay Agrawal",
    logo: "/img/companies/walmart.webp",
    designation: "Data Scientist",
    info: "University Gold Medalist, Ex Meesho",
    rating: 4.9,
    linkedIn: "https://www.linkedin.com/in/nishchay-agrawal-157404170/",
  },
  {
    imageUrl: "/img/experts/basant.webp",
    name: "Basant Rawat",
    logo: "/img/companies/Angel_One_Logo.webp",
    designation: "SDE 2",
    info: "Mentored over 20,000 Minutes, Ex Hexaware",
    rating: 4.9,
    linkedIn: "https://www.linkedin.com/in/basant-rawat/",
  },
];
export const instructorData = [
  {
    imageUrl: "/img/instructors/KumarKaran.webp",
    name: "Kumar Karan",
    logo: "/img/instructors/amazon_icon.webp",
    designation: "Academic Head at Vedam | IISc Bangalore",
    info: "Ex-Amazon",
    college: "IISC Bangalore",
    linkedIn: "https://www.linkedin.com/in/kk-engineer/",
  },
  {
    imageUrl: "/img/instructors/Pankaj_New.webp",
    name: "Pankaj Kumar",
    logo: "/img/instructors/birdeye.webp",
    designation: "Backend Lead at Vedam",
    info: "Ex-Birdeye",
    college: "B.Tech. from GD University",
    linkedIn:
      "https://www.linkedin.com/in/gargpk",
  },
  {
    imageUrl: "/img/instructors/Aman_Instructor.webp",
    name: "Aman Kumar",
    logo: "/img/instructors/Microsoft_Logo.webp",
    designation: "SDE at Apple",
    info: "Ex-Microsoft",
    college: "B.Tech. from DTU (formely DCE)",
    linkedIn: "https://www.linkedin.com/in/aman5898/",
    isGoogle: true
  },
  {
    imageUrl: "/img/instructors/Abhishek_Goel.webp",
    name: "Abhishek Goel",
    logo: "/img/instructors/fynd.webp",
    designation: "Senior Software Engineer",
    info: "Fynd",
    linkedIn: "https://www.linkedin.com/in/goelabhishek694/",
  },
  {
    imageUrl: "/img/instructors/Jasbir_Instructor.webp",
    name: "Jasbir Singh",
    logo: "/img/instructors/Cars24_Logo.webp",
    designation: "6 Yrs+ Dev teaching exp.",
    info: "Tech Lead",
    college: "B.Tech. from DTU (formely DCE)",
    linkedIn: "https://www.linkedin.com/in/jazzy96/",
    facultyType: "Visiting Faculty"
  },
  {
    imageUrl: "/img/instructors/Rupesh_New.webp",
    name: "Rupesh Kumar",
    logo: "/img/instructors/algoprep.webp",
    designation: "DSA Instructor at Vedam",
    info: "Ex-AlgoPrep",
    college: "B.Tech. from DTU (formely DCE)",
    linkedIn: "https://www.linkedin.com/in/rupesh-kumar-9b9468189/",
    facultyType: "Visiting Faculty"
  }
];
// Why Vedam bento cards. Each `img` is a finished card graphic (title +
// description baked in); the text is mirrored here for alt text / SEO.
// Order: first four fill the 2×2 grid, the fifth is the tall featured card.
export const detailsData = [
  {
    img: "/img/whyvedam/why_code.webp",
    title: "Code From Day 1",
    description: "Code. Build. Solve real-world problems. From Day 1.",
  },
  {
    img: "/img/whyvedam/why_top5.webp",
    title: "Only Top 5% Get In",
    description: "Learn and co-create with the Top Talent.",
  },
  {
    img: "/img/whyvedam/why_ai.webp",
    title: "AI First Curriculum",
    description: "AI integrated throughout the program, not just an add-on.",
  },
  {
    img: "/img/whyvedam/why_projects.webp",
    title: "Build Real Projects",
    description: "Work on real-world projects and build a strong portfolio.",
  },
  {
    img: "/img/whyvedam/why_maang.webp",
    title: "Learn From MAANG Experts",
    description:
      "Learn from engineers, researchers, and industry leaders from Google, Microsoft, Amazon, and top tech startups.",
  },
];

export const admissionCampusLinks = [
  {
    label: "VST Pune",
    path: "/program/vst-adypu-pune",
    image: "/img/campuses/Adypu_home_page.webp",
    collaborationUniversity: "Ajeenkya DY Patil University",
  },
  {
    label: "VST Gurugram",
    path: "/program/vst-gurugram",
    image: "/img/campuses/Gurugram_home_page_v2.webp",
    collaborationUniversity: "Sushant University",
  },
];

export const navLinks = [
  { label: "Home", path: "/" },
  {
    label: "Admissions",
    path: "/admission",
  },
  {
    label: "Program & Fees",
    path: "/program/vst-adypu-pune",
    children: admissionCampusLinks,
  },
  { label: "Placements", path: "/placement" },



  { label: "Seek Your Seniors", path: "/seniors", img: "/img/Group 1261155759.svg" },
  { label: "Life @ Vedam", path: "/life" },
  { label: "FAQs", path: "/faqs" },
  // { label: "About Us", path: "/about" },
  { label: "Sign Up", path: "https://one.vedam.org/apply?utm_source=vedam_website&utm_medium=nav_bar&utm_campaign=vsat_apply" }, //Don't reorder register
  // { label: "Login", path: "https://apply.vedam.org/" }, //Don't reorder login
];

export const homeScreenData = {
  hero: {
    background_video: "/vid/videoBgNew.mp4",
    title: "Learn Tech by Building\u00A0It",
    subtitle:
      "A 4-year on-campus CS & AI program for future founders and leaders, with a B.Tech degree awarded by ADYP University, Pune or Sushant University, Gurugram (both UGC-recognised).",
  },
  fromEducationToEntrance: {
    // title: "",
    subtitle: "Our Placement Network",
    imagesGrid: [
      {
        id: 0,
        imageUrl: "/img/companies/adobe.webp",
      },
      {
        id: 1,
        imageUrl: "/img/companies/microsoft-logo.webp",
      },
      {
        id: 2,
        imageUrl: "/img/companies/google.webp",
      },
      {
        id: 3,
        imageUrl: "/img/companies/meta.webp",
      },
      {
        id: 4,
        imageUrl: "/img/companies/amazon.webp",
      },
      {
        id: 5,
        imageUrl: "/img/companies/paypal.webp",
      },
      {
        id: 6,
        imageUrl: "/img/companies/walmart.webp",
      },
      {
        id: 7,
        imageUrl: "/img/companies/razorpay.webp",
      },
      {
        id: 8,
        imageUrl: "/img/companies/paytm.webp",
      },
      {
        id: 9,
        imageUrl: "/img/companies/flipkart.webp",
      },
      {
        id: 10,
        imageUrl: "/img/companies/Intuit_Logo.webp",
      },
      {
        id: 11,
        imageUrl: "/img/companies/Amex_Logo.webp",
      },
      {
        id: 12,
        imageUrl: "/img/companies/phonepe.webp",
      },
      {
        id: 13,
        imageUrl: "/img/companies/Goldman_Sachs.webp",
      },
      {
        id: 14,
        imageUrl: "/img/companies/Sprinklr_Logo.webp",
      },
      {
        id: 15,
        imageUrl: "/img/companies/Bosch_Logo.webp",
      },
      {
        id: 16,
        imageUrl: "/img/companies/atlassian.webp",
      },
      {
        id: 17,
        imageUrl: "/img/companies/airtel.webp",
      },
      {
        id: 18,
        imageUrl: "/img/companies/delhivery_logo.webp",
      },
      {
        id: 19,
        imageUrl: "/img/companies/hcl.webp",
      },
      {
        id: 20,
        imageUrl: "/img/companies/kpmg.webp",
      },
      {
        id: 21,
        imageUrl: "/img/companies/Deloitte.webp",
      },
      {
        id: 22,
        imageUrl: "/img/companies/jpmc-logo.webp",
      },
      {
        id: 23,
        imageUrl: "/img/companies/Samsung_Logo_(RGB).webp",
      },
      {
        id: 24,
        imageUrl: "/img/companies/zivame.webp",
      },
      {
        id: 25,
        imageUrl: "/img/companies/atoms-logo-dark@3x-fb135d29.webp",
      },
    ],
    bottomText:
      "These companies have recruited from the earlier cohorts of Vedam's parent organisation, Elevate Education, and reflect the founding team's prior track record — not Vedam's own placements. Vedam's first undergraduate batch graduates in 2029. Past record is no guarantee of future prospects.",
  },
  inCollaborationWith: {
    title: "",
    subtitle: "Where You'll Study",
    leftSideImage: "/img/college.webp",
    rightSideText1: "Ajeenkya DY Patil University",
    data: [
      {
        id: 0,
        image: "/img/branch.webp",
        text: "B.Tech in Computer Science Engineering (AI) - UGC Approved",
      },
      {
        id: 1,
        image: "/img/location.webp",
        text: "Pune, Maharashtra",
      },
    ],
    buttonText: "Download Brochure",
    buttonIcon: "/img/brochure.webp",
  },
  // inCollaborationWith2: {
  //   subtitle: "In Collaboration with",
  //   data: [
  //     {
  //       id: 0,
  //       image: "/image/inCollaborationWith/img1.png",
  //       text: "Ajeenkya DY Patil University, Pune",
  //     },
  //     {
  //       id: 1,
  //       image: "/image/inCollaborationWith/img2.png",
  //       text: "Ajinkya DY Patil University, Pune",
  //     }
  //   ]
  // },
  techTeam: {
    title: "",
    subtitle: "Tech Minds behind Vedam",
    image: "/img/tech_team.webp",
    // image: "/img/tech_team.webp",
  },
  investorWhoTrustUs: {
    subtitle: "Investors who trust us",
    data: [
      { id: 0, img: "/img/investors/alteria.webp" },
      { id: 1, img: "/img/investors/saama.webp" },
      { id: 2, img: "/img/investors/westbridge.webp" },
      { id: 3, img: "/img/investors/prime.webp" },
      { id: 4, img: "/img/investors/alteria.webp" },
      { id: 5, img: "/img/investors/saama.webp" },
      { id: 6, img: "/img/investors/westbridge.webp" },
      { id: 7, img: "/img/investors/prime.webp" },
    ],
    bottomText:
      "This investor network belongs to Vedam's parent organisation, Elevate Education, not to Vedam directly.",
  },
  whyVedam: {
    title: "",
    subtitle: "Why Vedam",
  },
  vedamVs: {
    subtitle: "Vedam vs Traditional CS Education",
    leftSideData: {
      headerText: "",
      textArray: [
        { id: 0, text: "Curriculum" },
        { id: 1, text: "Learning & Assignments" },
        { id: 2, text: "Global Exposures" },
        { id: 3, text: "Instructors & Mentors" },
        { id: 4, text: "Internships" },
        { id: 5, text: "Placements" },
        { id: 6, text: "Entrepreneurship" },
      ],
    },
    middleSideData: {
      headerText: "Vedam Advantage",
      textArray: [
        {
          id: 0,
          icon: "/img/vedamvs/middle/first.webp",
          text: "Coding from Day 1, Prepares for Jobs of 2030",
        },
        {
          id: 1,
          icon: "/img/vedamvs/middle/second.webp",
          text: "Learn through writing over 100,000 lines of code",
        },
        {
          id: 2,
          icon: "/img/vedamvs/middle/third.webp",
          text: "Preparation for Global competitions like GSoC and Tech conferences",
        },
        {
          id: 3,
          icon: "/img/vedamvs/middle/fourth.webp",
          text: "Practitioners from top tech companies like Microsoft & Google",
        },
        {
          id: 4,
          icon: "/img/vedamvs/middle/fifth.webp",
          text: "6 months internship with a tech product company",
        },
        {
          id: 5,
          icon: "/img/vedamvs/middle/fourth.webp",
          text: "Placement ready for top tech companies",
        },
        {
          id: 6,
          icon: "/img/vedamvs/middle/first.webp",
          text: "Seed funding upto one crore",
        },
      ],
    },
    rightSideData: {
      headerText: "Traditional Education",
      textArray: [
        { id: 0, icon: "/img/vedamvs/right/first.webp", text: "Outdated" },
        {
          id: 1,
          icon: "/img/vedamvs/right/second.webp",
          text: "Theoretical approach",
        },
        {
          id: 2,
          icon: "/img/vedamvs/right/first.webp",
          text: "No such exposure",
        },
        {
          id: 3,
          icon: "/img/vedamvs/right/first.webp",
          text: "Lack industry exposure",
        },
        {
          id: 4,
          icon: "/img/vedamvs/right/first.webp",
          text: "Minimal support",
        },
        {
          id: 5,
          icon: "/img/vedamvs/right/first.webp",
          text: "Limited placement support",
        },
        {
          id: 6,
          icon: "/img/vedamvs/right/first.webp",
          text: "Lack startup support",
        },
      ],
    },
  },
  FeeStructure: {
    subtitle: "Fee Structure",
    headerLeftTitle: "Vedam School of Technology Fee Structure",
    headerRightLocation: `ADYPU, Pune`,
    leftSideYearTable: [
      {
        id: "0",
        year1: "Year 1",
        semester: "Semester 1",
        amount1: "1,51,250",
        amount2: "1,50,000",
        total: "3,01,250",
      },
      {
        id: "1",
        year1: "",
        semester: "Semester 2",
        amount1: "71,250",
        amount2: "1,50,000",
        total: "2,21,250",
      },
      {
        id: "2",
        year1: "Year 2",
        semester: "Semester 3",
        amount1: "71,250",
        amount2: "1,50,000",
        total: "2,21,250",
      },
      {
        id: "3",
        year1: "",
        semester: "Semester 4",
        amount1: "71,250",
        amount2: "1,50,000",
        total: "2,21,250",
      },
      {
        id: "4",
        year1: "Year 3",
        semester: "Semester 5",
        amount1: "71,250",
        amount2: "1,50,000",
        total: "2,21,250",
      },
      {
        id: "5",
        year1: "",
        semester: "Semester 6",
        amount1: "71,250",
        amount2: "1,50,000",
        total: "2,21,250",
      },
      {
        id: "6",
        year1: "Year 4",
        semester: "Semester 7",
        amount1: "71,250",
        amount2: "1,50,000",
        total: "2,21,250",
      },
      {
        id: "7",
        year1: "",
        semester: "Semester 8",
        amount1: "71,250",
        amount2: "1,50,000",
        total: "2,21,250",
      },
      {
        id: "8",
        year1: "Total Course Fees",
        semester: "",
        amount1: "6,50,000",
        amount2: "12,00,000",
        total: "18,50,000",
      },
    ],
    leftSideYearTableMobile: [
      {
        id: "0",
        year1: "Semester 1",
        semester: "Semester 1",
        amount1: "1,51,250",
        amount2: "1,50,000",
        total: "3,01,250",
      },
      {
        id: "1",
        year1: "Semester 2",
        semester: "Semester 2",
        amount1: "71,250",
        amount2: "1,50,000",
        total: "2,21,250",
      },
      {
        id: "2",
        year1: "Semester 3",
        semester: "Semester 3",
        amount1: "71,250",
        amount2: "1,50,000",
        total: "2,21,250",
      },
      {
        id: "3",
        year1: "Semester 4",
        semester: "Semester 4",
        amount1: "71,250",
        amount2: "1,50,000",
        total: "2,21,250",
      },
      {
        id: "4",
        year1: "Semester 5",
        semester: "Semester 5",
        amount1: "71,250",
        amount2: "1,50,000",
        total: "2,21,250",
      },
      {
        id: "5",
        year1: "Semester 6",
        semester: "Semester 6",
        amount1: "71,250",
        amount2: "1,50,000",
        total: "2,21,250",
      },
      {
        id: "6",
        year1: "Semester 7",
        semester: "Semester 7",
        amount1: "71,250",
        amount2: "1,50,000",
        total: "2,21,250",
      },
      {
        id: "7",
        year1: "Semester 8",
        semester: "Semester 8",
        amount1: "71,250",
        amount2: "1,50,000",
        total: "2,21,250",
      },
    ],
    // totalPriceText: [
    //     {
    //       id: "Total Cost",
    //       total: "₹4.16 lack"
    //     }
    // ],

    rightSideText: [
      {
        id: 1,
        text: "This fee is for the 2026-27 session, updated fee for the 2027-28 session will be updated soon.",
      },
      {
        id: 2,
        text: "The fees mentioned in the table is the Course fees. This is exclusive of Hostel & Mess fees",
      },
      {
        id: 3,
        text: "Hostel and mess services are available on the ADYPU campus, subject to availability and offered on a first-come, first-served basis",
      },
      {
        id: 4,
        text: "Additional fees payable directly to the University, over and above the course fee: one-time Application Fee (₹1,500), Registration Fee (₹5,000), Uniform Fee (₹5,000), Sports Activity Fee (₹5,000), and Examination Fee (₹3,000 per semester)",
      },
    ],
  },
  instructor: {
    title: "",
    subtitle: "Meet Your Instructors",
  },
  learnFrom: {
    title: "",
    subtitle: "Meet Your Mentors",
  },
  whatPeople: {
    subtitle: "What students say about us",
  },
  Recognitionawards: {
    subtitle: "Recognition & Awards",
    bottomText: "These recognitions and awards were received by Vedam's parent organisation, Elevate Education — not by Vedam."
  },
  aiFirst: {
    title: "",
    subtitle: "AI First Curriculum",
    data: [
      { id: 1, title: "Year 1", subtitle: "Foundation", content: <AIYear1 /> },
      {
        id: 2,
        title: "Year 2",
        subtitle: "Full Stack Mastery",
        content: <AIYear2 />,
      },
      {
        id: 3,
        title: "Year 3",
        subtitle: "AI Expertise",
        content: <AIYear3 />,
      },
      {
        id: 4,
        title: "Year 4",
        subtitle: "Internship & Specialisation",
        content: <AIYear4 />,
      },
    ],
  },
  year1: {
    title: "Programming Foundation",
    subtitle:
      "Learn the basics for AI and Programming by building from year\u00A01",
    secondTitle: "Skills & Technologies",
    secondArray: [
      "HTML",
      "CSS",
      "Javascript",
      "Python",
      "DSA",
      "Maths for CS",
      "Probability and Statistics",
      "Soft skills",
    ],
    Outcomes: "Outcomes",
    outcomeArray: [
      {
        id: 0,
        text: "Build a Real-Time Chat platform like WhatsApp",
        icon: "/img/outcomes/year2_2.webp",
      },
      {
        id: 1,
        text: "Build a database like IMDb for storage & ratings",
        icon: "/img/outcomes/year1_2.webp",
      },
      {
        id: 2,
        text: "Participate in TechCrunch & Hackathons",
        icon: "/img/outcomes/year1_3.webp",
      },
    ],
  },
  year2: {
    title: "Full Stack Mastery",
    subtitle:
      "You can learn everything needed to build a fully functional web application and launch it successfully.",
    secondTitle: "Skills & Technologies",
    secondArray: [
      "Advanced DSA",
      "Theory of Computation",
      "Full Stack",
      "System Design",
      "Java",
      "ML",
      "DBMS",
      "Operating System",
      "Soft skills",
    ],
    Outcomes: "Outcomes",
    outcomeArray: [
      {
        id: 0,
        text: "Develop an end to end Job Portal like LinkedIn",
        icon: "/img/outcomes/year2_1.webp",
      },
      {
        id: 1,
        text: "Build Hotstar like Feed with Search & Categories ",
        icon: "/img/outcomes/year1.webp",
      },
      {
        id: 2,
        text: "Participate in competitions like SIH, GSoC, & ICPC",
        icon: "/img/outcomes/year2_3.webp",
      },
    ],
  },
  year3: {
    title: "AI Expertise & Advanced Builds",
    subtitle:
      "Build AI based applications and master your journey with Specialisation tracks that will be in-demand jobs of the time!",
    secondTitle: "Skills & Technologies",
    secondArray: [
      "Compiler Design",
      "Computer Networks",
      "Entrepreneur Skills",
      "Foundation in Robotics",
      "Advanced Robotics",
      "Foundation in DevOps",
      "Advance DevOps",
      "Deep Learning",
      "NLP",
      "Foundation in Blockchain",
      "Advance Blockchain",
      "Computer Architecture",
      "AI Ethics",
    ],
    Outcomes: "Outcomes",
    outcomeArray: [
      {
        id: 0,
        text: "Build a Movie Recommendation System",
        icon: "/img/outcomes/year3_1.webp",
      },
      {
        id: 1,
        text: "Create a Google Doc-like documentation Platform",
        icon: "/img/outcomes/year3_2.webp",
      },
      {
        id: 2,
        text: "Build a robot that detects and avoids obstacles.",
        icon: "/img/outcomes/year4_2.webp",
      },
    ],
  },
  year4: {
    title: "Internship, Capstone & Specialisation",
    subtitle:
      "Semester 7 is a full industry internship and semester 8 your capstone project - built on specialisation tracks aimed at the in-demand jobs of 2030.",
    secondTitle: "Skills & Technologies",
    secondArray: [],
    Outcomes: "Outcomes",
    outcomeArray: [
      {
        id: 0,
        text: "Industry Internship with a top tech company",
        icon: "/img/outcomes/year3_3.webp",
      },
      {
        id: 1,
        text: "Build a Cryptocurrency Wallet like Coinbase",
        icon: "/img/outcomes/year4_1.webp",
      },
      {
        id: 2,
        text: "Capstone Project & placement readiness",
        icon: "/img/outcomes/year4_3.webp",
      },
    ],
  },
  intheHeadlines: {
    title: "In The Headlines",
    subtitle: "In The Headlines",

    data: [
      {
        id: 15,
        image: "/img/inTheNews/lokmat.webp",
        name: "Lokmat Times",
        sourceName: "Lokmat Times",
        alt: "Vedam at Lokmat Times",
        objectPosition: "top",
        link: "https://www.lokmattimes.com/education/vedam-school-of-technology-welcomes-the-next-generation-of-tech-builders-with-its-2026-30-batch-at-adypu-pune-a475/",
      },
      {
        id: 16,
        image: "/img/inTheNews/FinExp.webp",
        name: "Financial Express",
        sourceName: "Financial Express",
        alt: "Vedam at Financial Express",
        objectPosition: "top",
        link: "https://www.financialexpress.com/business/news/vedam-school-of-technology-introduces-new-batch-to-ai/4348118/",
      },
      {
        id: 12,
        image: "/img/inTheNews/12.webp",
        name: "Business Standard",
        sourceName: "Business Standard",
        alt: "Vedam at Business Standard",
        objectPosition: "top",
      },
      {
        id: 13,
        image: "/img/inTheNews/13.webp",
        name: "Press Trust of India",
        sourceName: "Press Trust of India",
        alt: "Vedam at Press Trust of India",
        objectPosition: "top",
      },
      {
        id: 14,
        image: "/img/inTheNews/14.webp",
        name: "The Wire",
        sourceName: "The Wire",
        alt: "Vedam at The Wire",
        objectPosition: "top",
      },
      {
        id: 1,
        image: "/img/inTheNews/11.webp",
        name: "Education Times",
        alt: "Vedam at Education Times",
        sourceLogo: "/img/inTheNews/ET.webp",
        link: "https://www.educationtimes.com/article/featured-article/99741521/breaking-the-timeline-vedam-first-year-students-hit-global-tech-milestones-early",
      },
      {
        id: 2,
        image: "/img/inTheNews/10.webp",
        name: "Times of India",
        alt: "Vedam at Times of India",
        sourceLogo: "/img/inTheNews/TOI.webp",
        link: "https://timesofindia.indiatimes.com/business/india-business/vedam-school-of-technology-first-year-students-reportedly-secure-lfx-mentorship-cncf-karmada-with-rs-2-73-lakh-stipend-and-rs-4-5-lakh-via-bug-bounties-in-hackerone/articleshow/130394810.cms",
      },
      {
        id: 3,
        image: "/img/inTheNews/1.webp",
        name: "News 24",
        alt: "Vedam at News 24",
        sourceLogo: "/img/inTheNews/News24.webp",
        link: "https://indianews24.asia/vedam-school-of-technology-completes-first-semester-of-ai-focused-computer-science-program/",
      },
      {
        id: 4,
        image: "/img/inTheNews/2.webp",
        name: "ET Government",
        alt: "Vedam at ET government",
        sourceLogo: "/img/inTheNews/ETgovt.webp",
        link: "https://government.economictimes.indiatimes.com/news/education/vedam-school-of-technology-acquires-algoprep-to-build-indias-first-ai-native-tech-curriculum/120303273",
      },
      {
        id: 5,
        image: "/img/inTheNews/3.webp",
        name: "India Education Diary",
        alt: "Vedam at Education of India",
        sourceLogo: "/img/inTheNews/indiaeddiary.webp",
        link: "https://indiaeducationdiary.in/vedam-school-of-technology-sets-a-new-benchmark-for-computer-science-ai-program-from-the-first-semester/",
      },
      {
        id: 6,
        image: "/img/inTheNews/4.webp",
        name: "Skill Outlook",
        alt: "News Article 2",
        sourceLogo: "/img/inTheNews/skill.webp",
        link: "https://skilloutlook.com/education/vedam-school-of-technology-sets-a-new-benchmark-for-computer-science-ai-program-from-the-first-semester",
        objectPosition: "top",
      },
      {
        id: 7,
        image: "/img/inTheNews/5.webp",
        name: "Financial Express",
        alt: "News Article 2",
        sourceLogo: "/img/inTheNews/finance.webp",
        link: "https://www.financialexpress.com/jobs-career/education-vedam-school-of-technology-acquires-algoprep-aims-to-launch-ai-native-tech-curriculum-3809339/",
        objectPosition: "top",
      },
      {
        id: 8,
        image: "/img/inTheNews/6.webp",
        name: "Shiksha",
        alt: "News Article 2",
        sourceLogo: "/img/inTheNews/shikhsha.webp",
        link: "https://www.shiksha.com/news/engineering-vedam-school-of-technology-welcomes-inaugural-batch-with-orientation-week-blogId-209076",
        objectPosition: "top",
      },
      {
        id: 9,
        image: "/img/inTheNews/7.webp",
        name: "Eduation 21",
        alt: "News Article 2",
        sourceLogo: "/img/inTheNews/edu21.webp",
        link: "https://education21.in/vedam-school-of-technology-pune-welcomes-founding-batch-with-ai-first-orientation-week/",
        objectPosition: "top",
      },
      {
        id: 10,
        image: "/img/inTheNews/8.webp",
        alt: "News Article 2",
        sourceLogo: "/img/inTheNews/passion.webp",
        link: "https://www.passionateinmarketing.com/vedam-school-of-technology-set-to-revolutionize-computer-science-education-in-india/",
        objectPosition: "top",
      },
      {
        id: 11,
        image: "/img/inTheNews/9.webp",
        name: "Passionate In Marketing",
        alt: "News Article 2",
        sourceLogo: "/img/inTheNews/sugarmint.webp",
        link: "https://sugermint.com/vedam-school-of-technology-opens-doors-to-founding-batch/",
        objectPosition: "top",
      },
    ],
  },
};

export const admissionScreenData = {
  hero: {
    background_video:
      "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    title: "Vedam Admissions 2027",
    subtitle: "Admissions for 2027 intake are now open. Register and give VSAT now.",
  },
  admissionAndFees: {
    subtitle: "Admission & Fees",
    description:
      "We look forward to welcoming students who value a talented peer group. Only the top 5% will make it to the Vedam batch. The group study and peer-to-peer learning increase greatly in such a batch.",
    applyNow: "Register for the VSAT 2027 Batch",
    eligibilityStrong: "Eligibility Criteria: ",
    eligibilityText:
      "Candidates must have passed Class 12th with PCM in 2026 or 2027 with ≥50% aggregate and ≥50% in each of Physics, Chemistry, and Mathematics.",
  },
  keyDates: {
    subtitle: "Key Dates",
    headerText: "Intake Dates",
    firstArray: [
      "VSAT Date",
      "VSAT Result",
      "VSAT Interview",
      "Final Offer",
    ],
    secondArray: [
      "23rd Dec 2026",
      "2 days from the test",
      "Within 5 days of VSAT Result",
      "Within 12 days of VSAT Result",
    ],
    deadlineNote: "⏳ Registration closes 22nd Dec 2026, 11:59 PM.",
    closedNote: "Applications for the 2027 intake are now open.",
  },
  admissionProcess: {
    subtitle: "Admission Process 2027",
    leftSideArray: [
      { id: 0, text: "Apply Online" },
      { id: 1, text: "Appear for Test" },
      { id: 2, text: "Personal Interview" },
      { id: 3, text: "Results" },
      { id: 4, text: "Block Your seat" },
    ],
    rightSideArray: [
      {
        id: 0,
        step: "Step 1",
        title: "Apply Online",
        subtitle:
          "Complete your profile and attempt your Vedam Scholastic Aptitude Test (VSAT) today.",
        showButton: true,
      },
      {
        id: 1,
        step: "Step 2",
        title: "Take the VSAT",
        subtitle:
          "It is an entrance test conducted online.",
        subtitle1: "Attempt your VSAT on the selected test slot",
        showButton: false,
      },
      {
        id: 2,
        step: "Step 3",
        title: "Appear for Personal Interview",
        subtitle:
          "This will be conducted online by industry experts to understand more about you and your critical thinking skills.",
        showButton: false,
      },
      {
        id: 3,
        step: "Step 4",
        title: "Receive your Admission Results",
        subtitle:
          "Result shall be announced in 3 days time of your interview, along with scholarships, in case you are eligible for any.",
        showButton: false,
      },
      {
        id: 4,
        step: "Step 5",
        title: "Block your seat",
        subtitle:
          "If selected, you will need to block your seat within a stipulated period of time.",
        showButton: false,
        infoText:
          "Seat Blocking fees of INR 50,000 will be adjusted against the 1st semester fee ",
      },
    ],
  },
  facilityAndAmenities: {
    subtitle: "Facilities & Amenities",
    image: "/img/Auditorium_ADYPU.webp",
    imageArray: [
      { id: 0, imageUrl: "/img/amenities/Amenities_1.jpeg" },
      { id: 1, imageUrl: "/img/amenities/Amenities_2.jpeg" },
      { id: 2, imageUrl: "/img/amenities/Amenities_3.jpeg" },
      { id: 3, imageUrl: "/img/amenities/Amenities_4.jpeg" },
      { id: 4, imageUrl: "/img/amenities/Amenities_7.jpeg" },
    ],
  },
  feeStructure: {
    subtitle: "Fee Structure",
  },
  scholarshipProgram: {
    subtitle: "Scholarship Program",
    description:
      "Empowering students with the resources to compete in the new age program. Upto 100% scholarships are available",
    data: [
      {
        bgImage: "/img/scholarship/img1.webp",
        title: "Merit Based Scholarship (Upto 100%)",
        description:
          "Recognizes academic excellence, unique talent and leadership potential.",
      },
      {
        bgImage: "/img/scholarship/img2.webp",
        title: "Women in Tech Scholarship (Upto 20%)",
        description:
          "Empowering and supporting women in tech for growth and success.",
      },
      {
        bgImage: "/img/scholarship/img3.webp",
        title: "Need Based Scholarship (Upto 30%)",
        description:
          "Focused on specific fields of study or demonstrating financial needs.",
      },
    ],
  },
  financingOption: {
    subtitle: "Financing Options",
    description:
      "Easy EMI available through our financing partners, subject to meeting financial eligibility criteria. The following financial partners can provide loans for up to 95% of the programme fees to the admitted students.",
  },
};

export const VST_FinancingOptions = {
  subtitleMain: "Financing Option",
  descriptionMain: `At Vedam School of Technology, we understand that flexibility and convenience in fee
payments are important to our students and their families. To make this process easier
and more accessible, we have partnered with recognized financial companies.`,
  body: {
    card1: {
      subtitle: `Loan at Low Cost EMI`,
      description: `You can pay your annual course fee in monthly installments with no interest, no
processing fee, and no hidden charges.
We've partnered trusted fintech company working with over 2,500 institutions, to
offer this option.`,
    },
    card2: {
      subtitle: `Education Loan from a Bank`,
      description: `You can also access education loans through our trusted banking partners, making
it easier for you to finance your education with flexible repayment options and
competitive interest rates.`,
    },
  },
  financingPartners: "Our Financing Partners",
};

export const lifeAtVedam = {
  hero: {
    background_video: "/vid/LifeAtVedam.mp4",
    title: "Life at Vedam School of Technology",
    subtitle: "Make memories, learn, grow, and cherish every moment joyfully",
  },
  clubsAtVst: [
    {
      leftSideTitle: "Clubs at VST",
      description:
        "Contribute to open-source projects, collaborate with developers, and gain real-world coding experience in our Open Source Club.",
      rightSideText: "Open Source Club",
      rightSideText2: "Creative Hub",
      image: "/img/clubsatVedam/open_source.jpeg",
    },
    {
      leftSideTitle: "Clubs at VST",
      description:
        "Sharpen your problem-solving skills with our Competitive Coding Club! Participate in coding challenges, and algorithmic competitions.",
      rightSideText: "Competitive Coding Club",
      rightSideText2: "Creative Hub",
      image: "/img/clubsatVedam/Competitive_Club_N.jpeg",
    },
    {
      leftSideTitle: "Clubs at VST",
      description:
        "Join our Entrepreneurship Club to learn how to turn ideas into successful ventures and change the future!",
      rightSideText: "Entrepreneurship Club",
      rightSideText2: "Creative Hub",
      image: "/img/clubsatVedam/Entrepreneurship_Club_N.jpeg",
    },
    {
      leftSideTitle: "Clubs at VST",
      description:
        "Join our Cultural Club to celebrate diversity through music, dance, drama, and festivals. Engage in events that bring creativity to life!",
      rightSideText: "Cultural Club",
      rightSideText2: "Open Source club",
      image: "/img/clubsatVedam/Cultural_club.jpeg",
    },
    {
      leftSideTitle: "Clubs at VST",
      description:
        "Stay active and competitive in our Sports Club! Participate in various sports, tournaments, and activities to enhance teamwork and skills.",
      rightSideText: "Sports Club",
      rightSideText2: "Gaming Hub",
      image: "/img/clubsatVedam/Sports_Club_N.jpeg",
    },
    {
      leftSideTitle: "Clubs at VST",
      description:
        "Join our ESports Club and compete in gaming tournaments, enhance strategic thinking, and connect with passionate gamers.",
      rightSideText: "ESports Club",
      rightSideText2: "Data Science",
      image: "/img/clubsatVedam/Esports_Club_N.jpeg",
    },


  ],
  vedamLab: {
    subtitle: "Vedam Innovation Lab",
    linearGradientText: "Vedam Innovation Lab",
    description:
      "Vedam Innovation Lab is a cutting-edge incubator driving innovation in AR/VR, AI & ML, IoT, Robotics, and Drones. It Empowers creators, fostering breakthroughs, and shaping the future of technology through research and collaboration.",
  },
  edgeAtVedam: {
    subtitle: "Edge at Vedam",
    data: [
      {
        id: 0,
        image: "/img/innovation_lab/edgen1.webp",
        title: "Shadow a CTO",
        subtitle:
          "Spend a day at leading tech StartUps and know a day in the life of tech leaders and software engineers.",
      },
      {
        id: 1,
        image: "/img/innovation_lab/edgen2.webp",
        title: "Global Exposure",
        subtitle:
          "Travel and participate in global tech conferences, hackathons and international coding competitions.",
      },
      {
        id: 2,
        image: "/img/edgeAtVedam/third.webp",
        title: "Vedam Venture Fund",
        subtitle:
          "Get seed funding up to Rs. 1 Crore for your tech startup that solve awesome problems of the future.",
      },
    ],
  },
  // Vedam Innovation Lab Scroll Component
  aiFirst: {
    title: "",
    subtitle: "",
    data: [
      { id: 1, title: "AI Zone", subtitle: "", content: <AI1 /> },
      {
        id: 2,
        title: "Robo Station",
        subtitle: "",
        content: <Robotics2 />,
      },
      {
        id: 3,
        title: "Drone Dock",
        subtitle: "",
        content: <Drone3 />,
      },
      {
        id: 4,
        title: "Fund Linkage",
        subtitle: "",
        content: <Vc4 />,
      },
      {
        id: 5,
        title: "Projects you Build",
        subtitle: "",
        content: <Project5 />,
      },
    ],
  },
  AI: {
    title: "AI Zone",
    subtitle:
      "High-performance Mac Studios + Vision Pro for your AI & XR experiments.",
    icon1: "/img/innovation_lab/scroll_component/laptop.webp",
    icon2: "/img/innovation_lab/scroll_component/vr.webp",
  },
  Robotics: {
    title: "Robo Station",
    subtitle:
      "Hands-on 3D printers, Arduino/Raspberry Pi kits & robotics arms.",
    icon1: "/img/innovation_lab/scroll_component/Robotics.webp",
    icon2: "/img/innovation_lab/scroll_component/Robotics2.webp",
  },
  Drone: {
    title: "Drone Dock",
    subtitle:
      "Full-scale drone simulators, 3D-printing integration & visual tracking.",
    icon1: "/img/innovation_lab/scroll_component/Drone.webp",
    icon2: "/img/innovation_lab/scroll_component/vr.webp",
  },
  Vc: {
    title: "Fund Linkage",
    subtitle: "Get upto 1 Cr of Funding.",
    icon1: "/img/innovation_lab/scroll_component/Vc.webp",
    icon2: "/img/innovation_lab/scroll_component/vr.webp",
  },
  Projects: {
    title: "Projects",
    subtitle:
      "Build AI models, smart devices, AR/VR tools, drones, and startup-ready prototypes.",
    icon1: "/img/innovation_lab/scroll_component/Drone.webp",
    icon2: "/img/innovation_lab/scroll_component/vr.webp",
  },
  clubsatVedam: {
    subtitle: "Student Clubs at Vedam",
    data: [
      {
        bgImage: "/img/clubsatVedam/Sports_Club_N.jpeg",
        title: "Sports Club",
        description:
          "Stay active and competitive in our Sports Club! Participate in various sports, tournaments, and activities to enhance teamwork and skills.",
      },
      {
        bgImage: "/img/clubsatVedam/Entrepreneurship_Club_N.jpeg",
        title: "Entrepreneurship Club",
        description:
          "Join our Entrepreneurship Club to learn how to turn ideas into successful ventures and change the future!",
      },
      {
        bgImage: "/img/clubsatVedam/Competitive_Club_N.jpeg",
        title: "Competitive Coding Club",
        description:
          "Sharpen your problem-solving skills with our Competitive Coding Club! Participate in coding challenges, and algorithmic competitions.",
      },
      {
        bgImage: "/img/clubsatVedam/Cultural_club.jpeg",
        title: "Cultural Club",
        description:
          "Join our Cultural Club to celebrate diversity through music, dance, drama, and festivals.",
      },
      {
        bgImage: "/img/clubsatVedam/coding/img1.webp",
        title: "Open Source Club",
        description:
          "Contribute to open-source projects, collaborate with developers, and gain real-world coding experience in our Open Source Club.",
      },
      {
        bgImage: "/img/clubsatVedam/Esports_Club_N.jpeg",
        title: "ESports Club",
        description:
          "Join our ESports Club and compete in gaming tournaments, enhance strategic thinking, and connect with passionate gamers.",
      },
    ],
  },
};

export const faqsScreenData = [
  {
    title: "General FAQ",
    questions: [
      {
        id: 0,
        title: "How do I apply to the Program",
        description:
          "You can go to apply.vedam.org to access the official application portal and complete the application form to start the testing process.",
      },
      {
        id: 1,
        title: "Is this a full time program?",
        description:
          "Yes, Vedam School of Technology offers a full-time undergraduate program focused on Computer Science and AI. There is no option of Correspondence or Online course.",
      },
      {
        id: 2,
        title:
          "Will I be able to pursue further education or take competitive exams later?",
        description:
          "Yes, students will be eligible to pursue a master's degree. The 4-year UG Programme in CS and AI will ensure our students get access to the latest curriculum, hands-on experience, Internship to achieve success in Computer Science within India and abroad.",
      },
      {
        id: 3,
        title:
          "What kind of degree am I going to get after completing 4 years at Vedam?",
        description:
          "After completing four years at Vedam School of Technology, you will receive a Bachelor of Technology (B.Tech) in Computer Science and Artificial Intelligence from your partner university — Ajeenkya DY Patil University, Pune or Sushant University, Gurugram — and an Industry recognized certification from Vedam School of Technology.",
      },
    ],
  },
  {
    title: "Eligibility",
    questions: [
      {
        id: 10,
        title: "What is the eligibility criteria?",
        description:
          "All the students who appeared for 12th exam in 2026, 2027 with PCM (>50% in PCM & 12th boards Overall) are eligible.",
      },
      {
        id: 11,
        title: "My Board results are not out yet, Can I still Apply to VST?",
        description:
          "Yes, you can still apply to Vedam School of Technology (VST) even if your board exam results are not out yet. If you meet the eligibility criteria after your results are declared, your admission will be confirmed.",
      },
      {
        id: 12,
        title:
          "I am in the first year of my Btech, Am I eligible to join this program?",
        description:
          "Yes, if you are currently in the first year of your B.Tech program, you are eligible to join the Vedam School of Technology program. However, please note that you would need to take admission in the first Semester or Year 1 of the four-year Undergraduate program as the credits earned in your current B.Tech program may not be transferable to the Vedam school of technology.",
      },
      {
        id: 13,
        title: "I did my 12th in 2024 or before, Am I eligible to apply?",
        description:
          "You should have completed your 12th grade education in 2026 or 2027 with more than 50% Marks in PCM and 12th board overall. If you meet these requirements, we invite you to join us and embark on an exciting journey toward a future in technology.",
      },
      {
        id: 14,
        title: "Do you accept applicants from Open Schooling (NIOS/Open Board)?",
        description:
          "We accept applications from students enrolled with NIOS (National Institute of Open Schooling), subject to the condition that their final Class 12 result is officially declared and submitted to us on or before July 2027",
      },
      // Add more questions as needed
    ],
  },
  {
    title: "Selection Process",
    questions: [
      {
        id: 20,
        title: "What is the admission and Selection process?",
        description:
          "The admission and selection process at Vedam School of Technology is designed to identify students with strong problem-solving abilities, technical aptitude, and a passion for innovation.\nThe process begins with the Vedam Scholastic Aptitude Test (VSAT), which evaluates a candidate’s proficiency in mathematics, logical reasoning, and learnability. Shortlisted candidates then proceed to a Personal Interview (PI) conducted online via Google Meet or Zoom, where their problem-solving skills, Communication and motivation for joining the program are assessed.\nFor a detailed overview of the admission criteria, selection stages, and important deadlines, please visit our official admissions page: https://vedam.org/admission",
      },
      {
        id: 21,
        title: "How Many attempts can I give?",
        description:
          "At Vedam School of Technology, candidates can attempt the Vedam Scholastic Aptitude Test (VSAT) up to two times to improve their scores.",
      },
      {
        id: 25,
        title:
          "If a student takes the VSAT twice, is the better score considered?",
        description:
          "Students can take the VSAT twice, but it's not a best-of-two. All attempts is treated as a new application, requiring the full selection process again, with evaluation relative to others in that round. Scholarships from earlier rounds won't carry forward.",
      },
      {
        id: 22,
        title: "Is VSAT an online exam? Is it proctored?",
        description:
          "Yes, VSAT (Vedam Scholastic Aptitude Test) is an online exam that can be taken from the comfort of your home. Yes, It is a proctored exam.",
      },
      {
        id: 23,
        title: "Can I take VSAT from my Phone?",
        description:
          "No, you cannot take the VSAT (Vedam Scholastic Aptitude Test) on a phone. VSAT is a proctored online exam that requires a laptop or desktop with a webcam and microphone",
      },
      {
        id: 24,
        title:
          "If I clear VSAT, Personal Interview is going to be online or offline?",
        description:
          "If you successfully clear the Vedam Scholastic Aptitude Test (VSAT), the next step in the admission process will be the Personal Interview (PI). The interview will be conducted online via platforms such as Google Meet or Zoom, ensuring accessibility and convenience for all candidates. This allows you to attend the interview from anywhere while maintaining a seamless and professional evaluation process.",
      },
    ],
  },

  {
    title: "Program",
    questions: [
      {
        id: 30,
        title: "What curriculum will all be covered in this Undergrad program?",
        description:
          "Our undergraduate program is designed to provide a comprehensive and industry-aligned curriculum that equips students with cutting-edge knowledge in computer science and artificial intelligence. The coursework covers core programming concepts, data structures & algorithms, software development, machine learning, deep learning, cloud computing, cybersecurity, blockchain, and much more. Additionally, students gain hands-on experience through real-world projects, hackathons, and industry collaborations to ensure they are job-ready. To explore the detailed curriculum and learn more about the subjects covered, please visit our official page: https://vedam.org/home",
      },
      {
        id: 31,
        title: "Who will be the faculty of the course?",
        description:
          "At Vedam School of Technology, the faculty comprises industry experts, renowned academicians, and experienced engineers from top tech companies.",
      },
      {
        id: 32,
        title: "What happens if I dont get Internship in 3rd and 4th Year?",
        description:
          "Vedam supports you with internship preparation, application guidance, mentor reviews and interview practice. Whether you secure an internship depends on the employer’s requirements and your own performance, so an internship or stipend is not guaranteed. If you don’t land one, you won’t be left on your own — you’ll work on a real-world tech project with industry mentors to build hands-on experience.",
      },
      {
        id: 33,
        title: "What happens if I dont get a Job after 4 years at Vedam?",
        description:
          "Vedam provides placement assistance — résumé reviews, interview preparation, mentorship and job-search guidance — along with industry connections built through our network of hiring partners. Employers make their own hiring decisions, so a job or salary is not guaranteed. Our placement team will keep working with you on the support available under your programme terms.",
      },
    ],
  },

  {
    title: "Scholarship and Financing",
    questions: [
      {
        id: 40,
        title: "What is the fees structure of the program?",
        description:
          "The four-year course fee for the 2025-26 intake was ₹18,50,000 at the Pune campus (Ajeenkya DY Patil University) and ₹18,00,000 at the Gurugram campus (Sushant University), excluding hostel and mess charges. For the full semester-wise breakdown of fees and financing options, please visit our official admissions page: https://vedam.org/admission. Please note that the fee structure for 2026-27 session will be updated soon.",
      },
      {
        id: 41,
        title:
          "What financing options are available for paying the college fees?",
        description:
          "We offer multiple financing options to make college fees more accessible, including education loans from Jodo and Propelled. Each option comes with different terms and benefits to suit your needs. Once you are selected, our team will guide you through the process and provide exact details to help you choose the best financing plan.",
      },
      {
        id: 42,
        title: "What kind of scholarships I can get?",
        description:
          "We offer three types of scholarships to support students: Merit-Based Scholarships for high achievers, Women in Tech Scholarships to encourage women in technology, and Need-Based Scholarships for those requiring financial assistance. Once selected, our team will guide you through the eligibility criteria and application process.",
      },
      {
        id: 43,
        title: "Are the Scholarship applicable on the Hostel fees as well?",
        description:
          "The scholarship is applicable on tuition fees only. Hostel and mess fees are not included in the scholarship.",
      },
      {
        id: 44,
        title:
          "What are the eligibility criteria to renew my scholarship at Vedam School of Technology for the next academic year?",
        description:
          "Scholarships, if any, shall be released in four equal parts at the start of each academic year and are renewed annually, provided students maintain a minimum of 75% attendance, achieve academic scores above 75% (or an equivalent CGPA), and clear all dues on time. The scholarship is independent of mess and hostel fees and does not provide coverage for them.",
      },
    ],
  },
];

// About Us page: "Our Source <Code>" section
export const aboutSourceCodeData = {
  label: "About Us",
  title: "Our Source <Code>",
  problemStatement:
    "India produces over 1.5 million engineers every year, yet many struggle to land high-quality tech roles.",
  whyHeading: "Why?",
  whyBody:
    "Because traditional colleges focus on theory, not real-world skills. We have seen brilliant, hardworking students trapped in this outdated system — graduating with just a degree, lacking hands-on coding expertise, and struggling in endless placement cycles.",
  solutionIntro:
    "This is why we built Vedam School of Technology. The four-year, on-campus B.Tech programmes in CS & AI are offered and the degrees awarded by Ajeenkya DY Patil University, Pune, and Sushant University, Gurugram; Vedam brings the new-age, build-from-day-one learning experience. Here, students don't just study tech — they build it from Day 1.",
  highlights: [
    "Real-world skills",
    "No outdated systems",
    "On-campus CS & AI program",
  ],
  valueProps: [
    { label: "Merit Driven", icon: "merit" },
    { label: "Outcome Focused", icon: "outcome" },
    { label: "Industry Relevant", icon: "industry" },
  ],
  heroImage: "/img/about/robo_station.webp",
};

// About Us page: Co-founder section
export const teamVedamScreenData = [
  {
    subtitle: "About Our",
    subtitle2: "Co-founder",
    useOrangeTheme: true,
    intro:
      "Vedam School of Technology is an initiative by entrepreneur - Piyush Nangru.",
    description:
      "He comes with an experience of running a Series C funded higher education company - Elevate Education Technology Private Limited - for the past 7 years, that has already skilled more than 20,000 students through its education for the masses approach.",
    bullets: [
      "An NSIT engineer and IMT Ghaziabad MBA, Piyush began his journey as a founding member of Crownit.",
      "At Vedam, he brings that same entrepreneurial spirit to tech education — crafting hands-on AI and CS learning experiences that prepare students for the jobs of tomorrow.",
    ],
    data: [
      {
        id: 0,
        name: "Piyush Nangru",
        imageUrl: "/img/about/piyush-nangru-cofounder.webp",
        designation: "Co-founder",
        description: "",
        attributes: [
        ],
      },
    ],
  },
];

// Why Vedam — four USP cards (finished card graphics; title + subtitle baked in).
// `title`/`subtitle` are only used for alt text.
export const whyVedamUsps = [
  { key: "code", title: "Code from Day 1", subtitle: "Real products, not just theory.", img: "/img/whyvedam/usp_code.webp", mobileImg: "/img/whyvedam/usp_code_mobile.webp" },
  { key: "ai", title: "AI-First curriculum", subtitle: "Machine & deep learning at the core.", img: "/img/whyvedam/usp_ai.webp", mobileImg: "/img/whyvedam/usp_ai_mobile.webp" },
  { key: "top5", title: "Only top 5% get in", subtitle: "Merit selection, best peer group.", img: "/img/whyvedam/usp_top5.webp", mobileImg: "/img/whyvedam/usp_top5_mobile.webp" },
  { key: "instructors", title: "Top instructors", subtitle: "Engineers from Google, Microsoft & Amazon.", img: "/img/whyvedam/usp_instructors.webp", mobileImg: "/img/whyvedam/usp_instructors_mobile.webp" },
];

// Vedam Advantage — tabs (desktop) / accordion (mobile).
// `panel` is the finished desktop detail-panel graphic (title, text and chips baked in).
// `mobilePanel` is the finished mobile panel graphic. `chips[].label` is for alt text.
export const vedamAdvantageData = [
  {
    key: "venture",
    icon: "rocket",
    title: "Venture Lab",
    tabSubtitle: "From idea to → funded startup",
    panelSubtitle: "From idea to → funded startup",
    description:
      "Dedicated founder program where you build an MVP, earn your first paying users and pitch for up to ₹1 Cr in seed fund support.",
    panel: "/img/whyvedam/panel_venture.webp",
    mobilePanel: "/img/whyvedam/mpanel_venture.webp",
    mobilePanelRatio: "1050 / 660",
    chips: [
      { label: "Idea to MVP" },
      { label: "Paying users" },
      { label: "Investor pitch" },
    ],
  },
  {
    key: "competitive",
    icon: "terminal",
    title: "Competitive Coding Cohort",
    tabSubtitle: "6-month ICPC-style mentorship",
    panelSubtitle: "6-month ICPC-style mentorship",
    description:
      "A six-month competitive programming mentorship for a select cohort: classes, weekly problem-solving, contest prep and mock interviews with industry mentors.",
    panel: "/img/whyvedam/panel_competitive.webp",
    mobilePanel: "/img/whyvedam/mpanel_competitive.webp",
    mobilePanelRatio: "1050 / 720",
    chips: [
      { label: "ICPC prep" },
      { label: "Live contests" },
      { label: "Mock interviews" },
    ],
  },
  {
    key: "opensource",
    icon: "branch",
    title: "Open Source Cohort",
    tabSubtitle: "Built for GSoC, LFX & Outreachy",
    panelSubtitle: "Built for GSoC, LFX & Outreachy",
    description:
      "A six-month open source mentorship to build a public track record of merged contributions, shipped projects and hackathon wins, reviewed by industry mentors.",
    panel: "/img/whyvedam/panel_opensource.webp",
    mobilePanel: "/img/whyvedam/mpanel_opensource.webp",
    mobilePanelRatio: "1050 / 720",
    chips: [
      { label: "GSoC" },
      { label: "LFX Mentorship" },
      { label: "Outreachy" },
    ],
  },
  {
    key: "industry",
    icon: "building",
    title: "Industry Immersion",
    tabSubtitle: "Hackathons & company immersion",
    panelSubtitle: "Hackathons & company immersion",
    description:
      "Experience how tech companies really work, through national level hackathons, company visits and live industry projects.",
    panel: "/img/whyvedam/panel_industry.webp",
    mobilePanel: "/img/whyvedam/mpanel_industry.webp",
    mobilePanelRatio: "1050 / 660",
    chips: [
      { label: "Hackathons" },
      { label: "Company Visits" },
      { label: "Real World teams" },
    ],
  },
];
