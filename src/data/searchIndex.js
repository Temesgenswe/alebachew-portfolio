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
} from "./cv";

// Quick actions always shown at the top of the command palette.
export const quickActions = [
  { id: "email", type: "action", title: "Email Alebachew", subtitle: profile.email, href: `mailto:${profile.email}` },
  { id: "call", type: "action", title: "Call", subtitle: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { id: "scholar", type: "action", title: "Open Google Scholar", subtitle: "Publication record", href: profile.scholar },
  { id: "orcid", type: "action", title: "Open ORCID", subtitle: profile.orcid, href: profile.orcid },
];

// Section jump targets.
export const sectionLinks = [
  { id: "about", type: "section", title: "About", href: "#about" },
  { id: "experience", type: "section", title: "Experience", href: "#experience" },
  { id: "projects", type: "section", title: "Projects", href: "#projects" },
  { id: "research", type: "section", title: "Research", href: "#research" },
  { id: "skills", type: "section", title: "Skills", href: "#skills" },
  { id: "education", type: "section", title: "Education", href: "#education" },
  { id: "contact", type: "section", title: "Contact", href: "#contact" },
];

function buildIndex() {
  const items = [];

  academicExperience.forEach((e, i) =>
    items.push({
      id: `academic-${i}`,
      type: "Academic role",
      title: e.role,
      subtitle: `${e.org} · ${e.period}`,
      href: "#experience",
      keywords: `${e.role} ${e.org} ${e.period}`,
    })
  );

  industryExperience.forEach((e, i) =>
    items.push({
      id: `industry-${i}`,
      type: "Industry role",
      title: e.role,
      subtitle: `${e.org} · ${e.period}`,
      href: "#experience",
      keywords: `${e.role} ${e.org} ${e.period} ${e.bullets.join(" ")}`,
    })
  );

  projects.forEach((p, i) =>
    items.push({
      id: `project-${i}`,
      type: "Project",
      title: p.name,
      subtitle: `${p.client} · ${p.status}`,
      href: "#projects",
      keywords: `${p.name} ${p.client} ${p.role} ${p.status}`,
    })
  );

  journalArticles.forEach((a, i) =>
    items.push({
      id: `journal-${i}`,
      type: "Publication",
      title: a.title,
      subtitle: `${a.venue} · ${a.year}`,
      href: "#research",
      keywords: `${a.title} ${a.venue} ${a.authors} ${a.year}`,
    })
  );

  booksAndChapters.forEach((a, i) =>
    items.push({
      id: `book-${i}`,
      type: "Publication",
      title: a.title,
      subtitle: `${a.venue} · ${a.year}`,
      href: "#research",
      keywords: `${a.title} ${a.venue} ${a.authors} ${a.year}`,
    })
  );

  education.forEach((e, i) =>
    items.push({
      id: `education-${i}`,
      type: "Education",
      title: e.degree,
      subtitle: `${e.school} · ${e.year}`,
      href: "#education",
      keywords: `${e.degree} ${e.school} ${e.note}`,
    })
  );

  certifications.forEach((c, i) =>
    items.push({
      id: `cert-${i}`,
      type: "Certification",
      title: c,
      subtitle: "Certification",
      href: "#education",
      keywords: c,
    })
  );

  skills.forEach((g) =>
    g.items.forEach((item, i) =>
      items.push({
        id: `skill-${g.group}-${i}`,
        type: "Skill",
        title: item,
        subtitle: g.group,
        href: "#skills",
        keywords: `${item} ${g.group}`,
      })
    )
  );

  return items;
}

export const searchIndex = buildIndex();
