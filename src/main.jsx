import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const sections = [
  { id: "home", label: "Home" },
  { id: "planner", label: "Daily Study Planner" },
  { id: "topics", label: "Topics Library" },
  { id: "companies", label: "Company Guide" },
  { id: "questions", label: "Repeated Questions" },
  { id: "certifications", label: "Certifications" },
  { id: "mocks", label: "Mock Test Scheduler" },
  { id: "progress", label: "Progress Tracker" },
];

const defaultPlanner = [
  { id: 1, text: "Solve 3 DSA problems", tag: "DSA", minutes: 75, done: false },
  { id: 2, text: "Revise DBMS normalization", tag: "Core CS", minutes: 35, done: false },
  { id: 3, text: "Practice one HR answer", tag: "Interview", minutes: 20, done: false },
];

const weakAreas = ["aptitude", "coding", "SQL", "DBMS", "programming", "communication"];

const mockTestTypes = ["Aptitude", "Coding", "SQL", "DBMS", "Company specific mock test"];

const companies = [
  {
    name: "TCS",
    focus: "IT services, consulting, cloud, business solutions",
    category: "Service",
    roles: ["Assistant System Engineer", "Ninja Developer", "Digital Developer", "Graduate Trainee"],
    selectionProcess: "Online test, coding, technical interview, HR interview",
    roundCount: 4,
    rounds: [
      "Aptitude: quantitative ability, reasoning, verbal ability",
      "Coding: basic programming, arrays, strings, loops",
      "Technical: OOPs, DBMS, SQL, project explanation",
      "HR: communication, relocation, career goals",
    ],
    aptitude: ["Percentages", "Time and work", "Number systems", "Logical reasoning", "Verbal ability"],
    coding: ["Arrays", "Strings", "Patterns", "Basic recursion", "Math programs"],
    technical: ["OOPs", "DBMS", "SQL", "SDLC", "Final year project"],
    hr: ["Tell me about yourself", "Why TCS?", "Are you ready to relocate?", "Explain your strengths"],
    certifications: ["NPTEL Programming in Java", "AWS Cloud Practitioner", "Microsoft Azure Fundamentals"],
  },
  {
    name: "Infosys",
    focus: "Digital services, consulting, enterprise software",
    category: "Service",
    roles: ["Systems Engineer", "Digital Specialist Engineer", "Power Programmer", "Operations Executive"],
    selectionProcess: "Aptitude and coding assessment, technical interview, HR interview",
    roundCount: 3,
    rounds: [
      "Online test: mathematical ability, reasoning, pseudo-code, verbal",
      "Technical: programming basics, DBMS, SQL, project discussion",
      "HR: company fit, communication, flexibility",
    ],
    aptitude: ["Cryptarithmetic", "Permutation", "Probability", "Data interpretation", "Logical puzzles"],
    coding: ["Pattern programs", "Arrays", "Strings", "Searching", "Sorting basics"],
    technical: ["DBMS", "SQL joins", "OOPs", "Software engineering", "Project architecture"],
    hr: ["Why Infosys?", "Tell me about your project", "What are your short-term goals?", "Are you a team player?"],
    certifications: ["Infosys Springboard courses", "Oracle SQL", "NPTEL DBMS"],
  },
  {
    name: "Wipro",
    focus: "IT services, engineering, business process services",
    category: "Service",
    roles: ["Project Engineer", "Elite NLTH Developer", "Turbo Developer", "Trainee Engineer"],
    selectionProcess: "Online assessment, coding, essay or communication round, interview",
    roundCount: 4,
    rounds: [
      "Aptitude: quantitative, logical, verbal",
      "Coding: one or two beginner to intermediate programs",
      "Communication: essay writing or spoken assessment",
      "Interview: technical and HR discussion",
    ],
    aptitude: ["Ratios", "Averages", "Time speed distance", "Syllogisms", "Reading comprehension"],
    coding: ["Arrays", "Strings", "Loops", "Functions", "Number programs"],
    technical: ["C basics", "Java basics", "OOPs", "DBMS", "Project explanation"],
    hr: ["Why Wipro?", "What motivates you?", "Can you work in shifts?", "Describe a challenge you handled"],
    certifications: ["Java Programming", "Google IT Support", "Azure Fundamentals"],
  },
  {
    name: "Accenture",
    focus: "Consulting, technology services, cloud, operations",
    category: "Consulting",
    roles: ["Associate Software Engineer", "Packaged App Development Associate", "System and Application Services Associate"],
    selectionProcess: "Cognitive assessment, coding, communication assessment, interview",
    roundCount: 4,
    rounds: [
      "Cognitive and technical test: aptitude, reasoning, MS Office, networking basics",
      "Coding: basic programming problems",
      "Communication: pronunciation, fluency, listening",
      "Interview: project, role fit, HR scenarios",
    ],
    aptitude: ["Critical reasoning", "Data sufficiency", "Percentages", "Puzzles", "Verbal ability"],
    coding: ["Arrays", "Strings", "Conditional logic", "Basic algorithms", "Debugging"],
    technical: ["SDLC", "Cloud basics", "OOPs", "DBMS", "Computer networks"],
    hr: ["Why Accenture?", "Describe teamwork", "How do you handle pressure?", "Tell me about your project"],
    certifications: ["Azure Fundamentals", "AWS Cloud Practitioner", "ServiceNow Fundamentals"],
  },
  {
    name: "Cognizant",
    focus: "IT services, digital engineering, cloud, data",
    category: "Service",
    roles: ["Programmer Analyst Trainee", "GenC Developer", "GenC Next Developer"],
    selectionProcess: "Online test, coding, technical interview, HR interview",
    roundCount: 3,
    rounds: [
      "Online test: aptitude, reasoning, verbal, automata coding",
      "Technical: coding logic, DBMS, OOPs, project",
      "HR: communication, availability, career interest",
    ],
    aptitude: ["Data interpretation", "Blood relations", "Percentages", "Profit and loss", "Sentence correction"],
    coding: ["Arrays", "Strings", "Automata fix", "Sorting", "Basic DSA"],
    technical: ["OOPs", "DBMS", "SQL", "Operating systems", "Project database"],
    hr: ["Why Cognizant?", "What is your preferred technology?", "Tell me about a mistake you learned from"],
    certifications: ["SQL Certification", "AWS Cloud Practitioner", "NPTEL Java"],
  },
  {
    name: "Capgemini",
    focus: "Consulting, technology services, engineering services",
    category: "Consulting",
    roles: ["Analyst", "Software Engineer", "Senior Analyst", "Network Engineer Trainee"],
    selectionProcess: "Aptitude, game-based or behavioral test, coding, communication, interview",
    roundCount: 5,
    rounds: [
      "Aptitude: quantitative, logical, verbal",
      "Game-based or behavioral: attention, decision making",
      "Coding: basic programming problems",
      "Communication: spoken and written English",
      "Interview: technical plus HR",
    ],
    aptitude: ["Puzzles", "Directions", "Averages", "Time and work", "Grammar"],
    coding: ["Arrays", "Strings", "Pattern printing", "Number logic", "Functions"],
    technical: ["OOPs", "DBMS", "CN basics", "OS basics", "Project explanation"],
    hr: ["Why Capgemini?", "Are you comfortable with training?", "Describe your leadership experience"],
    certifications: ["Google Data Analytics", "Azure Fundamentals", "NPTEL Software Engineering"],
  },
  {
    name: "HCL",
    focus: "IT services, engineering R&D, infrastructure, cloud",
    category: "Service",
    roles: ["Graduate Engineer Trainee", "Software Engineer Trainee", "Analyst Trainee"],
    selectionProcess: "Online assessment, technical interview, HR interview",
    roundCount: 3,
    rounds: [
      "Online test: aptitude, reasoning, verbal, coding basics",
      "Technical: programming, networking, OS, project",
      "HR: flexibility, communication, company fit",
    ],
    aptitude: ["Number series", "Percentages", "Time speed distance", "Logical reasoning", "Verbal"],
    coding: ["C basics", "Arrays", "Strings", "Loops", "Simple algorithms"],
    technical: ["Computer networks", "Operating systems", "OOPs", "DBMS", "Linux basics"],
    hr: ["Why HCL?", "Are you open to support roles?", "What are your strengths and weaknesses?"],
    certifications: ["CCNA basics", "Linux Essentials", "Azure Fundamentals"],
  },
  {
    name: "Tech Mahindra",
    focus: "IT services, telecom, digital transformation",
    category: "Service",
    roles: ["Associate Software Engineer", "Trainee Engineer", "Technical Support Associate"],
    selectionProcess: "Aptitude test, essay or communication test, technical interview, HR",
    roundCount: 4,
    rounds: [
      "Aptitude: quantitative, reasoning, English",
      "Communication: essay, grammar, spoken English",
      "Technical: programming basics, DBMS, CN",
      "HR: role fit and flexibility",
    ],
    aptitude: ["Percentages", "Averages", "Analogy", "Coding-decoding", "Grammar"],
    coding: ["Basic C programs", "Strings", "Arrays", "Pattern programs", "Debugging"],
    technical: ["Computer networks", "OOPs", "DBMS", "SQL", "Project explanation"],
    hr: ["Why Tech Mahindra?", "Are you comfortable in telecom projects?", "Tell me about your hobbies"],
    certifications: ["Networking Fundamentals", "Google IT Support", "Java Programming"],
  },
  {
    name: "Deloitte",
    focus: "Consulting, audit, tax, risk advisory, technology",
    category: "Consulting",
    roles: ["Analyst", "Business Technology Analyst", "Cyber Analyst", "Data Analyst"],
    selectionProcess: "Online assessment, case or technical interview, HR interview",
    roundCount: 3,
    rounds: [
      "Online test: aptitude, reasoning, verbal, business scenarios",
      "Technical or case: SQL, analytics, project, problem solving",
      "HR: communication, client mindset, culture fit",
    ],
    aptitude: ["Data interpretation", "Logical reasoning", "Percentages", "Probability", "Business judgment"],
    coding: ["SQL queries", "Arrays", "Data handling", "Python basics", "Problem solving"],
    technical: ["SQL", "Excel basics", "Data analytics", "Cybersecurity basics", "Cloud fundamentals"],
    hr: ["Why Deloitte?", "How would you handle a client issue?", "Tell me about a leadership moment"],
    certifications: ["Google Data Analytics", "Power BI", "AWS Cloud Practitioner"],
  },
  {
    name: "IBM",
    focus: "Hybrid cloud, AI, consulting, enterprise technology",
    category: "Product and Service",
    roles: ["Associate System Engineer", "Application Developer", "Data Engineer Trainee", "Technical Support Engineer"],
    selectionProcess: "Cognitive ability test, coding, English assessment, technical and HR interview",
    roundCount: 4,
    rounds: [
      "Cognitive test: numerical, logical, learning agility",
      "Coding: programming and problem solving",
      "English: grammar and communication",
      "Interview: technical concepts, project, HR",
    ],
    aptitude: ["Number series", "Logical reasoning", "Data interpretation", "Verbal ability", "Learning agility"],
    coding: ["Arrays", "Strings", "Hash maps", "SQL logic", "Basic algorithms"],
    technical: ["Cloud basics", "AI basics", "OOPs", "DBMS", "Operating systems"],
    hr: ["Why IBM?", "What do you know about cloud and AI?", "Explain your project impact"],
    certifications: ["IBM SkillsBuild AI", "IBM Cloud Essentials", "Python for Data Science"],
  },
  {
    name: "LTIMindtree",
    focus: "Digital transformation, cloud, data, enterprise applications",
    category: "Service",
    roles: ["Graduate Engineer Trainee", "Software Engineer", "Data Engineer Trainee", "Cloud Trainee"],
    selectionProcess: "Aptitude and coding test, technical interview, HR interview",
    roundCount: 3,
    rounds: [
      "Online test: aptitude, reasoning, coding, technical MCQs",
      "Technical: programming, DBMS, SQL, project",
      "HR: career goals, joining readiness, communication",
    ],
    aptitude: ["Percentages", "Profit and loss", "Syllogisms", "Puzzles", "Reading comprehension"],
    coding: ["Arrays", "Strings", "Sorting", "Recursion basics", "SQL queries"],
    technical: ["SQL", "DBMS", "OOPs", "Cloud basics", "Final year project"],
    hr: ["Why LTIMindtree?", "Are you ready for training?", "What technology do you want to work in?"],
    certifications: ["Azure Fundamentals", "Oracle SQL", "AWS Cloud Practitioner"],
  },
];

const topicLibrary = [
  {
    name: "Aptitude",
    importance: "Most service-based company tests use it to shortlist students quickly before interviews.",
    difficulty: "Beginner",
    companies: ["TCS", "Accenture", "Infosys", "Wipro"],
  },
  {
    name: "Reasoning",
    importance: "It checks logical thinking, pattern recognition, and speed during online assessments.",
    difficulty: "Beginner",
    companies: ["Accenture", "Cognizant", "Capgemini", "TCS"],
  },
  {
    name: "Programming",
    importance: "It proves you understand syntax, control flow, functions, and basic problem solving.",
    difficulty: "Intermediate",
    companies: ["Infosys", "TCS", "Wipro", "HCL"],
  },
  {
    name: "Coding / DSA",
    importance: "Product companies and higher packages rely on DSA to judge problem-solving depth.",
    difficulty: "Advanced",
    companies: ["Amazon", "Microsoft", "Zoho", "Flipkart"],
  },
  {
    name: "SQL",
    importance: "SQL is frequently tested for developer, analyst, support, and backend roles.",
    difficulty: "Intermediate",
    companies: ["Infosys", "TCS", "Accenture", "Deloitte"],
  },
  {
    name: "DBMS",
    importance: "Interviewers use DBMS to check database design, transactions, keys, and normalization basics.",
    difficulty: "Intermediate",
    companies: ["Infosys", "TCS", "Cognizant", "Oracle"],
  },
  {
    name: "OS",
    importance: "Operating System concepts show whether you understand processes, memory, and deadlocks.",
    difficulty: "Intermediate",
    companies: ["Amazon", "Microsoft", "Infosys", "Zoho"],
  },
  {
    name: "Computer Networks",
    importance: "Networking is important for web, cloud, backend, support, and system-oriented interviews.",
    difficulty: "Intermediate",
    companies: ["Cisco", "TCS", "Accenture", "HCL"],
  },
  {
    name: "OOPs",
    importance: "OOPs questions appear in almost every technical interview for CSE students.",
    difficulty: "Beginner",
    companies: ["TCS", "Infosys", "Accenture", "Amazon"],
  },
  {
    name: "HR Interview",
    importance: "HR rounds test communication, confidence, project clarity, and company fit.",
    difficulty: "Beginner",
    companies: ["All placement companies"],
  },
];

const companyPriorities = {
  TCS: {
    main: "Aptitude and communication",
    topic: "number systems, percentages, and basic programming logic",
    coding: "reverse a string and count vowels without using built-in shortcuts",
    revision: "OOP principles, DBMS keys, and your final year project flow",
    interview: "prepare a clear self-introduction and one project explanation",
  },
  Infosys: {
    main: "Pseudo-code, DBMS, and problem solving",
    topic: "SQL joins, normalization, and pattern-based logic",
    coding: "print a star pattern and explain the loop logic line by line",
    revision: "DBMS normalization, SQL joins, and basic SDLC concepts",
    interview: "practice explaining how you debug code under time pressure",
  },
  Accenture: {
    main: "Aptitude, coding basics, and communication",
    topic: "logical reasoning, arrays, and SDLC fundamentals",
    coding: "find the second largest number in an array",
    revision: "software engineering basics, OOP, and common HR scenarios",
    interview: "prepare one STAR-format answer for teamwork or conflict",
  },
  Amazon: {
    main: "DSA depth and leadership examples",
    topic: "trees, hash maps, recursion, and time complexity",
    coding: "solve two-sum, then discuss an optimized hash map approach",
    revision: "arrays, linked lists, trees, graphs, and complexity analysis",
    interview: "map one project story to ownership, learning, and customer focus",
  },
};

const weakAreaPlans = {
  aptitude: {
    topic: "speed math, percentages, ratios, and time-work basics",
    practice: 18,
    coding: "write a program to calculate compound interest",
    revision: "quick formulas for percentages, averages, and probability",
    interview: "practice explaining how you manage timed assessments",
  },
  coding: {
    topic: "arrays, strings, two-pointer technique, and complexity basics",
    practice: 8,
    coding: "solve maximum subarray or longest unique substring",
    revision: "common patterns: frequency map, sorting, and sliding window",
    interview: "explain brute force first, then optimize with complexity tradeoffs",
  },
  SQL: {
    topic: "SELECT, JOIN, GROUP BY, HAVING, and subqueries",
    practice: 12,
    coding: "write SQL to find the second highest salary from an employee table",
    revision: "inner join vs left join, aggregate functions, and constraints",
    interview: "answer one database design question using a student placement schema",
  },
  DBMS: {
    topic: "normalization, keys, transactions, indexing, and ER diagrams",
    practice: 10,
    coding: "draw an ER model for a campus placement portal",
    revision: "ACID properties, 1NF to 3NF, primary key, and foreign key",
    interview: "explain a DBMS concept using your project database",
  },
  programming: {
    topic: "OOP, functions, loops, exceptions, and clean code basics",
    practice: 9,
    coding: "implement a student class with marks, grade calculation, and validation",
    revision: "inheritance, polymorphism, abstraction, and encapsulation",
    interview: "practice explaining one program you wrote from input to output",
  },
  communication: {
    topic: "self-introduction, project storytelling, and concise answers",
    practice: 6,
    coding: "walk through one solved coding problem aloud for five minutes",
    revision: "resume points, project role, strengths, and common HR answers",
    interview: "record and improve answers for tell me about yourself and why this company",
  },
};

const questionCategories = ["aptitude", "reasoning", "coding", "SQL", "DBMS", "OOPs", "HR"];

const repeatedQuestionTemplates = {
  aptitude: [
    "A shopkeeper gives 20% discount on a product marked at 500. What is the selling price?",
    "A train covers 120 km in 2 hours. What is its average speed?",
    "If A can complete a task in 10 days and B in 15 days, how long will they take together?",
    "Find the simple interest on 8000 for 2 years at 5% per annum.",
    "The average of five numbers is 24. If one number is 30, what is the average of the remaining four?",
    "A number is increased by 25% and then decreased by 20%. What is the final change?",
    "In how many ways can 3 students be selected from 5 students?",
    "A bag contains 3 red balls and 2 blue balls. What is the probability of picking a red ball?",
    "Find the ratio of 45 minutes to 2 hours.",
    "A person buys an item for 900 and sells it for 1080. Find the profit percentage.",
  ],
  reasoning: [
    "Complete the series: 2, 4, 8, 16, __.",
    "If CAT is coded as DBU, how is DOG coded?",
    "Rahul is facing north. He turns right, then left, then right. Which direction is he facing?",
    "Find the odd one out: Apple, Mango, Carrot, Banana.",
    "If all engineers are students and some students are coders, what can be concluded?",
    "Arrange these words in dictionary order: code, college, company, compile.",
    "In a row of 20 students, Riya is 7th from the left. What is her position from the right?",
    "A is the brother of B. B is the daughter of C. How is A related to C?",
    "Choose the missing term: AZ, BY, CX, __.",
    "If Monday is coded as 1, Tuesday as 2, what code will Friday have?",
  ],
  coding: [
    "Write a program to reverse a string without using a built-in reverse method.",
    "Write a program to check whether a number is prime.",
    "Write a program to find the largest element in an array.",
    "Write a program to count vowels in a given string.",
    "Write a program to print the Fibonacci series up to n terms.",
    "Write a program to check whether a string is a palindrome.",
    "Write a program to find the factorial of a number.",
    "Write a program to sort an array in ascending order.",
    "Write a program to find the second largest number in an array.",
    "Write a program to remove duplicate elements from an array.",
  ],
  SQL: [
    "Write a query to display all records from a Students table.",
    "Write a query to find the second highest salary from an Employee table.",
    "Write a query to count employees in each department.",
    "Write a query to display students whose marks are greater than 80.",
    "Write a query using INNER JOIN between Employee and Department tables.",
    "Write a query to find duplicate email IDs in a Users table.",
    "Write a query to sort employees by salary in descending order.",
    "Write a query to update a student's city based on roll number.",
    "Write a query to delete records where status is inactive.",
    "Write a query using GROUP BY and HAVING to find departments with more than 5 employees.",
  ],
  DBMS: [
    "What is DBMS and why is it used?",
    "Explain primary key and foreign key with an example.",
    "What is normalization and why is 3NF important?",
    "Explain the difference between DBMS and RDBMS.",
    "What are ACID properties in transactions?",
    "What is an index in a database?",
    "Explain one-to-one, one-to-many, and many-to-many relationships.",
    "What is a transaction and why is rollback needed?",
    "What is the difference between DELETE, DROP, and TRUNCATE?",
    "Draw a simple ER diagram for a college placement system.",
  ],
  OOPs: [
    "What are the four main pillars of OOPs?",
    "Explain inheritance with a simple example.",
    "What is polymorphism?",
    "What is the difference between abstraction and encapsulation?",
    "What is a constructor?",
    "What is method overloading?",
    "What is method overriding?",
    "What is the difference between class and object?",
    "What is an interface?",
    "Explain access modifiers: public, private, and protected.",
  ],
  HR: [
    "Tell me about yourself.",
    "Why do you want to join this company?",
    "Explain your final year project in simple words.",
    "What are your strengths and weaknesses?",
    "Where do you see yourself in five years?",
    "Are you comfortable with relocation?",
    "Describe a time when you worked in a team.",
    "How do you handle pressure during deadlines?",
    "Why should we hire you?",
    "Do you have any questions for us?",
  ],
};

const questionBank = companies.flatMap((company) =>
  questionCategories.flatMap((category) =>
    repeatedQuestionTemplates[category].map((question, index) => ({
      id: `${company.name}-${category}-${index}`.replace(/\s+/g, "-").toLowerCase(),
      company: company.name,
      type: category,
      question:
        category === "HR"
          ? `${question} Answer it for a ${company.name} fresher interview.`
          : `${question} (${company.name} repeated practice)`,
    }))
  )
);

const certifications = [
  {
    id: "programming-java",
    category: "Programming",
    name: "NPTEL Programming in Java",
    bestFor: "TCS, Infosys, Wipro, Cognizant",
    difficulty: "Beginner",
    cost: "Free to learn, paid certificate",
    useful: "Builds confidence in OOPs, Java syntax, and coding interview basics.",
    time: "8-12 weeks",
  },
  {
    id: "sql-oracle",
    category: "SQL and Database",
    name: "Oracle Database SQL Certified Foundations",
    bestFor: "Infosys, Deloitte, LTIMindtree, Cognizant",
    difficulty: "Beginner",
    cost: "Paid",
    useful: "Shows readiness for SQL queries, joins, constraints, and database roles.",
    time: "3-5 weeks",
  },
  {
    id: "cloud-aws",
    category: "Cloud",
    name: "AWS Cloud Practitioner",
    bestFor: "Accenture, Deloitte, IBM, LTIMindtree",
    difficulty: "Beginner",
    cost: "Paid",
    useful: "Covers cloud basics, AWS services, pricing, and deployment awareness.",
    time: "4-6 weeks",
  },
  {
    id: "networking-ccna",
    category: "Networking",
    name: "Cisco Networking Basics",
    bestFor: "HCL, Tech Mahindra, IBM, TCS",
    difficulty: "Beginner",
    cost: "Free",
    useful: "Helps with CN interview questions, IP addressing, routing, and support roles.",
    time: "2-4 weeks",
  },
  {
    id: "servicenow-csa",
    category: "ServiceNow",
    name: "ServiceNow Certified System Administrator",
    bestFor: "Accenture, Capgemini, Deloitte, Cognizant",
    difficulty: "Intermediate",
    cost: "Paid",
    useful: "Useful for ITSM, workflow automation, and enterprise platform projects.",
    time: "4-8 weeks",
  },
  {
    id: "salesforce-associate",
    category: "Salesforce",
    name: "Salesforce Associate",
    bestFor: "Deloitte, Accenture, Capgemini, IBM",
    difficulty: "Beginner",
    cost: "Paid",
    useful: "Introduces CRM concepts, Salesforce ecosystem, and business application roles.",
    time: "3-5 weeks",
  },
  {
    id: "data-google",
    category: "Data Analytics",
    name: "Google Data Analytics Professional Certificate",
    bestFor: "Deloitte, IBM, Accenture, LTIMindtree",
    difficulty: "Beginner",
    cost: "Paid",
    useful: "Builds Excel, SQL, dashboards, and data storytelling skills for analyst roles.",
    time: "2-4 months",
  },
  {
    id: "ai-ibm",
    category: "AI basics",
    name: "IBM AI Foundations for Everyone",
    bestFor: "IBM, Accenture, Deloitte, Infosys",
    difficulty: "Beginner",
    cost: "Free to audit, paid certificate",
    useful: "Explains AI terms, use cases, prompt basics, and responsible AI awareness.",
    time: "2-3 weeks",
  },
];

const progressTopics = [
  "Arrays",
  "Strings",
  "Linked Lists",
  "Trees",
  "Graphs",
  "SQL",
  "Operating Systems",
  "OOP",
  "Computer Networks",
  "Projects",
  "Aptitude",
  "HR Preparation",
];

const defaultProgress = {
  topicsCompleted: Object.fromEntries(progressTopics.map((topic) => [topic, false])),
  companyPreparation: 0,
  codingSolved: 0,
  codingGoal: 100,
  mockTestsCompleted: 0,
  mockTestsGoal: 20,
};

function normalizeProgress(progress) {
  const storedTopics = progress?.topicsCompleted ?? {};
  const looksLikeOldTopicMap = progress && !progress.topicsCompleted;

  return {
    topicsCompleted: Object.fromEntries(
      progressTopics.map((topic) => [
        topic,
        looksLikeOldTopicMap ? Number(progress[topic] ?? 0) >= 100 : Boolean(storedTopics[topic]),
      ])
    ),
    companyPreparation: Number(progress?.companyPreparation ?? 0),
    codingSolved: Number(progress?.codingSolved ?? 0),
    codingGoal: Number(progress?.codingGoal ?? 100),
    mockTestsCompleted: Number(progress?.mockTestsCompleted ?? 0),
    mockTestsGoal: Number(progress?.mockTestsGoal ?? 20),
  };
}

function percent(value, total) {
  if (!total) return 0;
  return Math.max(0, Math.min(100, Math.round((Number(value) / Number(total)) * 100)));
}

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

function generateStudyPlan({ availableTime, targetCompany, weakArea }) {
  const company = companyPriorities[targetCompany] ?? {
    main: "Aptitude, coding basics, core CS, and communication",
    topic: "aptitude, programming basics, SQL, OOPs, and project explanation",
    coding: "solve one array or string problem and explain your approach clearly",
    revision: "OOPs, DBMS, SQL, OS basics, and your final year project",
    interview: "prepare self-introduction, project explanation, and role interest",
  };
  const weak = weakAreaPlans[weakArea];
  const totalMinutes = Math.max(60, Number(availableTime) || 120);
  const practiceCount = Math.max(4, Math.round((weak.practice * totalMinutes) / 150));
  const minutes = {
    topic: Math.max(20, Math.round(totalMinutes * 0.24)),
    practice: Math.max(20, Math.round(totalMinutes * 0.24)),
    coding: Math.max(25, Math.round(totalMinutes * 0.26)),
    revision: Math.max(15, Math.round(totalMinutes * 0.14)),
    interview: Math.max(15, Math.round(totalMinutes * 0.12)),
  };

  return [
    {
      text: `Learn ${weak.topic}; connect it with ${targetCompany}'s priority: ${company.main}.`,
      tag: "Topic",
      minutes: minutes.topic,
    },
    {
      text: `Practice ${practiceCount} ${weakArea} questions in timed mode.`,
      tag: "Practice",
      minutes: minutes.practice,
    },
    {
      text: `Coding problem: ${weak.coding}. Company focus: ${company.coding}.`,
      tag: "Coding",
      minutes: minutes.coding,
    },
    {
      text: `Revise ${weak.revision}. Also review ${company.revision}.`,
      tag: "Revision",
      minutes: minutes.revision,
    },
    {
      text: `Interview prep: ${weak.interview}. For ${targetCompany}, ${company.interview}.`,
      tag: "Interview",
      minutes: minutes.interview,
    },
  ].map((task, index) => ({
    ...task,
    id: Date.now() + index,
    company: targetCompany,
    weakArea,
    generated: true,
    done: false,
  }));
}

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [planner, setPlanner] = useLocalStorage("placementprep-planner", defaultPlanner);
  const [savedQuestions, setSavedQuestions] = useLocalStorage("placementprep-saved-questions", []);
  const [certStatus, setCertStatus] = useLocalStorage("placementprep-certifications", {});
  const [mockTests, setMockTests] = useLocalStorage("placementprep-mock-tests", []);
  const [progress, setProgress] = useLocalStorage(
    "placementprep-progress",
    defaultProgress
  );

  const plannerDone = planner.filter((task) => task.done).length;
  const normalizedProgress = normalizeProgress(progress);
  const topicsDone = Object.values(normalizedProgress.topicsCompleted).filter(Boolean).length;
  const progressAverage = Math.round(
    [
      percent(topicsDone, progressTopics.length),
      percent(plannerDone, planner.length),
      normalizedProgress.companyPreparation,
      percent(normalizedProgress.codingSolved, normalizedProgress.codingGoal),
      percent(normalizedProgress.mockTestsCompleted, normalizedProgress.mockTestsGoal),
    ].reduce((total, value) => total + value, 0) / 5
  );
  const certificationsDone = Object.values(certStatus).filter(Boolean).length;
  const currentSection = sections.find((section) => section.id === activeSection) ?? sections[0];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">P</span>
          <div>
            <strong>PlacementPrep AI</strong>
            <small>4th year CSE prep</small>
          </div>
        </div>

        <nav className="nav-list" aria-label="Main navigation">
          {sections.map((section) => (
            <button
              key={section.id}
              className={activeSection === section.id ? "active" : ""}
              onClick={() => setActiveSection(section.id)}
            >
              {section.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="dashboard-main">
        <header className="top-header">
          <div>
            <span>Workspace</span>
            <strong>{currentSection.label}</strong>
          </div>
          <div className="top-stats" aria-label="Preparation snapshot">
            <span>{progressAverage}% ready</span>
            <span>{plannerDone}/{planner.length} tasks</span>
            <span>{mockTests.filter((mock) => !mock.completed).length} mocks due</span>
          </div>
        </header>

        <div className="content">
          {activeSection === "home" && (
            <Home
              plannerDone={plannerDone}
              totalTasks={planner.length}
              progressAverage={progressAverage}
              certificationsDone={certificationsDone}
              setActiveSection={setActiveSection}
            />
          )}
          {activeSection === "planner" && <Planner planner={planner} setPlanner={setPlanner} />}
          {activeSection === "topics" && <TopicsLibrary setActiveSection={setActiveSection} />}
          {activeSection === "companies" && <CompanyGuide />}
          {activeSection === "questions" && (
            <RepeatedQuestions savedQuestions={savedQuestions} setSavedQuestions={setSavedQuestions} />
          )}
          {activeSection === "certifications" && (
            <Certifications certStatus={certStatus} setCertStatus={setCertStatus} />
          )}
          {activeSection === "mocks" && <MockTestScheduler mockTests={mockTests} setMockTests={setMockTests} />}
          {activeSection === "progress" && (
            <ProgressTracker planner={planner} progress={progress} setProgress={setProgress} />
          )}
        </div>
      </main>
    </div>
  );
}

function PageHeader({ label, title, children }) {
  return (
    <header className="page-header">
      <span className="eyebrow">{label}</span>
      <h1>{title}</h1>
      <p>{children}</p>
    </header>
  );
}

function Home({ plannerDone, totalTasks, progressAverage, certificationsDone, setActiveSection }) {
  return (
    <>
      <PageHeader label="Placement dashboard" title="Prepare steadily, interview confidently.">
        A simple workspace for planning daily study, revising repeated questions, tracking topics, and staying
        ready for company drives.
      </PageHeader>

      <section className="metric-grid" aria-label="Preparation summary">
        <Metric title="Today's Tasks" value={`${plannerDone}/${totalTasks}`} detail="completed" />
        <Metric title="Overall Progress" value={`${progressAverage}%`} detail="average readiness" />
        <Metric title="Certifications" value={`${certificationsDone}/${certifications.length}`} detail="marked complete" />
      </section>

      <section className="action-panel">
        <div>
          <h2>Start with today's focus</h2>
          <p>Pick one DSA block, one core CS concept, and one interview practice item.</p>
        </div>
        <div className="quick-actions">
          <button onClick={() => setActiveSection("planner")}>Plan Today</button>
          <button onClick={() => setActiveSection("questions")}>Revise Questions</button>
          <button onClick={() => setActiveSection("progress")}>Update Progress</button>
        </div>
      </section>

      <section className="roadmap">
        <h2>Suggested weekly rhythm</h2>
        <div className="timeline">
          <span>DSA practice</span>
          <span>Core CS revision</span>
          <span>Company prep</span>
          <span>Mock interview</span>
        </div>
      </section>
    </>
  );
}

function Metric({ title, value, detail }) {
  return (
    <article className="metric-card">
      <span>{title}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

function Planner({ planner, setPlanner }) {
  const [taskText, setTaskText] = useState("");
  const [tag, setTag] = useState("DSA");
  const [minutes, setMinutes] = useState(45);
  const [availableTime, setAvailableTime] = useState(150);
  const [targetCompany, setTargetCompany] = useState("TCS");
  const [weakArea, setWeakArea] = useState("coding");
  const totalMinutes = planner.reduce((sum, task) => sum + Number(task.minutes), 0);
  const completedMinutes = planner
    .filter((task) => task.done)
    .reduce((sum, task) => sum + Number(task.minutes), 0);
  const completionPercent = planner.length ? Math.round((completedMinutes / totalMinutes) * 100) : 0;

  function addTask(event) {
    event.preventDefault();
    if (!taskText.trim()) return;
    setPlanner([
      ...planner,
      { id: Date.now(), text: taskText.trim(), tag, minutes: Number(minutes), done: false },
    ]);
    setTaskText("");
    setMinutes(45);
  }

  function toggleTask(id) {
    setPlanner(planner.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  }

  function removeTask(id) {
    setPlanner(planner.filter((task) => task.id !== id));
  }

  function createGeneratedPlan(event) {
    event.preventDefault();
    const generatedTasks = generateStudyPlan({ availableTime, targetCompany, weakArea });
    setPlanner(generatedTasks);
  }

  return (
    <>
      <PageHeader label="Daily Study Planner" title="Keep today's preparation realistic.">
        Generate a company-wise plan from your available time, target company, and weakest area.
      </PageHeader>

      <section className="planner-generator">
        <form className="generator-form" onSubmit={createGeneratedPlan}>
          <label>
            <span>Available time today</span>
            <input
              type="number"
              min="60"
              max="480"
              step="15"
              value={availableTime}
              onChange={(event) => setAvailableTime(event.target.value)}
              aria-label="Available time today in minutes"
            />
          </label>
          <label>
            <span>Target company</span>
            <select
              value={targetCompany}
              onChange={(event) => setTargetCompany(event.target.value)}
              aria-label="Target company"
            >
              {companies.map((company) => (
                <option key={company.name}>{company.name}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Weak area</span>
            <select value={weakArea} onChange={(event) => setWeakArea(event.target.value)} aria-label="Weak area">
              {weakAreas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </label>
          <button type="submit">Generate Plan</button>
        </form>
        <div className="priority-box">
          <span>Company-wise priority</span>
          <strong>
            {(companyPriorities[targetCompany] ?? {
              main: "Aptitude, coding basics, core CS, and communication",
            }).main}
          </strong>
          <p>
            {(companyPriorities[targetCompany] ?? {
              topic: "aptitude, programming basics, SQL, OOPs, and project explanation",
            }).topic}
          </p>
        </div>
      </section>

      <form className="planner-form" onSubmit={addTask}>
        <input
          value={taskText}
          onChange={(event) => setTaskText(event.target.value)}
          placeholder="Example: Revise SQL joins"
          aria-label="Study task"
        />
        <select value={tag} onChange={(event) => setTag(event.target.value)} aria-label="Task category">
          <option>DSA</option>
          <option>Core CS</option>
          <option>Aptitude</option>
          <option>Interview</option>
          <option>Project</option>
        </select>
        <input
          type="number"
          min="10"
          max="180"
          step="5"
          value={minutes}
          onChange={(event) => setMinutes(event.target.value)}
          aria-label="Minutes"
        />
        <button type="submit">Add Task</button>
      </form>

      <section className="list-card">
        <div className="list-header">
          <div>
            <h2>Today's plan</h2>
            <small>{completionPercent}% completed</small>
          </div>
          <span>{completedMinutes}/{totalMinutes} minutes</span>
        </div>
        {planner.map((task) => (
          <article key={task.id} className={`task-row ${task.done ? "done" : ""}`}>
            <label>
              <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
              <span>
                {task.text}
                {task.generated && (
                  <small>
                    {task.company} priority for {task.weakArea}
                  </small>
                )}
              </span>
            </label>
            <div>
              <span className="pill">{task.tag}</span>
              <span className="time">{task.minutes}m</span>
              <button className="text-button" onClick={() => removeTask(task.id)}>
                Remove
              </button>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

function TopicsLibrary({ setActiveSection }) {
  return (
    <>
      <PageHeader label="Topics Library" title="Placement topics, sorted for CSE preparation.">
        Use this library to understand what to study, why it matters, how hard it is, and which companies
        commonly ask it.
      </PageHeader>

      <section className="topic-grid">
        {topicLibrary.map((topic) => (
          <article className="topic-card" key={topic.name}>
            <div className="topic-card-header">
              <h2>{topic.name}</h2>
              <span className={`difficulty ${topic.difficulty.toLowerCase()}`}>{topic.difficulty}</span>
            </div>
            <p>{topic.importance}</p>
            <div className="company-tags" aria-label={`Companies that ask ${topic.name}`}>
              {topic.companies.map((company) => (
                <span key={company}>{company}</span>
              ))}
            </div>
            <button onClick={() => setActiveSection("questions")}>Practice</button>
          </article>
        ))}
      </section>
    </>
  );
}

function CompanyGuide() {
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [roleFilter, setRoleFilter] = useState("All");
  const categories = ["All", ...new Set(companies.map((company) => company.category))];
  const roleGroups = ["All", "Developer", "Analyst", "Cloud", "Support", "Data"];
  const visibleCompanies = companies.filter((company) => {
    const categoryMatches = categoryFilter === "All" || company.category === categoryFilter;
    const roleMatches =
      roleFilter === "All" ||
      company.roles.some((role) => role.toLowerCase().includes(roleFilter.toLowerCase()));
    return categoryMatches && roleMatches;
  });

  return (
    <>
      <PageHeader label="Company Guide" title="Know what each drive is likely to test.">
        Filter companies, compare fresher roles, and prepare round-by-round for common campus drives.
      </PageHeader>

      <section className="company-filters" aria-label="Company guide filters">
        <div>
          <span>Company type</span>
          <div className="filter-row">
            {categories.map((category) => (
              <button
                key={category}
                className={categoryFilter === category ? "active" : ""}
                onClick={() => setCategoryFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <div>
          <span>Role focus</span>
          <div className="filter-row">
            {roleGroups.map((role) => (
              <button
                key={role}
                className={roleFilter === role ? "active" : ""}
                onClick={() => setRoleFilter(role)}
              >
                {role}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="company-grid">
        {visibleCompanies.map((company) => (
          <article className="company-card" key={company.name}>
            <div className="company-title">
              <h2>{company.name}</h2>
              <span>{company.focus}</span>
            </div>
            <div className="company-meta">
              <span>{company.category}</span>
              <span>{company.roundCount} rounds</span>
            </div>

            <CompanySection title="Fresher roles" items={company.roles} />
            <CompanySection title="Selection process" items={[company.selectionProcess]} />
            <CompanySection title="What is asked in each round" items={company.rounds} />
            <CompanySection title="Most asked aptitude topics" items={company.aptitude} />
            <CompanySection title="Most asked coding topics" items={company.coding} />
            <CompanySection title="Technical interview topics" items={company.technical} />
            <CompanySection title="HR interview questions" items={company.hr} />
            <CompanySection title="Best certifications" items={company.certifications} />
          </article>
        ))}
      </section>
    </>
  );
}

function CompanySection({ title, items }) {
  return (
    <div className="company-section">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function RepeatedQuestions({ savedQuestions, setSavedQuestions }) {
  const [selectedCompany, setSelectedCompany] = useState("TCS");
  const [selectedCategory, setSelectedCategory] = useState("aptitude");
  const [searchTerm, setSearchTerm] = useState("");
  const companyOptions = companies.map((company) => company.name);
  const visibleQuestions = questionBank.filter((question) => {
    const companyMatches = question.company === selectedCompany;
    const categoryMatches = question.type === selectedCategory;
    const searchMatches = question.question.toLowerCase().includes(searchTerm.trim().toLowerCase());
    return companyMatches && categoryMatches && searchMatches;
  });

  function toggleSaved(id) {
    setSavedQuestions(
      savedQuestions.includes(id)
        ? savedQuestions.filter((savedId) => savedId !== id)
        : [...savedQuestions, id]
    );
  }

  return (
    <>
      <PageHeader label="Repeated Questions" title="Revise the questions that keep coming back.">
        Select a company and category, then search beginner-friendly repeated questions for service-based
        placement exams.
      </PageHeader>

      <section className="question-controls">
        <label>
          <span>Company</span>
          <select
            value={selectedCompany}
            onChange={(event) => setSelectedCompany(event.target.value)}
            aria-label="Select company"
          >
            {companyOptions.map((company) => (
              <option key={company}>{company}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Category</span>
          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            aria-label="Select category"
          >
            {questionCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Search</span>
          <input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search within selected questions"
            aria-label="Search questions"
          />
        </label>
      </section>

      <div className="question-summary">
        <strong>{visibleQuestions.length}</strong>
        <span>
          questions for {selectedCompany} / {selectedCategory}
        </span>
      </div>

      <section className="question-list">
        {visibleQuestions.map((question) => (
          <article className="question-card" key={question.id}>
            <div className="question-meta">
              <span className="pill">{question.company}</span>
              <span className="pill">{question.type}</span>
            </div>
            <h2>{question.question}</h2>
            <button onClick={() => toggleSaved(question.id)}>
              {savedQuestions.includes(question.id) ? "Saved" : "Save"}
            </button>
          </article>
        ))}
        {visibleQuestions.length === 0 && (
          <article className="empty-state">
            <h2>No questions found</h2>
            <p>Try a shorter search term or choose another category.</p>
          </article>
        )}
      </section>
    </>
  );
}

function Certifications({ certStatus, setCertStatus }) {
  return (
    <>
      <PageHeader label="Certifications" title="Add proof of skills to your resume.">
        Choose certifications that match common CSE fresher roles in service-based and consulting companies.
      </PageHeader>

      <section className="cert-grid">
        {certifications.map((certification) => (
          <article className="cert-card" key={certification.id}>
            <div className="cert-card-top">
              <span className="pill">{certification.category}</span>
              <label>
                <input
                  type="checkbox"
                  checked={Boolean(certStatus[certification.id])}
                  onChange={() =>
                    setCertStatus({
                      ...certStatus,
                      [certification.id]: !certStatus[certification.id],
                    })
                  }
                />
                Done
              </label>
            </div>
            <h2>{certification.name}</h2>
            <p>{certification.useful}</p>
            <dl className="cert-details">
              <div>
                <dt>Best for</dt>
                <dd>{certification.bestFor}</dd>
              </div>
              <div>
                <dt>Difficulty</dt>
                <dd>{certification.difficulty}</dd>
              </div>
              <div>
                <dt>Free or paid</dt>
                <dd>{certification.cost}</dd>
              </div>
              <div>
                <dt>Completion time</dt>
                <dd>{certification.time}</dd>
              </div>
            </dl>
          </article>
        ))}
      </section>
    </>
  );
}

function MockTestScheduler({ mockTests, setMockTests }) {
  const today = new Date().toISOString().slice(0, 10);
  const [mockType, setMockType] = useState("Aptitude");
  const [company, setCompany] = useState("TCS");
  const [date, setDate] = useState(today);
  const [time, setTime] = useState("18:00");
  const [notes, setNotes] = useState("");
  const sortedMocks = [...mockTests].sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));
  const upcomingMocks = sortedMocks.filter((mock) => !mock.completed);
  const completedMocks = sortedMocks.filter((mock) => mock.completed);

  function scheduleMock(event) {
    event.preventDefault();
    setMockTests([
      ...mockTests,
      {
        id: Date.now(),
        type: mockType,
        company,
        date,
        time,
        notes: notes.trim(),
        completed: false,
      },
    ]);
    setNotes("");
  }

  function toggleCompleted(id) {
    setMockTests(mockTests.map((mock) => (mock.id === id ? { ...mock, completed: !mock.completed } : mock)));
  }

  function removeMock(id) {
    setMockTests(mockTests.filter((mock) => mock.id !== id));
  }

  return (
    <>
      <PageHeader label="Mock Test Scheduler" title="Plan mock tests before the real drive.">
        Schedule aptitude, coding, SQL, DBMS, and company-specific mocks, then mark them complete as you finish.
      </PageHeader>

      <form className="mock-form" onSubmit={scheduleMock}>
        <label>
          <span>Mock type</span>
          <select value={mockType} onChange={(event) => setMockType(event.target.value)} aria-label="Mock type">
            {mockTestTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Company</span>
          <select value={company} onChange={(event) => setCompany(event.target.value)} aria-label="Mock company">
            {companies.map((item) => (
              <option key={item.name}>{item.name}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Date</span>
          <input type="date" value={date} min={today} onChange={(event) => setDate(event.target.value)} />
        </label>
        <label>
          <span>Time</span>
          <input type="time" value={time} onChange={(event) => setTime(event.target.value)} />
        </label>
        <label className="mock-notes">
          <span>Focus notes</span>
          <input
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Example: SQL joins and aptitude speed"
          />
        </label>
        <button type="submit">Schedule Mock</button>
      </form>

      <section className="mock-summary" aria-label="Mock test summary">
        <Metric title="Upcoming Mocks" value={upcomingMocks.length} detail="scheduled" />
        <Metric title="Completed Mocks" value={completedMocks.length} detail="finished" />
        <Metric title="Total Mocks" value={mockTests.length} detail="saved" />
      </section>

      <MockList
        title="Upcoming mocks"
        mocks={upcomingMocks}
        emptyText="No upcoming mock tests yet."
        onToggle={toggleCompleted}
        onRemove={removeMock}
      />

      <MockList
        title="Completed mocks"
        mocks={completedMocks}
        emptyText="Completed mocks will appear here."
        onToggle={toggleCompleted}
        onRemove={removeMock}
      />
    </>
  );
}

function MockList({ title, mocks, emptyText, onToggle, onRemove }) {
  return (
    <section className="mock-list">
      <div className="list-header">
        <h2>{title}</h2>
        <span>{mocks.length} mocks</span>
      </div>
      {mocks.length === 0 && <p className="mock-empty">{emptyText}</p>}
      {mocks.map((mock) => (
        <article className={`mock-row ${mock.completed ? "done" : ""}`} key={mock.id}>
          <label>
            <input type="checkbox" checked={mock.completed} onChange={() => onToggle(mock.id)} />
            <div>
              <strong>{mock.type}</strong>
              <span>
                {mock.company} - {mock.date} at {mock.time}
              </span>
              {mock.notes && <small>{mock.notes}</small>}
            </div>
          </label>
          <button className="text-button" onClick={() => onRemove(mock.id)}>
            Remove
          </button>
        </article>
      ))}
    </section>
  );
}

function ProgressTracker({ planner, progress, setProgress }) {
  const tracker = normalizeProgress(progress);
  const sortedTopics = useMemo(() => [...progressTopics].sort(), []);
  const topicsDone = Object.values(tracker.topicsCompleted).filter(Boolean).length;
  const dailyDone = planner.filter((task) => task.done).length;
  const metrics = [
    {
      label: "Topics completed",
      value: topicsDone,
      total: progressTopics.length,
      percent: percent(topicsDone, progressTopics.length),
    },
    {
      label: "Daily tasks completed",
      value: dailyDone,
      total: planner.length,
      percent: percent(dailyDone, planner.length),
    },
    {
      label: "Company preparation progress",
      value: tracker.companyPreparation,
      total: 100,
      percent: tracker.companyPreparation,
      suffix: "%",
    },
    {
      label: "Coding questions solved",
      value: tracker.codingSolved,
      total: tracker.codingGoal,
      percent: percent(tracker.codingSolved, tracker.codingGoal),
    },
    {
      label: "Mock tests completed",
      value: tracker.mockTestsCompleted,
      total: tracker.mockTestsGoal,
      percent: percent(tracker.mockTestsCompleted, tracker.mockTestsGoal),
    },
  ];
  const average = Math.round(metrics.reduce((total, metric) => total + metric.percent, 0) / metrics.length);

  function updateProgress(nextValues) {
    setProgress({ ...tracker, ...nextValues });
  }

  function toggleTopic(topic) {
    updateProgress({
      topicsCompleted: {
        ...tracker.topicsCompleted,
        [topic]: !tracker.topicsCompleted[topic],
      },
    });
  }

  function resetProgress() {
    setProgress(defaultProgress);
  }

  return (
    <>
      <PageHeader label="Progress Tracker" title="See what is ready and what needs attention.">
        Track completed topics, daily tasks, company preparation, coding practice, and mock tests.
      </PageHeader>

      <section className="progress-summary">
        <div>
          <span>Overall completion</span>
          <strong>{average}%</strong>
        </div>
        <div className="progress-bar" aria-label={`Overall readiness ${average}%`}>
          <span style={{ width: `${average}%` }} />
        </div>
        <button className="reset-button" onClick={resetProgress}>
          Reset Progress
        </button>
      </section>

      <section className="progress-metrics" aria-label="Placement progress metrics">
        {metrics.map((metric) => (
          <article className="progress-card" key={metric.label}>
            <div>
              <h2>{metric.label}</h2>
              <strong>
                {metric.suffix ? `${metric.value}${metric.suffix}` : `${metric.value}/${metric.total}`}
              </strong>
            </div>
            <div className="progress-bar" aria-label={`${metric.label} ${metric.percent}%`}>
              <span style={{ width: `${metric.percent}%` }} />
            </div>
            <small>{metric.percent}% complete</small>
          </article>
        ))}
      </section>

      <section className="progress-inputs">
        <label>
          <span>Company preparation progress</span>
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={tracker.companyPreparation}
            onChange={(event) => updateProgress({ companyPreparation: Number(event.target.value) })}
          />
        </label>
        <label>
          <span>Coding questions solved</span>
          <input
            type="number"
            min="0"
            max={tracker.codingGoal}
            value={tracker.codingSolved}
            onChange={(event) => updateProgress({ codingSolved: Number(event.target.value) })}
          />
        </label>
        <label>
          <span>Coding question goal</span>
          <input
            type="number"
            min="1"
            value={tracker.codingGoal}
            onChange={(event) => updateProgress({ codingGoal: Number(event.target.value) || 1 })}
          />
        </label>
        <label>
          <span>Mock tests completed</span>
          <input
            type="number"
            min="0"
            max={tracker.mockTestsGoal}
            value={tracker.mockTestsCompleted}
            onChange={(event) => updateProgress({ mockTestsCompleted: Number(event.target.value) })}
          />
        </label>
        <label>
          <span>Mock test goal</span>
          <input
            type="number"
            min="1"
            value={tracker.mockTestsGoal}
            onChange={(event) => updateProgress({ mockTestsGoal: Number(event.target.value) || 1 })}
          />
        </label>
      </section>

      <section className="tracker-list">
        {sortedTopics.map((topic) => (
          <label className="tracker-row" key={topic}>
            <div>
              <span>{topic}</span>
              <strong>{tracker.topicsCompleted[topic] ? "Done" : "Pending"}</strong>
            </div>
            <input
              type="checkbox"
              checked={tracker.topicsCompleted[topic]}
              onChange={() => toggleTopic(topic)}
            />
          </label>
        ))}
      </section>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
