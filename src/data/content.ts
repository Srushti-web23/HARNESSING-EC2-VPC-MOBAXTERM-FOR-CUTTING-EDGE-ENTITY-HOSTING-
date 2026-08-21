import { siteImages } from './siteImages';

export interface ServiceArea {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  accentColor: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDetails: string;
  image: string;
  impactMetrics: string;
  status: 'Active' | 'Completed' | 'Ongoing';
  location: string;
}

export interface EventItem {
  id: string;
  title: string;
  location: string;
  time: string;
  day: string;
  month: string;
  year: string;
  description: string;
  category: string;
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  term: string;
  image: string;
  bio: string;
  email: string;
  phone: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  snippet: string;
  fullText: string;
  readTime: string;
}

export const areasOfService: ServiceArea[] = [
  {
    id: "service-1",
    number: "01",
    title: "Environment",
    tagline: "For a Greener Vengurla",
    description: "Protecting Vengurla's pristine coastline, mangrove ecosystems, and conducting large-scale tree plantations.",
    iconName: "Trees",
    accentColor: "emerald"
  },
  {
    id: "service-2",
    number: "02",
    title: "Healthcare",
    tagline: "Improving Health for All",
    description: "Organizing free medical check-up camps, eye care drives, blood donation initiatives, and health awareness.",
    iconName: "HeartPulse",
    accentColor: "rose"
  },
  {
    id: "service-3",
    number: "03",
    title: "Education",
    tagline: "Empowering Young Minds",
    description: "Providing school supplies, scholarships, digital classroom infrastructure, and career guidance to local youth.",
    iconName: "GraduationCap",
    accentColor: "amber"
  },
  {
    id: "service-4",
    number: "04",
    title: "Community Service",
    tagline: "Building Stronger Communities",
    description: "Enhancing public sanitation, clean water access, street lighting, and civic infrastructure across Sindhudurg.",
    iconName: "Users",
    accentColor: "sky"
  },
  {
    id: "service-5",
    number: "05",
    title: "Women & Children",
    tagline: "Supporting Women & Children",
    description: "Empowering women through skill development, self-help support, maternal care, and child health programs.",
    iconName: "Baby",
    accentColor: "purple"
  },
  {
    id: "service-6",
    number: "06",
    title: "Disaster Relief",
    tagline: "Responding in Times of Need",
    description: "Rapid relief deployment during coastal storms, floods, emergencies, providing food kits and shelter.",
    iconName: "ShieldAlert",
    accentColor: "indigo"
  }
];

export const featuredProjects: Project[] = [
  {
    id: "proj-1",
    title: "Mangrove Conservation",
    category: "Environment",
    description: "Protecting biodiversity and coastal ecosystems along the Vengurla creek.",
    fullDetails: "Our flagship coastal initiative aims to restore 15+ hectares of degraded mangrove wetlands around Vengurla Port and Sagareshwar. Mangroves act as natural storm barriers and vital nurseries for marine life. We engage local youth and fisherfolk in planting native saplings and clearing ocean plastic.",
    image: siteImages.mangrove,
    impactMetrics: "12,000+ Saplings Planted",
    status: "Active",
    location: "Vengurla Creek & Sagareshwar"
  },
  {
    id: "proj-2",
    title: "Health Check-up Camp",
    category: "Healthcare",
    description: "Free medical examinations, diagnostics, and specialist consultations for the community.",
    fullDetails: "Organized in collaboration with regional doctors and Civil Hospital specialists. Providing free cardiac, diabetic, vision, and general health screenings alongside complimentary medicines to over 1,200 rural villagers every year.",
    image: siteImages.healthcare,
    impactMetrics: "2,500+ Patients Treated",
    status: "Completed",
    location: "Bhogav & Rural Sindhudurg"
  },
  {
    id: "proj-3",
    title: "Tree Plantation Drive",
    category: "Environment",
    description: "Planting native shade and fruit trees today for a greener tomorrow.",
    fullDetails: "Mass greenery campaign across Vengurla schools, public gardens, and coastal highway stretches. Partnering with forest officials to ensure continuous care and 90%+ sapling survival rate.",
    image: siteImages.treePlantation,
    impactMetrics: "3,000+ Native Trees",
    status: "Ongoing",
    location: "Vengurla Coastal Highway"
  },
  {
    id: "proj-4",
    title: "Blood Donation Camp",
    category: "Humanity",
    description: "Donating blood, saving lives across Sindhudurg emergency medical centers.",
    fullDetails: "Quarterly blood donation camps in association with Sindhudurg District Blood Bank to ensure sufficient blood supplies for surgeries, accidents, and thalassemia patients in southern Konkan.",
    image: siteImages.bloodDonation,
    impactMetrics: "450+ Units Collected",
    status: "Active",
    location: "Civil Hospital, Vengurla"
  }
];

export const upcomingEvents: EventItem[] = [
  {
    id: "evt-1",
    title: "Health Awareness Camp",
    location: "Bhogav Community Hall, Vengurla",
    time: "9:00 AM – 12:00 PM",
    day: "18",
    month: "MAR",
    year: "2026",
    description: "Comprehensive health screening featuring pediatric specialists, eye testing, and free distribution of essential supplements.",
    category: "Healthcare"
  },
  {
    id: "evt-2",
    title: "Tree Plantation Drive",
    location: "Vengurla Beach Area",
    time: "7:30 AM – 11:00 AM",
    day: "22",
    month: "MAR",
    year: "2026",
    description: "Join hands with fellow Rotarians and volunteers to plant 500 coastal coconut and casuarina saplings near Sagareshwar beach.",
    category: "Environment"
  },
  {
    id: "evt-3",
    title: "Blood Donation Camp",
    location: "Civil Hospital, Vengurla",
    time: "10:00 AM – 2:00 PM",
    day: "05",
    month: "APR",
    year: "2026",
    description: "Annual blood collection drive in support of local hospitals. Refreshments and donor certificates will be provided to all participants.",
    category: "Humanity"
  }
];

export const clubLeaders: Leader[] = [
  {
    id: "ldr-1",
    name: "Rtn. Amit Naik",
    role: "President",
    term: "2025-26",
    image: siteImages.leaders.president,
    bio: "Prominent local entrepreneur and dedicated Rotarian with 12+ years of community leadership in Sindhudurg.",
    email: "president@rotaryvengurla.org",
    phone: "+91 98221 54321"
  },
  {
    id: "ldr-2",
    name: "Rtn. Snehal Prabhu",
    role: "Secretary",
    term: "2025-26",
    image: siteImages.leaders.secretary,
    bio: "Educator and social advocate driving youth literacy and women empowerment initiatives across coastal Konkan.",
    email: "secretary@rotaryvengurla.org",
    phone: "+91 94220 87654"
  },
  {
    id: "ldr-3",
    name: "Rtn. Prakash K.",
    role: "Treasurer",
    term: "2025-26",
    image: siteImages.leaders.treasurer,
    bio: "Chartered accountant managing transparent financial stewardship and project funding for Rotary Club of Vengurla.",
    email: "treasurer@rotaryvengurla.org",
    phone: "+91 98233 11223"
  },
  {
    id: "ldr-4",
    name: "Rtn. Vivek Sawant",
    role: "Jt. Secretary",
    term: "2025-26",
    image: siteImages.leaders.jtSecretary,
    bio: "Environmental scientist leading mangrove conservation and coastal ecology restoration drives.",
    email: "jtsecretary@rotaryvengurla.org",
    phone: "+91 91580 99887"
  }
];

export const allMembersList = [
  ...clubLeaders,
  {
    id: "ldr-5",
    name: "Rtn. Dr. Rajesh Parab",
    role: "Medical Services Director",
    term: "2025-26",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80",
    bio: "Consulting surgeon spearheading free medical diagnostic camps.",
    email: "health@rotaryvengurla.org",
    phone: "+91 98224 44332"
  },
  {
    id: "ldr-6",
    name: "Rtn. Sunita Shirke",
    role: "Youth & Education Chair",
    term: "2025-26",
    image: "https://images.unsplash.com/photo-1580894732413-87b4fbe7621f?auto=format&fit=crop&w=400&q=80",
    bio: "Headmistress committed to digital literacy in rural schools.",
    email: "youth@rotaryvengurla.org",
    phone: "+91 94223 33221"
  },
  {
    id: "ldr-7",
    name: "Rtn. Mahesh Gawde",
    role: "Community Service Chair",
    term: "2025-26",
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
    bio: "Civil engineer overseeing clean water supply projects.",
    email: "community@rotaryvengurla.org",
    phone: "+91 98228 99001"
  },
  {
    id: "ldr-8",
    name: "Rtn. Kavita Kambli",
    role: "Club Service Director",
    term: "2025-26",
    image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=400&q=80",
    bio: "Event coordinator organizing cultural and fellowship gatherings.",
    email: "clubservice@rotaryvengurla.org",
    phone: "+91 94225 55443"
  }
];

export const clubNews: NewsItem[] = [
  {
    id: "news-1",
    title: "Rotary Vengurla Wins District Excellence Award for Coastal Conservation",
    date: "February 28, 2026",
    category: "Recognition",
    snippet: "Our Mangrove Conservation project was recognized at the Rotary District 3170 conference for outstanding environmental stewardship.",
    fullText: "At the annual Rotary District 3170 Conference held in Goa, Rotary Club of Vengurla was honored with the Best Environmental Project Award for 2025-26. The distinction acknowledges our sustained effort in protecting 15+ hectares of Konkan coastline and planting over 12,000 mangrove saplings.",
    readTime: "3 min read"
  },
  {
    id: "news-2",
    title: "Over 500 Villagers Benefit from Free Eye Screening and Cataract Surgery Camp",
    date: "February 12, 2026",
    category: "Healthcare",
    snippet: "In partnership with Netrajyoti Eye Care, 85 seniors received free cataract surgeries with post-operative care.",
    fullText: "A three-day mega eye care initiative at Vengurla Civil Hospital provided free vision tests, spectacles to 320 individuals, and complimentary cataract surgeries for 85 elderly residents from surrounding coastal hamlets.",
    readTime: "4 min read"
  },
  {
    id: "news-3",
    title: "Interactive E-Learning Classrooms Handed Over to 5 Bhogav Primary Schools",
    date: "January 20, 2026",
    category: "Education",
    snippet: "Digital smart boards, computers, and solar power backups were installed to empower 450+ young students.",
    fullText: "Under the 'Rotary Digital Shiksha' program, five primary schools in rural Vengurla were equipped with interactive smart displays, digital educational software in Marathi & English, and solar battery systems to prevent power outage disruptions.",
    readTime: "3 min read"
  }
];
