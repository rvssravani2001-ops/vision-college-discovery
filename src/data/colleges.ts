export type College = {
  id: string;
  name: string;
  shortName: string;
  location: string;
  state: string;
  city: string;
  type: "Government" | "Private" | "Deemed";
  category: "Engineering" | "Medical" | "Management" | "Arts" | "Law" | "Design";
  image: string;
  banner: string;
  rating: number;
  reviews: number;
  fees: number; // annual fees INR
  established: number;
  ranking: number;
  courses: string[];
  overview: string;
  feeStructure: { course: string; fee: number; duration: string }[];
  placements: {
    averagePackage: number; // LPA
    highestPackage: number; // LPA
    placementRate: number; // %
    topRecruiters: string[];
  };
  admission: {
    process: string;
    exams: string[];
    deadline: string;
  };
  contact: { phone: string; email: string; website: string; address: string };
  trending?: boolean;
  featured?: boolean;
};

const img = (id: string, w = 800, h = 500) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const colleges: College[] = [
  {
    id: "iit-bombay",
    name: "Indian Institute of Technology Bombay",
    shortName: "IIT Bombay",
    location: "Mumbai, Maharashtra",
    state: "Maharashtra",
    city: "Mumbai",
    type: "Government",
    category: "Engineering",
    image: img("photo-1562774053-701939374585"),
    banner: img("photo-1562774053-701939374585", 1600, 600),
    rating: 4.8,
    reviews: 2340,
    fees: 230000,
    established: 1958,
    ranking: 3,
    courses: ["B.Tech", "M.Tech", "PhD", "MBA", "M.Sc"],
    overview:
      "IIT Bombay is one of India's most prestigious technical institutes, known for cutting-edge research, world-class faculty and a vibrant campus culture in Powai, Mumbai.",
    feeStructure: [
      { course: "B.Tech", fee: 230000, duration: "4 Years" },
      { course: "M.Tech", fee: 50000, duration: "2 Years" },
      { course: "MBA (SJMSOM)", fee: 400000, duration: "2 Years" },
    ],
    placements: {
      averagePackage: 21.8,
      highestPackage: 250,
      placementRate: 92,
      topRecruiters: ["Google", "Microsoft", "Goldman Sachs", "Apple", "Meta", "Uber"],
    },
    admission: {
      process: "Admission through JEE Advanced followed by JoSAA counselling.",
      exams: ["JEE Advanced", "GATE", "CAT"],
      deadline: "June 30, 2026",
    },
    contact: {
      phone: "+91 22 2572 2545",
      email: "info@iitb.ac.in",
      website: "iitb.ac.in",
      address: "Powai, Mumbai, Maharashtra 400076",
    },
    featured: true,
    trending: true,
  },
  {
    id: "iit-delhi",
    name: "Indian Institute of Technology Delhi",
    shortName: "IIT Delhi",
    location: "New Delhi, Delhi",
    state: "Delhi",
    city: "New Delhi",
    type: "Government",
    category: "Engineering",
    image: img("photo-1607237138185-eedd9c632b0b"),
    banner: img("photo-1607237138185-eedd9c632b0b", 1600, 600),
    rating: 4.7,
    reviews: 2105,
    fees: 225000,
    established: 1961,
    ranking: 2,
    courses: ["B.Tech", "M.Tech", "PhD", "MBA"],
    overview:
      "IIT Delhi is a premier engineering institute located in Hauz Khas, offering top-tier programs in engineering, sciences and management.",
    feeStructure: [
      { course: "B.Tech", fee: 225000, duration: "4 Years" },
      { course: "M.Tech", fee: 50000, duration: "2 Years" },
    ],
    placements: {
      averagePackage: 22.5,
      highestPackage: 200,
      placementRate: 94,
      topRecruiters: ["Microsoft", "Amazon", "Adobe", "Boston Consulting Group", "Flipkart"],
    },
    admission: {
      process: "Admission through JEE Advanced and JoSAA counselling.",
      exams: ["JEE Advanced", "GATE"],
      deadline: "July 5, 2026",
    },
    contact: {
      phone: "+91 11 2659 1999",
      email: "info@iitd.ac.in",
      website: "iitd.ac.in",
      address: "Hauz Khas, New Delhi 110016",
    },
    featured: true,
    trending: true,
  },
  {
    id: "iisc-bangalore",
    name: "Indian Institute of Science",
    shortName: "IISc Bangalore",
    location: "Bengaluru, Karnataka",
    state: "Karnataka",
    city: "Bengaluru",
    type: "Government",
    category: "Engineering",
    image: img("photo-1541339907198-e08756dedf3f"),
    banner: img("photo-1541339907198-e08756dedf3f", 1600, 600),
    rating: 4.9,
    reviews: 1820,
    fees: 110000,
    established: 1909,
    ranking: 1,
    courses: ["B.Sc Research", "M.Tech", "PhD", "M.Sc"],
    overview:
      "IISc Bangalore is India's leading research institute, consistently ranked #1 for research output and academic excellence.",
    feeStructure: [
      { course: "B.Sc (Research)", fee: 110000, duration: "4 Years" },
      { course: "M.Tech", fee: 60000, duration: "2 Years" },
    ],
    placements: {
      averagePackage: 25.1,
      highestPackage: 180,
      placementRate: 96,
      topRecruiters: ["Google", "Intel", "Qualcomm", "Texas Instruments", "ISRO"],
    },
    admission: {
      process: "Admission through KVPY / JEE Advanced / NEET (UG) and GATE / JEST (PG).",
      exams: ["JEE Advanced", "KVPY", "GATE"],
      deadline: "May 31, 2026",
    },
    contact: {
      phone: "+91 80 2293 2222",
      email: "info@iisc.ac.in",
      website: "iisc.ac.in",
      address: "CV Raman Road, Bengaluru 560012",
    },
    featured: true,
    trending: true,
  },
  {
    id: "aiims-delhi",
    name: "All India Institute of Medical Sciences",
    shortName: "AIIMS Delhi",
    location: "New Delhi, Delhi",
    state: "Delhi",
    city: "New Delhi",
    type: "Government",
    category: "Medical",
    image: img("photo-1576091160399-112ba8d25d1d"),
    banner: img("photo-1576091160399-112ba8d25d1d", 1600, 600),
    rating: 4.9,
    reviews: 3120,
    fees: 6000,
    established: 1956,
    ranking: 1,
    courses: ["MBBS", "MD", "MS", "BSc Nursing"],
    overview:
      "AIIMS Delhi is India's most prestigious medical institute, offering world-class medical education and healthcare.",
    feeStructure: [
      { course: "MBBS", fee: 6000, duration: "5.5 Years" },
      { course: "MD/MS", fee: 2000, duration: "3 Years" },
    ],
    placements: {
      averagePackage: 12,
      highestPackage: 30,
      placementRate: 100,
      topRecruiters: ["Apollo", "Fortis", "Max Healthcare", "Medanta"],
    },
    admission: {
      process: "Admission through NEET-UG for MBBS and NEET-PG for postgraduate courses.",
      exams: ["NEET-UG", "NEET-PG"],
      deadline: "August 10, 2026",
    },
    contact: {
      phone: "+91 11 2658 8500",
      email: "info@aiims.edu",
      website: "aiims.edu",
      address: "Ansari Nagar, New Delhi 110029",
    },
    featured: true,
  },
  {
    id: "iim-ahmedabad",
    name: "Indian Institute of Management Ahmedabad",
    shortName: "IIM Ahmedabad",
    location: "Ahmedabad, Gujarat",
    state: "Gujarat",
    city: "Ahmedabad",
    type: "Government",
    category: "Management",
    image: img("photo-1523050854058-8df90110c9f1"),
    banner: img("photo-1523050854058-8df90110c9f1", 1600, 600),
    rating: 4.8,
    reviews: 1640,
    fees: 2500000,
    established: 1961,
    ranking: 1,
    courses: ["PGP (MBA)", "PGPX", "ePGP", "PhD"],
    overview:
      "IIM Ahmedabad is consistently ranked as India's top B-school with global recognition for its rigorous MBA program.",
    feeStructure: [
      { course: "PGP (MBA)", fee: 2500000, duration: "2 Years" },
      { course: "PGPX", fee: 3500000, duration: "1 Year" },
    ],
    placements: {
      averagePackage: 34.5,
      highestPackage: 130,
      placementRate: 100,
      topRecruiters: ["McKinsey", "BCG", "Bain", "Goldman Sachs", "Amazon"],
    },
    admission: {
      process: "CAT score followed by WAT-PI rounds.",
      exams: ["CAT", "GMAT"],
      deadline: "January 15, 2026",
    },
    contact: {
      phone: "+91 79 6632 4000",
      email: "info@iima.ac.in",
      website: "iima.ac.in",
      address: "Vastrapur, Ahmedabad 380015",
    },
    featured: true,
    trending: true,
  },
  {
    id: "bits-pilani",
    name: "Birla Institute of Technology and Science",
    shortName: "BITS Pilani",
    location: "Pilani, Rajasthan",
    state: "Rajasthan",
    city: "Pilani",
    type: "Deemed",
    category: "Engineering",
    image: img("photo-1498243691581-b145c3f54a5a"),
    banner: img("photo-1498243691581-b145c3f54a5a", 1600, 600),
    rating: 4.6,
    reviews: 1980,
    fees: 485000,
    established: 1964,
    ranking: 6,
    courses: ["B.E.", "M.E.", "MBA", "M.Sc", "PhD"],
    overview:
      "BITS Pilani is a top private technical university known for its flexible academic structure and strong industry connections.",
    feeStructure: [
      { course: "B.E.", fee: 485000, duration: "4 Years" },
      { course: "M.E.", fee: 350000, duration: "2 Years" },
    ],
    placements: {
      averagePackage: 18.4,
      highestPackage: 90,
      placementRate: 90,
      topRecruiters: ["Microsoft", "Amazon", "Oracle", "Goldman Sachs"],
    },
    admission: {
      process: "Admission through BITSAT entrance examination.",
      exams: ["BITSAT"],
      deadline: "June 20, 2026",
    },
    contact: {
      phone: "+91 1596 242 210",
      email: "info@pilani.bits-pilani.ac.in",
      website: "bits-pilani.ac.in",
      address: "Vidya Vihar, Pilani 333031",
    },
    trending: true,
  },
  {
    id: "nift-delhi",
    name: "National Institute of Fashion Technology",
    shortName: "NIFT Delhi",
    location: "New Delhi, Delhi",
    state: "Delhi",
    city: "New Delhi",
    type: "Government",
    category: "Design",
    image: img("photo-1558769132-cb1aea458c5e"),
    banner: img("photo-1558769132-cb1aea458c5e", 1600, 600),
    rating: 4.5,
    reviews: 860,
    fees: 310000,
    established: 1986,
    ranking: 1,
    courses: ["B.Des", "B.F.Tech", "M.Des", "M.F.M"],
    overview:
      "NIFT Delhi is the country's leading fashion and design institute, known for its creative curriculum and industry exposure.",
    feeStructure: [
      { course: "B.Des", fee: 310000, duration: "4 Years" },
      { course: "M.Des", fee: 290000, duration: "2 Years" },
    ],
    placements: {
      averagePackage: 8.2,
      highestPackage: 28,
      placementRate: 85,
      topRecruiters: ["Reliance Trends", "H&M", "Zara", "Myntra", "Aditya Birla Fashion"],
    },
    admission: {
      process: "Admission through NIFT entrance exam followed by situation test/interview.",
      exams: ["NIFT Entrance"],
      deadline: "March 30, 2026",
    },
    contact: {
      phone: "+91 11 2685 1093",
      email: "info@nift.ac.in",
      website: "nift.ac.in",
      address: "Hauz Khas, New Delhi 110016",
    },
  },
  {
    id: "nls-bangalore",
    name: "National Law School of India University",
    shortName: "NLSIU Bangalore",
    location: "Bengaluru, Karnataka",
    state: "Karnataka",
    city: "Bengaluru",
    type: "Government",
    category: "Law",
    image: img("photo-1589829545856-d10d557cf95f"),
    banner: img("photo-1589829545856-d10d557cf95f", 1600, 600),
    rating: 4.7,
    reviews: 720,
    fees: 320000,
    established: 1987,
    ranking: 1,
    courses: ["B.A. LL.B.", "LL.M.", "PhD"],
    overview:
      "NLSIU Bangalore is India's premier law school, often called the 'Harvard of the East' for legal education.",
    feeStructure: [
      { course: "B.A. LL.B. (Hons.)", fee: 320000, duration: "5 Years" },
      { course: "LL.M.", fee: 280000, duration: "1 Year" },
    ],
    placements: {
      averagePackage: 17,
      highestPackage: 35,
      placementRate: 95,
      topRecruiters: ["AZB & Partners", "Cyril Amarchand", "Khaitan & Co", "Trilegal"],
    },
    admission: {
      process: "Admission through CLAT for UG and CLAT PG for postgraduate courses.",
      exams: ["CLAT"],
      deadline: "May 12, 2026",
    },
    contact: {
      phone: "+91 80 2321 3160",
      email: "info@nls.ac.in",
      website: "nls.ac.in",
      address: "Nagarbhavi, Bengaluru 560072",
    },
  },
  {
    id: "du-srcc",
    name: "Shri Ram College of Commerce",
    shortName: "SRCC Delhi",
    location: "New Delhi, Delhi",
    state: "Delhi",
    city: "New Delhi",
    type: "Government",
    category: "Arts",
    image: img("photo-1592280771190-3e2e4d571952"),
    banner: img("photo-1592280771190-3e2e4d571952", 1600, 600),
    rating: 4.6,
    reviews: 1450,
    fees: 35000,
    established: 1926,
    ranking: 1,
    courses: ["B.Com (Hons)", "B.A. Economics (Hons)", "M.Com"],
    overview:
      "SRCC is India's top commerce college under Delhi University, known for excellent placements and alumni network.",
    feeStructure: [
      { course: "B.Com (Hons)", fee: 35000, duration: "3 Years" },
      { course: "B.A. Economics (Hons)", fee: 40000, duration: "3 Years" },
    ],
    placements: {
      averagePackage: 9.5,
      highestPackage: 26,
      placementRate: 88,
      topRecruiters: ["Deloitte", "EY", "KPMG", "ITC", "Nestle"],
    },
    admission: {
      process: "Admission based on CUET-UG scores.",
      exams: ["CUET-UG"],
      deadline: "July 25, 2026",
    },
    contact: {
      phone: "+91 11 2766 7905",
      email: "info@srcc.du.ac.in",
      website: "srcc.edu",
      address: "Maurice Nagar, North Campus, Delhi 110007",
    },
    trending: true,
  },
  {
    id: "vit-vellore",
    name: "Vellore Institute of Technology",
    shortName: "VIT Vellore",
    location: "Vellore, Tamil Nadu",
    state: "Tamil Nadu",
    city: "Vellore",
    type: "Private",
    category: "Engineering",
    image: img("photo-1564981797816-1043664bf78d"),
    banner: img("photo-1564981797816-1043664bf78d", 1600, 600),
    rating: 4.4,
    reviews: 2870,
    fees: 198000,
    established: 1984,
    ranking: 11,
    courses: ["B.Tech", "M.Tech", "MBA", "M.Sc", "B.Sc"],
    overview:
      "VIT Vellore is a top private engineering university offering flexible programs with international collaborations.",
    feeStructure: [
      { course: "B.Tech", fee: 198000, duration: "4 Years" },
      { course: "M.Tech", fee: 175000, duration: "2 Years" },
    ],
    placements: {
      averagePackage: 9.9,
      highestPackage: 75,
      placementRate: 86,
      topRecruiters: ["TCS", "Infosys", "Cognizant", "Amazon", "Microsoft"],
    },
    admission: {
      process: "Admission through VITEEE entrance examination.",
      exams: ["VITEEE"],
      deadline: "April 30, 2026",
    },
    contact: {
      phone: "+91 416 220 2020",
      email: "admission@vit.ac.in",
      website: "vit.ac.in",
      address: "Katpadi, Vellore 632014",
    },
  },
  {
    id: "nid-ahmedabad",
    name: "National Institute of Design",
    shortName: "NID Ahmedabad",
    location: "Ahmedabad, Gujarat",
    state: "Gujarat",
    city: "Ahmedabad",
    type: "Government",
    category: "Design",
    image: img("photo-1517245386807-bb43f82c33c4"),
    banner: img("photo-1517245386807-bb43f82c33c4", 1600, 600),
    rating: 4.7,
    reviews: 540,
    fees: 290000,
    established: 1961,
    ranking: 1,
    courses: ["B.Des", "M.Des", "GDPD"],
    overview:
      "NID Ahmedabad is India's most prestigious design school known for cultivating creative thinkers.",
    feeStructure: [
      { course: "B.Des", fee: 290000, duration: "4 Years" },
      { course: "M.Des", fee: 275000, duration: "2.5 Years" },
    ],
    placements: {
      averagePackage: 10.5,
      highestPackage: 32,
      placementRate: 90,
      topRecruiters: ["Apple", "Microsoft", "Tata Elxsi", "Titan", "Flipkart"],
    },
    admission: {
      process: "Admission through DAT (Prelims + Mains).",
      exams: ["NID DAT"],
      deadline: "January 8, 2026",
    },
    contact: {
      phone: "+91 79 2662 3692",
      email: "info@nid.edu",
      website: "nid.edu",
      address: "Paldi, Ahmedabad 380007",
    },
  },
  {
    id: "manipal",
    name: "Manipal Academy of Higher Education",
    shortName: "MAHE Manipal",
    location: "Manipal, Karnataka",
    state: "Karnataka",
    city: "Manipal",
    type: "Deemed",
    category: "Medical",
    image: img("photo-1519452575417-564c1401ecc0"),
    banner: img("photo-1519452575417-564c1401ecc0", 1600, 600),
    rating: 4.5,
    reviews: 2120,
    fees: 1450000,
    established: 1953,
    ranking: 7,
    courses: ["MBBS", "B.Tech", "BDS", "MBA"],
    overview:
      "Manipal is a globally recognized multi-disciplinary university with strong medical, engineering, and business programs.",
    feeStructure: [
      { course: "MBBS", fee: 1450000, duration: "5.5 Years" },
      { course: "B.Tech", fee: 360000, duration: "4 Years" },
    ],
    placements: {
      averagePackage: 9.2,
      highestPackage: 55,
      placementRate: 84,
      topRecruiters: ["Infosys", "Wipro", "Cognizant", "Apollo", "Fortis"],
    },
    admission: {
      process: "Admission through NEET (Medical) and MET (Engineering).",
      exams: ["NEET", "MET"],
      deadline: "May 28, 2026",
    },
    contact: {
      phone: "+91 820 292 3000",
      email: "info@manipal.edu",
      website: "manipal.edu",
      address: "Madhav Nagar, Manipal 576104",
    },
  },
];

export const categories = [
  { id: "Engineering", label: "Engineering", icon: "Cpu", color: "from-violet-500 to-indigo-500" },
  { id: "Medical", label: "Medical", icon: "Stethoscope", color: "from-rose-500 to-pink-500" },
  { id: "Management", label: "Management", icon: "BriefcaseBusiness", color: "from-amber-500 to-orange-500" },
  { id: "Law", label: "Law", icon: "Scale", color: "from-emerald-500 to-teal-500" },
  { id: "Design", label: "Design", icon: "Palette", color: "from-fuchsia-500 to-purple-500" },
  { id: "Arts", label: "Arts & Commerce", icon: "BookOpen", color: "from-sky-500 to-cyan-500" },
] as const;

export const formatINR = (n: number) => {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(0)}K`;
  return `₹${n}`;
};
