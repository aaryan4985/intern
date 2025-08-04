// Gemini API integration utility
// Replace the mock data in App.jsx with this actual implementation

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = import.meta.env.VITE_GEMINI_API_URL;

const INTERNSHIP_PROMPT = `
You are an expert internship researcher specializing in finding current tech internship opportunities in India. 

SEARCH FOR ACTIVE INTERNSHIPS for CSE students graduating in 2027 from these major companies:

🏢 TOP TECH COMPANIES TO SEARCH:
- Google India, Microsoft India, Amazon India, Meta India
- Adobe India, NVIDIA India, Intel India, Qualcomm India
- Salesforce India, IBM India, Oracle India, VMware India
- Cisco India, Dell Technologies India, HP Enterprise India
- Flipkart, Zomato, Swiggy, Paytm, Razorpay, CRED
- Freshworks, Zoho, InMobi, ShareChat, Dream11
- Ola, Uber India, BookMyShow, MakeMyTrip, RedBus
- Accenture, TCS Digital, Infosys Mysore, Wipro Digital
- Samsung R&D India, LG Soft India, Honeywell India
- Goldman Sachs India, Morgan Stanley India, JP Morgan India

🎯 SEARCH CRITERIA:
- Currently OPEN applications (August 2025 onwards)
- Remote, Hybrid, or India-based positions
- For Computer Science/IT students graduating in 2027
- Software Engineering, Data Science, AI/ML, Product, or Development roles
- Include both summer 2025 and full academic year internships

� SOURCES TO CHECK:
- Company career pages and LinkedIn job postings
- Internshala, Naukri Campus, LeetCode Jobs
- AngelList, Glassdoor, Indeed India
- University placement portals and job boards
- Recent LinkedIn posts from company recruiters

📋 FOR EACH INTERNSHIP FOUND, PROVIDE:

**Company Name** – Role Title
🌐 Source: [Platform where found]
📍 Location: [City/Remote/Hybrid]
🧑‍🎓 Eligibility: CSE/IT 2027 graduates
💰 Stipend: [Amount per month in INR]
⏳ Duration: [Weeks/Months]
📅 Deadline: [Application closing date]
🧠 Skills: [Required technical skills]
📝 Description: [Brief role description]
🔗 Apply: [Direct application link]

IMPORTANT: 
- Find at least 10-15 different companies
- Include both established tech giants and fast-growing startups
- Verify deadlines are future dates (not expired)
- Include accurate application links
- Focus on roles suitable for final-year CSE students
- Include diverse role types (SDE, ML, Data Science, Product, etc.)

Search comprehensively and provide the most current internship opportunities available right now.`;

export const fetchInternshipsFromGemini = async () => {
  if (!GEMINI_API_KEY) {
    throw new Error(
      "Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env file."
    );
  }

  try {
    console.log(
      "Making request to:",
      `${GEMINI_API_URL}?key=${GEMINI_API_KEY.substring(0, 10)}...`
    );

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: INTERNSHIP_PROMPT,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 2048,
        },
      }),
    });

    console.log("Response status:", response.status);
    console.log("Response headers:", response.headers);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("API Error Response:", errorText);
      throw new Error(`API request failed: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log("API Response:", data);

    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedText) {
      throw new Error("No content received from Gemini API");
    }

    // Parse the generated text and extract internship data
    return parseInternshipsFromText(generatedText);
  } catch (error) {
    console.error("Error fetching from Gemini API:", error);
    throw error;
  }
};

const parseInternshipsFromText = (text) => {
  // This is a simplified parser - you may need to adjust based on actual Gemini response format
  const internships = [];

  // Split by numbered items (1., 2., etc.)
  const sections = text
    .split(/\d+\.\s*\*\*/)
    .filter((section) => section.trim());

  sections.forEach((section, index) => {
    try {
      const lines = section.split("\n").filter((line) => line.trim());

      if (lines.length < 5) return; // Skip incomplete entries

      // Extract company and title from first line
      const companyTitleMatch = lines[0].match(/^(.+?)\*\*\s*[–-]\s*(.+)/);
      if (!companyTitleMatch) return;

      const company = companyTitleMatch[1].trim();
      const title = companyTitleMatch[2].trim();

      // Extract other fields using emoji patterns
      const website = extractField(lines, "🌐");
      const location = extractField(lines, "📍");
      const eligibility = extractField(lines, "🧑‍🎓");
      const stipend = extractField(lines, "💰");
      const duration = extractField(lines, "⏳");
      const deadline = extractField(lines, "📅");
      const skills = extractField(lines, "🧠");
      const description = extractField(lines, "📝");
      const applyLink = extractApplyLink(lines);

      internships.push({
        id: index + 1,
        company,
        title,
        website: website || "Company Careers Page",
        applyLink: applyLink || "#",
        location: location || "Remote",
        deadline: deadline || "Check website",
        eligibility: eligibility || "CS students, Batch 2027",
        stipend: stipend || "Not specified",
        duration: duration || "Not specified",
        skills: skills || "Various technical skills",
        description: description || "Exciting internship opportunity in tech.",
      });
    } catch (error) {
      console.warn("Error parsing internship entry:", error);
    }
  });

  return internships;
};

const extractField = (lines, emoji) => {
  const line = lines.find((line) => line.includes(emoji));
  if (!line) return null;

  const colonIndex = line.indexOf(":");
  if (colonIndex === -1) return null;

  return line.substring(colonIndex + 1).trim();
};

const extractApplyLink = (lines) => {
  const linkLine = lines.find(
    (line) => line.includes("🔗") || line.includes("[Apply")
  );
  if (!linkLine) return null;

  const urlMatch = linkLine.match(/https?:\/\/[^\s)]+/);
  return urlMatch ? urlMatch[0] : null;
};

// Export mock data for development/testing
export const getMockInternships = () => [
  {
    id: 1,
    company: "Google India",
    title: "Software Engineering Intern",
    website: "Google Careers India",
    applyLink: "https://careers.google.com/internships/software-engineering",
    location: "Bangalore/Hyderabad, India",
    deadline: "September 20, 2025",
    eligibility: "CSE/IT students, Batch 2027",
    stipend: "₹80,000/month",
    duration: "10–12 weeks",
    skills: "Data Structures, Python, Java, Algorithms, System Design",
    description:
      "Work with Google's Search, Cloud, or Android teams to build scalable systems that impact billions of users worldwide.",
  },
  {
    id: 2,
    company: "Microsoft India",
    title: "Software Development Engineer Intern",
    website: "Microsoft Careers India",
    applyLink: "https://careers.microsoft.com/internships",
    location: "Hyderabad/Bangalore, India",
    deadline: "October 15, 2025",
    eligibility: "CS/IT students, Batch 2027",
    stipend: "₹75,000/month",
    duration: "12 weeks",
    skills: "C#, .NET, Azure, Cloud Computing, React",
    description:
      "Contribute to Microsoft Azure, Office 365, or Windows platforms and gain experience with enterprise-scale software development.",
  },
  {
    id: 3,
    company: "Amazon India",
    title: "SDE Intern - Machine Learning",
    website: "Amazon Jobs India",
    applyLink: "https://amazon.jobs/en/teams/internships-for-students",
    location: "Bangalore/Chennai, India",
    deadline: "September 30, 2025",
    eligibility: "CS/IT students, Batch 2027",
    stipend: "₹70,000/month",
    duration: "10-14 weeks",
    skills: "Python, Machine Learning, AWS, TensorFlow, Java",
    description:
      "Work on recommendation systems, Alexa AI, or AWS machine learning services that power Amazon's customer experience.",
  },
  {
    id: 4,
    company: "Flipkart",
    title: "Software Development Engineer Intern",
    website: "Flipkart Careers",
    applyLink: "https://www.flipkartcareers.com/internships",
    location: "Bangalore, India",
    deadline: "September 25, 2025",
    eligibility: "CSE/IT students, Batch 2027",
    stipend: "₹65,000/month",
    duration: "8-10 weeks",
    skills: "Java, Spring Boot, React, Microservices, MySQL",
    description:
      "Build e-commerce platforms, payment systems, and logistics solutions that serve millions of Indian customers daily.",
  },
  {
    id: 5,
    company: "Zomato",
    title: "Full Stack Developer Intern",
    website: "Zomato Careers",
    applyLink: "https://www.zomato.com/careers/internships",
    location: "Gurgaon/Remote, India",
    deadline: "October 5, 2025",
    eligibility: "CS/IT students, Batch 2027",
    stipend: "₹50,000/month",
    duration: "12 weeks",
    skills: "Node.js, React, MongoDB, Express.js, JavaScript",
    description:
      "Develop food delivery algorithms, restaurant management systems, and customer-facing features for India's largest food tech platform.",
  },
  {
    id: 6,
    company: "Razorpay",
    title: "Backend Engineering Intern",
    website: "Razorpay Careers",
    applyLink: "https://razorpay.com/careers/internships",
    location: "Bangalore, India",
    deadline: "September 15, 2025",
    eligibility: "CSE/IT students, Batch 2027",
    stipend: "₹60,000/month",
    duration: "10 weeks",
    skills: "Go, Python, PostgreSQL, Redis, Microservices",
    description:
      "Build payment processing systems, fraud detection algorithms, and financial APIs that handle billions in transactions.",
  },
  {
    id: 7,
    company: "Swiggy",
    title: "Data Science Intern",
    website: "Swiggy Careers",
    applyLink: "https://careers.swiggy.com/internships",
    location: "Bangalore, India",
    deadline: "October 1, 2025",
    eligibility: "CS/IT students, Batch 2027",
    stipend: "₹55,000/month",
    duration: "12 weeks",
    skills: "Python, SQL, Machine Learning, TensorFlow, Data Analysis",
    description:
      "Work on delivery optimization, demand forecasting, and recommendation systems that power India's leading food delivery platform.",
  },
  {
    id: 8,
    company: "Adobe India",
    title: "Software Engineer Intern - Creative Cloud",
    website: "Adobe Careers India",
    applyLink: "https://adobe.wd5.myworkdayjobs.com/external_experienced",
    location: "Bangalore/Noida, India",
    deadline: "September 18, 2025",
    eligibility: "CSE/IT students, Batch 2027",
    stipend: "₹72,000/month",
    duration: "12 weeks",
    skills: "C++, JavaScript, React, Computer Graphics, APIs",
    description:
      "Contribute to Photoshop, Illustrator, or Premiere Pro and work on cutting-edge creative software used by millions of designers.",
  },
];
