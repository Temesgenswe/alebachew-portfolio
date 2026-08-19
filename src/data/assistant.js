import {
  profile,
  academicExperience,
  industryExperience,
  projects,
  journalArticles,
  booksAndChapters,
  education,
  certifications,
  skills,
  grants,
} from "./cv";

// Topic definitions: trigger keywords -> answer builder.
// This is a lightweight intent matcher over structured CV data —
// not a hosted LLM. It runs entirely in the browser, so it works the
// moment the site is deployed, with zero API cost or key management.
const topics = [
  {
    id: "current-role",
    keywords: ["current role", "what do you do", "what does he do", "job title", "position", "role now", "current job"],
    answer: () =>
      `Alebachew currently serves as Dean of the College of Computing & Digitalization and Assistant Professor at Ethiopian Public Service University, while also working as Business Analyst (Product Owner) and Digital Marketing Lead at gCODE Technologies.`,
    href: "#experience",
  },
  {
    id: "experience-years",
    keywords: ["how many years", "experience", "how long", "career length"],
    answer: () =>
      `He has 14+ years of combined experience spanning academia (lecturer to dean) and industry (business analysis and product ownership), starting as a Graduate Assistant in 2013.`,
    href: "#experience",
  },
  {
    id: "education",
    keywords: ["education", "degree", "study", "university did he attend", "masters", "msc", "bachelor", "bsc", "phd"],
    answer: () =>
      education
        .map((e) => `${e.degree} from ${e.school} (${e.year}) — ${e.note}.`)
        .join(" "),
    href: "#education",
  },
  {
    id: "publications",
    keywords: ["publication", "publish", "paper", "journal", "research", "article"],
    answer: () =>
      `He has ${journalArticles.length} peer-reviewed journal articles and ${booksAndChapters.length} book/book-chapter contributions, mostly in network intrusion detection, NLP, and machine learning. Recent example: "${journalArticles[journalArticles.length - 1].title}" (${journalArticles[journalArticles.length - 1].year}).`,
    href: "#research",
  },
  {
    id: "thesis",
    keywords: ["thesis", "msc thesis", "intrusion detection"],
    answer: () =>
      `His MSc thesis at Jimma University (2016) was "Designing an Intelligent Network Intrusion Detection System" — a research thread he has continued across several later journal articles and a book chapter on intrusion detection and network forensics.`,
    href: "#research",
  },
  {
    id: "projects",
    keywords: ["project", "built", "delivered", "product", "hrm", "software"],
    answer: () =>
      `Selected delivery work includes the Multi-Layer HRM System (deployed for the Amhara Regional Civil Service), the Digital Marketing Linkage Lab for 21 SMEs under the MasterCard Foundation SEED program, and the North Shewa Justice Information Management System.`,
    href: "#projects",
  },
  {
    id: "skills",
    keywords: ["skill", "expertise", "good at", "competenc", "strength"],
    answer: () =>
      `His core areas span ${skills.map((s) => s.group.toLowerCase()).join(", ")} — from Agile product ownership and requirements engineering to network security and AI/ML.`,
    href: "#skills",
  },
  {
    id: "leadership",
    keywords: ["dean", "leadership", "head of department", "administrative", "manage"],
    answer: () =>
      `He has held six academic leadership posts, including Dean at both Debre Berhan University and Ethiopian Public Service University, Associate Dean for Academic Affairs, and Head of the Department of Information Systems at two universities.`,
    href: "#experience",
  },
  {
    id: "grants",
    keywords: ["grant", "funded research", "pi", "principal investigator"],
    answer: () =>
      `He has led or co-led ${grants.length} funded research projects, including work on local-language NLP for Shekki'noono and Beci'non, STEM education perception studies, and an ongoing AI chatbot for Ethiopian courts.`,
    href: "#research",
  },
  {
    id: "certifications",
    keywords: ["certification", "certified", "cisco", "icdl"],
    answer: () =>
      `Certifications include the Higher Diploma Program, Certified Network Security Specialist (CNSS), ICDL Certified Trainer, and Cisco Cybersecurity and Networking coursework.`,
    href: "#education",
  },
  {
    id: "contact",
    keywords: ["contact", "email", "phone", "reach", "call", "hire", "get in touch"],
    answer: () =>
      `You can reach him at ${profile.email} or ${profile.phone}. There's also a contact block at the bottom of the page with quick links.`,
    href: "#contact",
  },
  {
    id: "industry",
    keywords: ["gcode", "business analyst", "product owner", "industry work", "smes"],
    answer: () =>
      `At gCODE Technologies he owns product backlogs and requirements for platforms like the HRMS, an AI-based legal assistant, and an e-service platform, and led business-process redesign for 21 SMEs under the MasterCard Foundation SEED program.`,
    href: "#experience",
  },
];

function normalize(str) {
  return str.toLowerCase().replace(/[^a-z0-9\s]/g, " ");
}

export function answerQuestion(question) {
  const q = normalize(question);
  if (!q.trim()) return null;

  let best = null;
  let bestScore = 0;

  for (const topic of topics) {
    for (const kw of topic.keywords) {
      if (q.includes(kw)) {
        // Longer keyword match = more specific = higher score.
        const score = kw.length;
        if (score > bestScore) {
          bestScore = score;
          best = topic;
        }
      }
    }
  }

  if (best) {
    return { text: best.answer(), href: best.href };
  }

  // Fallback: no topic matched.
  return {
    text: `I couldn't match that to a specific part of the CV — try asking about his experience, publications, projects, skills, or education. You can also press ⌘K to search directly.`,
    href: null,
  };
}

export const suggestedQuestions = [
  "What's his current role?",
  "What has he published?",
  "What projects has he delivered?",
  "What's his research background?",
  "How can I contact him?",
];
