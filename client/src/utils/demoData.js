/**
 * ==============================================================================
 * DEMO / PLACEHOLDER DATASET FOR AI SKILL TWIN
 * ==============================================================================
 * NOTE: These realistic placeholder values power the UI for the initial foundation
 * phase and will be replaced with live Supabase database queries and Gemini AI
 * analytics in subsequent development phases.
 * ==============================================================================
 */

export const DEMO_USER_PROFILE = {
  isDemoData: true,
  name: "Alex Morgan",
  headline: "Computer Science Undergraduate & Aspiring Full-Stack AI Engineer",
  university: "National Institute of Technology",
  degree: "B.Tech Computer Science & Engineering",
  graduationYear: 2026,
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  email: "alex.morgan@university.edu",
  targetRole: "Full Stack Developer",
};

// 1. AI Skill Twin Score
export const DEMO_SKILL_TWIN_DATA = {
  isDemoData: true,
  overallScore: 84, // out of 100
  tier: "Advanced Apprentice",
  lastUpdated: "2 days ago",
  monthlyGrowth: "+6.4%",
  breakdown: [
    { subject: "Frontend (React/Next)", score: 88, fullMark: 100 },
    { subject: "Backend (Node/Express)", score: 82, fullMark: 100 },
    { subject: "Databases (SQL/NoSQL)", score: 78, fullMark: 100 },
    { subject: "Data Structures & Algorithms", score: 85, fullMark: 100 },
    { subject: "System Design & DevOps", score: 62, fullMark: 100 },
    { subject: "Problem Solving / Aptitude", score: 86, fullMark: 100 },
  ],
  topCompetencies: [
    { name: "React.js & Tailwind CSS", level: "Proficient", score: 90 },
    { name: "JavaScript / TypeScript", level: "Proficient", score: 86 },
    { name: "REST API Architecture", level: "Intermediate", score: 82 },
    { name: "PostgreSQL & Supabase", level: "Intermediate", score: 79 },
  ]
};

// 2. Job Readiness
export const DEMO_JOB_READINESS_DATA = {
  isDemoData: true,
  readinessPercentage: 78,
  targetRole: "Full Stack Developer",
  benchmarkComparison: "Top 18% of peers aiming for this role",
  status: "High Potential",
  readinessTrajectory: [
    { month: "Jan", score: 58 },
    { month: "Feb", score: 64 },
    { month: "Mar", score: 70 },
    { month: "Apr", score: 78 },
  ],
  strengths: ["Modern React Ecosystem", "Algorithmic Speed", "UI/UX Aesthetic Sensibility"],
  criticalNeeds: ["Docker Containerization", "CI/CD Pipeline Hands-on", "System Scaling"]
};

// 3. Skill Gaps
export const DEMO_SKILL_GAPS_DATA = {
  isDemoData: true,
  totalGapsIdentified: 4,
  highPriorityCount: 2,
  gaps: [
    {
      id: "gap-1",
      skill: "Docker & Containerization",
      category: "DevOps",
      priority: "High",
      currentLevel: "Beginner",
      requiredLevel: "Intermediate",
      estimatedHoursToClose: 8,
      impactOnReadiness: "+5% Readiness"
    },
    {
      id: "gap-2",
      skill: "System Design & Scalability",
      category: "Architecture",
      priority: "High",
      currentLevel: "Novice",
      requiredLevel: "Intermediate",
      estimatedHoursToClose: 14,
      impactOnReadiness: "+7% Readiness"
    },
    {
      id: "gap-3",
      skill: "Redis Caching & PubSub",
      category: "Backend",
      priority: "Medium",
      currentLevel: "None",
      requiredLevel: "Basic",
      estimatedHoursToClose: 6,
      impactOnReadiness: "+3% Readiness"
    },
    {
      id: "gap-4",
      skill: "E2E Testing with Playwright",
      category: "Quality Assurance",
      priority: "Medium",
      currentLevel: "Beginner",
      requiredLevel: "Intermediate",
      estimatedHoursToClose: 5,
      impactOnReadiness: "+2% Readiness"
    },
  ]
};

// 4. Learning Progress
export const DEMO_LEARNING_PROGRESS_DATA = {
  isDemoData: true,
  activeStreakDays: 14,
  weeklyGoalHours: 12,
  completedHoursThisWeek: 8.5,
  activeRoadmaps: [
    {
      id: "rm-1",
      title: "Full Stack Mastery: Production Node & Postgres",
      progress: 74,
      totalModules: 16,
      completedModules: 12,
      nextLesson: "Database Indexing & Query Optimization",
      category: "Backend"
    },
    {
      id: "rm-2",
      title: "Modern Microservices with Docker",
      progress: 35,
      totalModules: 10,
      completedModules: 3,
      nextLesson: "Multi-stage Docker Builds for React",
      category: "DevOps"
    },
    {
      id: "rm-3",
      title: "Advanced Data Structures & Graphs",
      progress: 90,
      totalModules: 20,
      completedModules: 18,
      nextLesson: "Dijkstra & Minimum Spanning Trees",
      category: "DSA"
    }
  ]
};

// 5. Aptitude Score
export const DEMO_APTITUDE_DATA = {
  isDemoData: true,
  overallAptitudeScore: 86,
  percentile: 88, // 88th percentile
  testsTaken: 9,
  accuracyRate: "89.2%",
  avgSpeedSeconds: 42,
  sections: [
    { name: "Quantitative", score: 88, max: 100, status: "Excellent", color: "#6366f1" },
    { name: "Logical Reasoning", score: 84, max: 100, status: "Very Good", color: "#8b5cf6" },
    { name: "Verbal Ability", score: 86, max: 100, status: "Very Good", color: "#06b6d4" },
    { name: "Data Interpretation", score: 82, max: 100, status: "Good", color: "#10b981" },
  ]
};

// 6. Recommended Jobs
export const DEMO_RECOMMENDED_JOBS_DATA = {
  isDemoData: true,
  totalMatches: 24,
  jobs: [
    {
      id: "job-1",
      title: "Junior Full Stack Engineer",
      company: "CloudScale Technologies",
      location: "Bangalore, India (Hybrid)",
      type: "Full-time",
      matchScore: 92,
      salaryRange: "₹8 - ₹12 LPA",
      postedTime: "2 days ago",
      tags: ["React", "Node.js", "PostgreSQL", "Tailwind"]
    },
    {
      id: "job-2",
      title: "Associate Frontend Developer",
      company: "InnovateAI Labs",
      location: "Remote",
      type: "Full-time",
      matchScore: 88,
      salaryRange: "₹7 - ₹10 LPA",
      postedTime: "Just now",
      tags: ["React", "TypeScript", "Next.js", "REST"]
    },
    {
      id: "job-3",
      title: "Software Engineering Intern",
      company: "Apex Fintech",
      location: "Hyderabad, India (On-site)",
      type: "Internship (6 Mos)",
      matchScore: 85,
      salaryRange: "₹35,000 / mo Stipend",
      postedTime: "3 days ago",
      tags: ["DSA", "JavaScript", "Express", "SQL"]
    }
  ]
};

// 7. Preferred Location & Career Preferences
export const DEMO_LOCATION_PREFERENCES = {
  isDemoData: true,
  preferredLocations: [
    { city: "Bangalore", state: "Karnataka", priority: "Primary" },
    { city: "Hyderabad", state: "Telangana", priority: "Secondary" },
    { city: "Remote / Work from Anywhere", state: "Global", priority: "Open" }
  ],
  workMode: "Hybrid Preferred (Open to Remote)",
  willingToRelocate: true,
  targetSalaryCurrency: "INR",
  targetSalaryMin: "8 LPA",
  targetSalaryMax: "14 LPA",
  jobTypes: ["Full-time", "Internship", "Early Career Graduate"]
};

// 8. AI Career Mentor
export const DEMO_AI_CAREER_MENTOR_DATA = {
  isDemoData: true,
  mentorName: "Aura (AI Career Co-Pilot)",
  lastAnalysisTime: "1 hour ago",
  actionableInsight: "Completing your Docker milestone and deploying your full-stack project will boost your Job Readiness from 78% to 85% for Top Tier Tech companies.",
  quickPrompts: [
    "How can I improve my System Design score?",
    "Simulate a 10-minute React technical interview",
    "Review my portfolio projects for Full Stack roles",
    "Generate a 2-week Docker & Kubernetes study schedule"
  ]
};
