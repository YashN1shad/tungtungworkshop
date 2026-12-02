// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===

const MY_NAME = "Enrico Pucci";
const MY_BRANCH = "1st Year Engineering Student";
const MY_BIO = "Curious builder exploring web development, AI, and creative tech, Time accelration.";

const THEME_COLOR = "#14b8a6";
const BACKGROUND_COLOR = "#090d16";
const CARD_COLOR = "#111827";

const SKILLS = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "Git & GitHub",
  "VS Code",
  "REST APIs",
  "achieving heaven"
];

const HOBBIES = [
  "🏏 Cricket",
  "♟️ Chess",
  "🎨 Poster Design",
  "🤖 Robotics & Tinkering",
  "🎵 Music"
];

const PROJECTS = [
  "Weather JSON Explorer | Fetched live weather data using JavaScript",
  "AI Study Buddy | Interactive prompt assistant powered by Groq API",
  "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

const GITHUB_URL = "https://github.com/";
const LINKEDIN_URL = "https://www.linkedin.com/";

// === WEBSITE ENGINE (No need to edit below this line) ===

function applyColors() {
  const root = document.documentElement;
  root.style.setProperty("--accent", THEME_COLOR);
  root.style.setProperty("--bg", BACKGROUND_COLOR);
  root.style.setProperty("--card", CARD_COLOR);
}

function renderPortfolio() {
  document.title = `${MY_NAME} | Portfolio`;
  document.getElementById("navName").textContent = MY_NAME;
  document.getElementById("heroName").textContent = MY_NAME;
  document.getElementById("heroBranch").textContent = MY_BRANCH;
  document.getElementById("heroBio").textContent = MY_BIO;
  document.getElementById("footerText").textContent = `Built by ${MY_NAME}`;
  document.getElementById("githubLink").href = GITHUB_URL;
  document.getElementById("linkedinLink").href = LINKEDIN_URL;

  // Render Skills
  const skillsGrid = document.getElementById("skillsGrid");
  skillsGrid.innerHTML = "";
  SKILLS.forEach((skill) => {
    const card = document.createElement("div");
    card.className = "pill-card";
    card.textContent = skill;
    skillsGrid.appendChild(card);
  });

  // Render Projects
  const projectsGrid = document.getElementById("projectsGrid");
  projectsGrid.innerHTML = "";
  PROJECTS.forEach((item) => {
    const [title, description] = item.split("|");
    const card = document.createElement("div");
    card.className = "project-card";

    const heading = document.createElement("h3");
    heading.textContent = (title || "Project").trim();

    const text = document.createElement("p");
    text.textContent = (description || "").trim();

    card.appendChild(heading);
    card.appendChild(text);
    projectsGrid.appendChild(card);
  });

  renderHobbies();
}

function renderHobbies() {
  const hobbiesGrid = document.getElementById("hobbiesGrid");
  hobbiesGrid.innerHTML = "";

  HOBBIES.forEach((hobby) => {
    const card = document.createElement("div");
    card.className = "hobby-card";

    const parts = hobby.trim().split(" ");
    const hasMultipleParts = parts.length > 1;

    if (hasMultipleParts) {
      const icon = document.createElement("span");
      icon.className = "hobby-icon";
      icon.textContent = parts[0];

      const label = document.createElement("span");
      label.textContent = parts.slice(1).join(" ");

      card.appendChild(icon);
      card.appendChild(label);
    } else {
      card.textContent = hobby;
    }

    hobbiesGrid.appendChild(card);
  });
}

// Live Add Hobby Form
document.getElementById("hobbyForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.getElementById("hobbyInput");
  const newHobby = input.value.trim();

  if (newHobby) {
    HOBBIES.push(newHobby);
    input.value = "";
    renderHobbies();
  }
});

applyColors();
renderPortfolio();
