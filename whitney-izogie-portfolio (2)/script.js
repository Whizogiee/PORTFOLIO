/*
  PORTFOLIO CONTENT EDITING GUIDE
  -------------------------------
  Add or edit project details in the `projects` object below.
  Add a new project card in index.html (copy an existing .project-card),
  give it a unique data-project key, then add the matching object here.
  For images, put your image file in this repository (for example /assets/demo.png)
  and add an <img> in the relevant project art or detail content.
  Replace evidence placeholders with real links only when you have them.
*/

const projects = {
  begin: {
    eyebrow: "01 / AI PRODUCT PROTOTYPE",
    title: "Begin — a gentler way to get started.",
    summary: "An AI-powered room organisation concept designed to make cleaning feel more manageable for people who experience executive dysfunction.",
    award: "WINNER · GENERATIVE MINDS x GIRLS IN TECH BUILD-A-THON",
    why: "The idea came from exploring how executive dysfunction can make it difficult to initiate everyday tasks. I focused on the bedroom because an organised space can help people feel more ready to start their day.",
    objective: "Explore whether an AI-supported experience could translate a visually overwhelming room into a practical, energy-aware sequence of small cleaning tasks.",
    actions: ["Designed an energy check-in to understand how much energy a user had before suggesting tasks.", "Planned a camera-permission flow so a user could choose to capture the area they wanted to organise.", "Designed a computer-vision-led flow to analyse the room and create a cleaning plan informed by the user's energy level.", "Added before-and-after visualisation to make progress visible.", "Introduced a timed challenge and reward coins to make small tasks feel more engaging.", "Designed a supportive cleaning companion inspired by body-doubling, to make the experience feel less isolating.", "Considered privacy and responsible AI, including consent before camera use and deleting photographs after individual checks."],
    skills: ["Problem discovery", "User-centred product thinking", "AI-assisted prototyping", "Responsible AI and privacy", "Feature ideation", "Product pitching", "Working to a tight deadline"],
    outcome: "Won the Generative Minds x Girls in Tech Build-a-thon against 12 competing teams. Developed a working prototype demonstrating how AI could help break a daunting task into manageable steps.",
    relevance: "The concept explores a human-centred use of computer vision and personalisation. It also highlights product questions around consent, privacy, motivation, accessibility and designing for users with different energy levels.",
    tools: ["Lovable", "Python", "Computer vision concepts", "AI-assisted development tools"],
    evidence: ["Winner certificate — add link", "Hackathon photographs — add images", "Prototype screen recording — coming soon", "Final presentation recording — add link", "Lovable project — add link", "Judge feedback / LinkedIn post — add link"],
    status: "Working prototype built during the hackathon; further evidence and a recorded walkthrough can be added."
  },
  mission: {
    eyebrow: "02 / EDUCATIONAL PRODUCT CONCEPT",
    title: "Mission Regulation",
    summary: "An interactive product concept designed to help children aged 7–11 understand and manage their emotions.",
    award: "1ST PLACE · BEATS MODULES x COMPSOC HACKATHON",
    why: "The team wanted to respond to the need for accessible, engaging ways to introduce children to emotional awareness and self-regulation.",
    objective: "Turn an important learning challenge into an approachable, child-friendly technology concept.",
    actions: ["Helped shape the Mission Regulation product concept for children aged 7–11.", "Considered how the experience could make emotional awareness and self-regulation more approachable.", "Collaborated with a team in a time-constrained hackathon environment.", "Presented the concept and its potential educational value to judges."],
    skills: ["User-centred design", "Audience-aware product thinking", "Educational product ideation", "Collaboration", "Presentation and pitching"],
    outcome: "Awarded first place. The winning concept was selected for further development by Beats Modules, with the potential to reach approximately 900 children across Liverpool.",
    relevance: "The project demonstrates how product design can respond to a specific audience and an educational need. It also raises important questions about age-appropriate language, accessibility and engagement.",
    tools: ["Collaborative product development", "Prototype / presentation materials — add details when confirmed"],
    evidence: ["First-place confirmation — add link", "Presentation slides — add link", "Prototype or demonstration — add link", "Photographs / video — add link", "Further-development confirmation — add link"],
    status: "Winning concept selected for further development. Add implementation details as the project progresses."
  },
  clue: {
    eyebrow: "03 / PRODUCT ANALYSIS",
    title: "Clue — a product breakdown.",
    summary: "A product analysis of the Clue app, exploring its existing features, user experience and opportunities for improvement.",
    award: "PEOPLE'S CHOICE AWARD · UNIVERSITY OF LIVERPOOL",
    why: "I wanted to look beyond what an existing digital product already does and consider how its experience and features could be improved for users.",
    objective: "Evaluate an existing product, identify opportunities and communicate practical feature recommendations to an audience that included industry professionals.",
    actions: ["Reviewed the Clue app's features and functionality.", "Identified opportunities for product improvement.", "Developed recommendations and considered how proposed features could be implemented.", "Created a poster to communicate the analysis.", "Presented the product breakdown to an audience including professionals from EY and Rathbones."],
    skills: ["Product analysis", "User experience evaluation", "Feature ideation", "Communicating recommendations", "Visual storytelling", "Presenting to stakeholders"],
    outcome: "Won the audience vote for the best product breakdown and received the University of Liverpool People's Choice Award.",
    relevance: "Product teams continually evaluate existing experiences, prioritise improvements and explain the value of proposed changes. This project gave me an opportunity to practise that product-thinking process.",
    tools: ["Product research", "Feature analysis", "Poster / presentation design"],
    evidence: ["People's Choice Award certificate — add link", "Original presentation poster — add image", "Competition photographs — add images", "Award announcement / LinkedIn post — add link"],
    status: "Completed product breakdown and presentation. Add the original poster and award evidence when available."
  },
  health: {
    eyebrow: "04 / HEALTHTECH MVP",
    title: "Health Passport",
    summary: "A minimum viable product concept developed during the CHIL Health Tech Hackathon, exploring digital access to health information.",
    award: "HACKATHON PARTICIPANT · SEPTEMBER 2026",
    why: "The project explored how digital products might respond to challenges around health information and accessibility.",
    objective: "Collaborate on a health technology concept and develop a proposed MVP within a hackathon setting.",
    actions: ["Contributed to developing a Health Passport MVP concept.", "Explored how a digital product could address challenges relating to health information and accessibility.", "Collaborated with others to shape and present a proposed solution."],
    skills: ["MVP thinking", "HealthTech exploration", "Collaborative problem-solving", "Product concept development", "Working under time constraints"],
    outcome: "Participated in the CHIL Health Tech Hackathon and contributed to the Health Passport MVP concept.",
    relevance: "The project introduced questions around making health information more accessible and designing digital services around real-world user needs.",
    tools: ["MVP development", "Collaborative prototyping — add specific tools when confirmed"],
    evidence: ["Hackathon participation confirmation — add link", "MVP screenshots — add images", "Project presentation — add link", "Demonstration — add link"],
    status: "Hackathon concept / MVP. Add further details about the prototype and individual contributions when available."
  }
};

const dialog = document.querySelector("#project-dialog");
const dialogContent = document.querySelector("#dialog-content");

function safeList(items) {
  return `<ul>${items.map(item => `<li>${item}</li>`).join("")}</ul>`;
}

function renderProject(key) {
  const project = projects[key];
  if (!project) return;
  dialogContent.innerHTML = `
    <span class="dialog-eyebrow">${project.eyebrow}</span>
    <h2 id="dialog-title">${project.title}</h2>
    <p class="dialog-summary">${project.summary}</p>
    <span class="dialog-award">${project.award}</span>
    <div class="dialog-tech">${project.tools.map(tool => `<span>${tool}</span>`).join("")}</div>
    <div class="detail-grid">
      <section class="detail-block"><h3>THE PROJECT / WHY</h3><p>${project.why}</p></section>
      <section class="detail-block"><h3>OBJECTIVE</h3><p>${project.objective}</p></section>
      <section class="detail-block"><h3>WHAT I DID</h3>${safeList(project.actions)}</section>
      <section class="detail-block"><h3>SKILLS DEVELOPED</h3>${safeList(project.skills)}</section>
      <section class="detail-block"><h3>OUTCOME</h3><p>${project.outcome}</p></section>
      <section class="detail-block"><h3>REAL-WORLD RELEVANCE</h3><p>${project.relevance}</p></section>
    </div>
    <section class="detail-block"><h3>PROJECT STATUS</h3><p>${project.status}</p></section>
    <div class="evidence-area"><h3>EVIDENCE & PROJECT MATERIALS · REPLACE PLACEHOLDERS WITH REAL LINKS</h3><div class="evidence-list">${project.evidence.map(item => `<span class="evidence-chip">${item}</span>`).join("")}</div></div>`;
  dialog.showModal();
}

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => renderProject(card.dataset.project));
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.querySelector("#year").textContent = new Date().getFullYear();
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable * 100 : 0;
  document.querySelector(".scroll-progress").style.width = `${progress}%`;
}, { passive: true });

// Small reveal treatment; respects reduced-motion preferences through CSS.
const revealTargets = document.querySelectorAll(".project-card, .experience-item, .impact-card, .about-grid");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealTargets.forEach(target => {
    target.classList.add("will-reveal");
    observer.observe(target);
  });
}
