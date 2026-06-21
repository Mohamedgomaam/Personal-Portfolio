//change Theme section
var themeButton = document.querySelector("#theme-toggle-button");
themeButton.addEventListener("click", function () {
  changeTheme();
});

function changeTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}
if (localStorage.getItem("theme")) {
  if (localStorage.getItem("theme") == "light") {
    document.documentElement.classList.remove("dark");
  } else {
    document.documentElement.classList.remove(localStorage.getItem("theme"));
    document.documentElement.classList.add(localStorage.getItem("theme"));
  }
}
//change active tap in navbar
var navLinks = document.querySelectorAll("nav div div a");
var sections = document.querySelectorAll("main section");
var allTapsLink = Array.from(navLinks);
sections = Array.from(sections);

function seteActiveNavLink(x) {
  for (let i = 0; i < allTapsLink.length; i++) {
    if (x === "skills-section" || x === "statistics-section") {
      continue;
    }
    if (allTapsLink[i].getAttribute("href") === `#${x}`) {
      allTapsLink[i].classList.add("active");
      continue;
    }

    allTapsLink[i].classList.remove("active");
  }
}
var toTopButton = document.getElementById("scroll-to-top");
toTopButton.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
window.addEventListener("scroll", () => {
  sections.forEach((section) => {
    //getBoundingClientRect return top bottom , right and left of all the section
    //if section is currently visible it will have small top
    const rect = section.getBoundingClientRect();
    if (rect.top <= 200 && rect.bottom >= 200) {
      seteActiveNavLink(section.id);
      if (section.id !== "hero-section") {
        toTopButton.classList.remove("opacity-0", "invisible");
      } else {
        toTopButton.classList.add("opacity-0", "invisible");
      }
    }
  });
});

var navTabs = document.querySelectorAll(
  "main section#portfolio div div button",
);

navTabs = Array.from(navTabs);

navTabs.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    setActiveTap(e);
  });
});
function setActiveTap(e) {
  navTabs.forEach((btn) => {
    //remove all active classes from all buttons and make sure that it have the other classes
    btn.classList.remove(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btn.classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",

      "duration-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  });

  e.currentTarget.classList.add(
    "active",
    "bg-linear-to-r",
    "from-primary",
    "to-secondary",
    "text-white",
    "hover:shadow-lg",
    "hover:shadow-primary/50",
  );
}

Projects = [
  {
    ProjectImageName: "portfolio-1-BqicZ04C.webp",
    projectImageAlt:
      "modern e-commerce website design with purple gradient, shopping cart interface, product showcase",
    projectType: "Website",
    projectPreview: "",
    projectGithubLink: "",
    projectName: "Integrated online store",
    projectDescription:
      "A modern e-commerce platform with a secure payment system and product management.",
    projectTech: ["React.js", "Node.js", "MongoDB"],
  },
  {
    ProjectImageName: "portfolio-2-D0_acfF_.webp",
    projectImageAlt:
      "mobile task management app interface with colorful cards, todo list, modern UI design",
    projectType: "Application",
    projectPreview: "",
    projectGithubLink: "",
    projectName: "Task management application",
    projectDescription:
      "An interactive web application for task management with team collaboration features.",
    projectTech: ["Vue.js", "Firebase", "Tailwind"],
  },
  {
    ProjectImageName: "portfolio-3-uJsBXCgl.webp",
    projectImageAlt:
      "modern portfolio website design with minimalist layout, creative typography, pink and purple accents",
    projectType: "Design",
    projectPreview: "",
    projectGithubLink: "",
    projectName: "Creative person website",
    projectDescription:
      "Designing a personal website with a modern style and bold colors",
    projectTech: ["Figma", "UI/UX", "Prototype"],
  },

  {
    ProjectImageName: "portfolio-4-Czusdp5K.webp",
    projectImageAlt:
      "corporate business website with professional layout, blue and white color scheme, modern design",
    projectType: "Website",
    projectPreview: "",
    projectGithubLink: "",
    projectName: "Consulting firm website",
    projectDescription:
      "A professional website for a consulting firm with an appointment booking system.",
    projectTech: ["Next.js", "TypeScript", "Prisma"],
  },
  {
    ProjectImageName: "portfolio-5-ChqqtI-W.webp",
    projectImageAlt:
      "social media dashboard with analytics charts, user engagement metrics, modern interface design",
    projectType: "Application",
    projectPreview: "",
    projectGithubLink: "",
    projectName: "Social analytics dashboard",
    projectDescription: "Social media analytics and management platform",
    projectTech: ["React.js", "Chart.js", "API"],
  },
  {
    ProjectImageName: "portfolio-6-C9bxzsei.webp",
    projectImageAlt:
      "fashion e-commerce website with luxury product display, elegant design, shopping experience",
    projectType: "commerce",
    projectPreview: "",
    projectGithubLink: "",
    projectName: "Luxury fashion store",
    projectDescription:
      "A premium fashion shopping platform with an exceptional user experience",
    projectTech: ["Next.js", "Stripe", "Sanity"],
  },

  {
    ProjectImageName: "portfolio-7-BXDNVwGk.webp",
    projectImageAlt:
      "restaurant website with food menu, online ordering system, appetizing food photography",
    projectType: "Website",
    projectPreview: "",
    projectGithubLink: "",
    projectName: "Restaurant and delivery website",
    projectDescription:
      "Food ordering platform with delivery and order tracking system",
    projectTech: ["React.js", "Express", "PostgreSQL"],
  },
  {
    ProjectImageName: "portfolio-8-BnHB_F_a.webp",
    projectImageAlt:
      "fitness tracking app interface with workout plans, progress charts, health metrics dashboard",
    projectType: "Application",
    projectPreview: "",
    projectGithubLink: "",
    projectName: "Fitness app",
    projectDescription:
      "A comprehensive app for tracking exercise, nutrition, and progress",
    projectTech: ["React Native", "Redux", "Firebase"],
  },
  {
    ProjectImageName: "portfolio-9-Q6q-wpwU.webp",
    projectImageAlt:
      "mobile app ui design mockup with colorful screens, modern interface, user experience showcase",
    projectType: "Design",
    projectPreview: "",
    projectGithubLink: "",
    projectName: "Mobile App Design",
    projectDescription:
      "Complete UI/UX design for a multifunctional mobile application",
    projectTech: ["Figma", "Adobe XD", "Sketch"],
  },
];
var projectDisplayArea = document.getElementById("portfolio-grid");
function displayProjects(target) {
  finallResult = ``;
  for (let i = 0; i < target.length; i++) {
    finallResult += `<div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="./images/${target[i].ProjectImageName}"
                  alt="${target[i].projectImageAlt}"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >${target[i].projectType}</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="${target[i].projectPreview}"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="Project preview"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="${target[i].projectGithubLink}"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="Project code on GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">
                  ${target[i].projectName}
                </h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  ${target[i].projectDescription}
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >${target[i].projectTech[0]}</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >${target[i].projectTech[1]}</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >${target[i].projectTech[2]}</span
                  >
                </div>
              </div>
            </div>`;
  }

  projectDisplayArea.innerHTML = finallResult;
}
displayProjects(Projects);

navTabs.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    searchResult = [];
    if (e.currentTarget.getAttribute("data-filter") === "all") {
      displayProjects(Projects);
      console.log("adhaidu");
    } else {
      for (let i = 0; i < Projects.length; i++) {
        if (
          Projects[i].projectType ===
          e.currentTarget.getAttribute("data-filter")
        ) {
          searchResult.push(Projects[i]);
        }
      }
      displayProjects(searchResult);
    }
  });
});

// testimonials
var testimonials = document.getElementById("testimonials-carousel");
var leftSlider = document.getElementById("next-testimonial");
var rightSlider = document.getElementById("prev-testimonial");
var testimonialsIndicators = document.querySelectorAll(
  "div#Testimonials-Carousel-Indicators button",
);
testimonialsIndicators = Array.from(testimonialsIndicators);
var totalSlides = 4;
var index = 0;

function updateCarousel() {
  //if it was arabic site i would remove the negative
  testimonials.style.transform = `translateX(-${index * 33.333}%)`;
  console.log(testimonialsIndicators[index]);
  for (let i = 0; i < testimonialsIndicators.length; i++) {
    testimonialsIndicators[i].classList.remove("bg-accent");
    testimonialsIndicators[i].classList.add(
      "dark:bg-slate-600",
      "bg-slate-400",
    );
  }
  testimonialsIndicators[index].classList.add("bg-accent");
  testimonialsIndicators[index].classList.remove(
    "dark:bg-slate-600",
    "bg-slate-400",
  );
}

rightSlider.addEventListener("click", () => {
  index = (index + 1) % totalSlides;
  updateCarousel();
});

leftSlider.addEventListener("click", () => {
  // i=0 then -1 +4 =3 which will give us -99.99% translate on x
  //next time it will be 2 which lead to -66.66% on x
  //when it reach index=1 so 4%4 will lead to 0% so it return to it's original position
  index = (index - 1 + totalSlides) % totalSlides;
  updateCarousel();
});

var settingButton = document.getElementById("settings-toggle");
var settingBar = document.getElementById("settings-sidebar");
settingButton.addEventListener("click", function () {
  sitSettingVisiblity();
});

function sitSettingVisiblity() {
  if (settingBar.classList.contains("translate-x-full")) {
    settingBar.classList.remove("translate-x-full");
    settingBar.setAttribute("aria-hidden", "false");
  } else {
    settingBar.classList.add("translate-x-full");
    settingBar.setAttribute("aria-hidden", "true");
  }
}

var alexFont = document.getElementById("first-font-btn");
var tajawalFont = document.getElementById("second-font-btn");
var cairoFont = document.getElementById("third-font-btn");
function setFont(f) {
  document.body.classList.remove(
    "font-alexandria",
    "font-tajawal",
    "font-cairo",
  );
  document.body.classList.add(f);
}
alexFont.addEventListener("click", function () {
  setFont("font-alexandria");
  alexFont.classList.add("active");
  tajawalFont.classList.remove("active");
  cairoFont.classList.remove("active");
});

tajawalFont.addEventListener("click", function () {
  setFont("font-tajawal");
  alexFont.classList.remove("active");
  tajawalFont.classList.add("active");
  cairoFont.classList.remove("active");
});

cairoFont.addEventListener("click", function () {
  setFont("font-cairo");
  alexFont.classList.remove("active");
  tajawalFont.classList.remove("active");
  cairoFont.classList.add("active");
});

var themePanal = document.querySelectorAll("div#theme-colors-grid button");
themePanal = Array.from(themePanal);

themePanal.forEach((theme) => {
  theme.addEventListener("click", function (e) {
    themePanal.forEach((x) => {
      x.classList.remove(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900",
      );
    });
    theme.classList.add(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900",
    );
    document.documentElement.style.setProperty(
      "--color-primary",
      theme.getAttribute("data-primary"),
    );
    document.documentElement.style.setProperty(
      "--color-secondary",
      theme.getAttribute("data-secondary"),
    );
  });
});

function refactor() {
  tajawalFont.click();
  themePanal[0].click();
}
