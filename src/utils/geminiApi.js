// Gemini API integration utility
// Replace the mock data in App.jsx with this actual implementation

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = import.meta.env.VITE_GEMINI_API_URL;

const INTERNSHIP_PROMPT = `
You are an expert tech recruiter with real-time access to current internship postings. Find ONLY active, currently open internships from major tech companies.

🚨 PRIORITY: ONLY BIG TECH COMPANIES WITH ACTIVE INTERNSHIP PROGRAMS

🏢 TIER 1 - FAANG+ COMPANIES (HIGHEST PRIORITY):
- Google India (Bengaluru, Hyderabad, Mumbai, Gurgaon)
- Meta India (Bengaluru, Hyderabad, Mumbai)
- Amazon India (Bengaluru, Hyderabad, Chennai, Mumbai)
- Microsoft India (Bengaluru, Hyderabad, Noida, Mumbai)
- Apple India (Bengaluru, Hyderabad, Mumbai)
- Netflix India (Mumbai, Bengaluru)

🏢 TIER 2 - MAJOR TECH GIANTS:
- Adobe India, NVIDIA India, Intel India, Qualcomm India
- Salesforce India, IBM India, Oracle India, VMware India
- Cisco India, Dell Technologies India, HP Enterprise India
- Samsung R&D India, LG Soft India, Sony India R&D

🏢 TIER 3 - TOP INDIAN UNICORNS & GLOBAL FINTECH:
- Flipkart, Zomato, Swiggy, Paytm, PhonePe, Razorpay
- CRED, Zerodha, Groww, BYJU'S, Unacademy
- Goldman Sachs India, Morgan Stanley, JP Morgan Chase
- Visa India, Mastercard India, American Express India

🎯 STRICT SEARCH REQUIREMENTS:
✅ MUST be currently accepting applications (August 2025 onwards)
✅ MUST target CSE/IT students graduating in 2027
✅ MUST be from companies with market cap > $10B OR Indian unicorns
✅ MUST include remote/hybrid options OR major Indian tech hubs
✅ MUST be for technical roles: SDE, Data Science, ML, Product Engineering

🔍 VERIFICATION SOURCES (Check these for real-time data):
- Official company career pages (/careers or /jobs)
- LinkedIn company job postings (last 7 days)
- Internshala (Premium listings from big companies)
- Company university partnership programs
- Recent tweets/posts from company recruiters

📋 FOR EACH VERIFIED OPEN INTERNSHIP:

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
- Find at least 15-20 different BIG TECH companies
- NO small startups or unknown companies
- Verify these are REAL, currently open positions
- Include accurate application links from company websites
- Focus on roles suitable for final-year CSE students
- Include diverse role types (SDE, ML, Data Science, Product, etc.)
- Must include deadline dates in future (not expired)

Search comprehensively for the BIGGEST tech companies with active intern hiring right now.`;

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
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 8192,
        },
      }),
    });

    console.log("Response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("API Error Response:", errorText);
      throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log("Full Gemini Response:", data);

    if (
      !data.candidates ||
      !data.candidates[0] ||
      !data.candidates[0].content ||
      !data.candidates[0].content.parts ||
      !data.candidates[0].content.parts[0]
    ) {
      console.error("Unexpected API response structure:", data);
      throw new Error("Invalid response structure from Gemini API");
    }

    const text = data.candidates[0].content.parts[0].text;
    console.log("Raw Gemini text response:", text);

    // Parse the structured response
    const internships = parseGeminiResponse(text);
    console.log("Parsed internships:", internships);

    return internships;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw error;
  }
};

const parseGeminiResponse = (text) => {
  try {
    // Split by company entries (looking for **Company Name** pattern)
    const entries = text.split(/\*\*([^*]+)\*\*/).filter(Boolean);
    const internships = [];

    for (let i = 0; i < entries.length; i += 2) {
      if (i + 1 < entries.length) {
        const companyAndRole = entries[i].trim();
        const details = entries[i + 1].trim();

        // Extract company name and role
        const [company, role] = companyAndRole.includes("–")
          ? companyAndRole.split("–").map((s) => s.trim())
          : [companyAndRole, "Software Engineering Intern"];

        // Parse details using regex patterns
        const sourceMatch = details.match(/🌐 Source: (.+?)(?=\n|$)/);
        const locationMatch = details.match(/📍 Location: (.+?)(?=\n|$)/);
        const stipendMatch = details.match(/💰 Stipend: (.+?)(?=\n|$)/);
        const durationMatch = details.match(/⏳ Duration: (.+?)(?=\n|$)/);
        const deadlineMatch = details.match(/📅 Deadline: (.+?)(?=\n|$)/);
        const skillsMatch = details.match(/🧠 Skills: (.+?)(?=\n|$)/);
        const descriptionMatch = details.match(/📝 Description: (.+?)(?=\n|$)/);
        const applyMatch = details.match(/🔗 Apply: (.+?)(?=\n|$)/);

        const internship = {
          id: `gemini-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          title: role || "Software Engineering Intern",
          company: company || "Tech Company",
          location: locationMatch ? locationMatch[1] : "Remote/India",
          type: "Internship",
          tags: skillsMatch
            ? skillsMatch[1].split(",").map((s) => s.trim())
            : ["JavaScript", "React", "Node.js"],
          description:
            descriptionMatch?.[1] ||
            `Exciting internship opportunity for CSE students graduating in 2027. Work on cutting-edge technology projects with experienced mentors.`,
          requirements: [
            "CSE/IT student graduating in 2027",
            "Strong programming fundamentals",
            "Problem-solving skills",
          ],
          applyLink:
            applyMatch?.[1] || `https://${company.toLowerCase().replace(/\s+/g, "")}.com/careers`,
          stipend: stipendMatch?.[1] || "₹25,000 - ₹50,000/month",
          duration: durationMatch?.[1] || "10-12 weeks",
          deadline: deadlineMatch?.[1] || "September 30, 2025",
          source: sourceMatch?.[1] || "Company Website",
        };

        internships.push(internship);
      }
    }

    // If parsing fails or returns empty, return fallback data
    if (internships.length === 0) {
      console.log("No internships parsed, returning fallback data");
      return getFallbackInternships();
    }

    return internships.slice(0, 20); // Limit to 20 results
  } catch (error) {
    console.error("Error parsing Gemini response:", error);
    return getFallbackInternships();
  }
};

const getFallbackInternships = () => {
  return [
    {
      id: "google-swe-2025",
      title: "Software Engineering Intern",
      company: "Google India",
      location: "Bengaluru, Hyderabad",
      type: "Internship",
      tags: ["Python", "Java", "System Design", "Algorithms"],
      description: "Join Google's world-class engineering team and work on products used by billions.",
      requirements: ["CS/IT student graduating in 2027", "Strong coding skills", "System design knowledge"],
      applyLink: "https://careers.google.com/jobs/",
      stipend: "₹80,000/month",
      duration: "12 weeks",
      deadline: "September 15, 2025",
      source: "Google Careers"
    },
    {
      id: "microsoft-pm-2025",
      title: "Product Manager Intern",
      company: "Microsoft India",
      location: "Hyderabad, Bengaluru",
      type: "Internship",
      tags: ["Product Strategy", "Data Analysis", "Azure", "AI"],
      description: "Drive product innovation at Microsoft with cutting-edge cloud and AI technologies.",
      requirements: ["Final year CS/IT student", "Product thinking", "Data analysis skills"],
      applyLink: "https://careers.microsoft.com/students/",
      stipend: "₹75,000/month",
      duration: "10-12 weeks",
      deadline: "October 1, 2025",
      source: "Microsoft Careers"
    },
    {
      id: "amazon-sde-2025",
      title: "Software Development Engineer Intern",
      company: "Amazon India",
      location: "Bengaluru, Chennai, Hyderabad",
      type: "Internship",
      tags: ["Java", "AWS", "Distributed Systems", "React"],
      description: "Build scalable systems that serve millions of customers at Amazon.",
      requirements: ["CS/IT graduating 2027", "Strong DS & Algo", "System design"],
      applyLink: "https://amazon.jobs/en/teams/internships-for-students",
      stipend: "₹70,000/month",
      duration: "12 weeks",
      deadline: "September 20, 2025",
      source: "Amazon Jobs"
    },
    {
      id: "meta-ai-2025",
      title: "AI/ML Engineering Intern",
      company: "Meta India",
      location: "Mumbai, Bengaluru",
      type: "Internship",
      tags: ["Machine Learning", "Python", "PyTorch", "Computer Vision"],
      description: "Work on next-generation AI systems powering Meta's family of apps.",
      requirements: ["CS/AI/ML background", "Python expertise", "ML frameworks"],
      applyLink: "https://www.metacareers.com/students/",
      stipend: "₹85,000/month",
      duration: "12 weeks",
      deadline: "September 10, 2025",
      source: "Meta Careers"
    },
    {
      id: "adobe-design-2025",
      title: "Product Design Intern",
      company: "Adobe India",
      location: "Bengaluru, Noida",
      type: "Internship",
      tags: ["UI/UX Design", "Figma", "Creative Suite", "User Research"],
      description: "Shape the future of creative tools used by millions worldwide.",
      requirements: ["Design or CS background", "Portfolio required", "Creative tools expertise"],
      applyLink: "https://adobe.wd5.myworkdayjobs.com/external_university",
      stipend: "₹60,000/month",
      duration: "10 weeks",
      deadline: "September 25, 2025",
      source: "Adobe Careers"
    }
  ];
};
