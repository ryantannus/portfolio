const baseURL = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/{{PATH}}.svg";

const skillsList = document.getElementById('skills-container');
const projectsContainer = document.getElementById('projects-container');

const skills = {
    "Python": { path: "python/python-original", color: "bg-[#3d6fa1]/30" },
    "Java": { path: "java/java-original", color: "bg-[#e76f00]/25" },
    "TypeScript": { path: "typescript/typescript-original", color: "bg-[#3178c6]/25" },
    "SQL": { path: "azuresqldatabase/azuresqldatabase-original", color: "bg-[#336791]/25" },
    "Node.js": { path: "nodejs/nodejs-original", color: "bg-[#5fa04e]/25" },
    "Swift": { path: "swift/swift-original", color: "bg-[#f05138]/25" },
    "Xcode": { path: "xcode/xcode-original", color: "bg-[#1575f9]/25" },
    "MongoDB": { path: "mongodb/mongodb-original", color: "bg-[#47a248]/25" },
};

const projects = [
    {
        "title": "LapLog",
        "description": "A swim workout logger. Pick a set like 8 × 100 Free @ 1:45, enter your time for each rep, and LapLog shows total time, pace per 100, fastest rep, splits, and calories burned from the API Ninjas Calories Burned API. Saved workouts feed a dashboard with monthly stats and a day streak, all stored on-device with AsyncStorage.",
        "type": "Mobile App",
        "urls": {
            "deployment": "", // put project url here, like "https://applog.com" etc
            "github": ""      // put github repo here like "https://github.com/ryantannus/laplog"
        },
        "technologies": ["React Native", "Expo", "JavaScript", "AsyncStorage", "REST API"],
        "screenshot": "laplog.png"
    },
];

function renderSkills() {
    skillsList.className = "flex flex-wrap gap-3"; // ensure layout even if HTML not updated

    Object.entries(skills).forEach(([skill, { path, color }]) => {
        const chip = document.createElement("div");
        chip.className = `
      pretty-ring
      flex items-center gap-2 self-start
      rounded-full
      px-1.5 py-1.5 pr-3
      text-sm
      bg-slate-700/5 dark:bg-white/5
      text-slate-800/80 dark:text-slate-200/80
      ring-1 ring-slate-900/10 dark:ring-white/10
      hover:bg-slate-700/10 dark:hover:bg-white/10
      transition-colors duration-200
    `;

        const img = document.createElement("img");

        let src = baseURL.replace("{{PATH}}", path);
        if (path.includes("{{LOCAL}}")) {
            src = path.replace("{{LOCAL}}", "assets/icons");
        }

        img.src = src;
        img.alt = `${skill} logo`;
        img.loading = "lazy";
        img.decoding = "async";
        img.width = 28;
        img.height = 28;
        img.className = `
      w-7 h-7 rounded-full
      ring-1 ring-black/5 dark:ring-white/10
      ${color ?? ""}
    `;

        const label = document.createElement("span");
        label.textContent = skill;

        chip.appendChild(img);
        chip.appendChild(label);
        skillsList.appendChild(chip);
    });
}

function createButton(href, iconClass, label) {
    const btn = document.createElement('a');
    btn.href = href;
    btn.target = '_blank';
    btn.className =
        'inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-950 rounded-md transition';
    btn.title = label;

    const icon = document.createElement('i');
    icon.className = `w-4 h-4`;
    icon.setAttribute('data-lucide', iconClass);

    btn.appendChild(icon);
    btn.appendChild(document.createTextNode(label));

    return btn;
}

function renderProjects() {
    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = `
            group flex flex-col
            rounded-xl border border-transparent
            bg-slate-100 dark:bg-slate-800
            hover:bg-slate-200 dark:hover:bg-slate-700
            hover:border-slate-300 dark:hover:border-slate-600
            shadow-sm transition-all duration-200
        `;


        // Empty strings are falsy, so this falls through to github, then to null.
        const href = project.urls?.deployment || project.urls?.github || null;

        // Only a real link gets an <a>; otherwise a plain <div> so it isn't clickable.
        const link = document.createElement(href ? 'a' : 'div');
        if (href) {
            link.href = href;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
        }
        card.appendChild(link);

        const img = document.createElement('img');
        img.src = `assets/screenshots/${project.screenshot}`;
        img.alt = project.title;
        img.className = `w-full h-52 object-cover rounded-t-xl`;
        link.appendChild(img);

        const content = document.createElement('div');
        content.className = 'p-5 flex flex-col h-full';
        card.appendChild(content);

        const projectType = document.createElement('span');
        projectType.className = `
            inline-block mb-2
            text-xs font-semibold
            px-2 py-0.5 rounded
            text-[#ff7e67]
            bg-[rgba(255,126,103,0.25)]
            self-start
        `;

        projectType.textContent = project.type;
        content.appendChild(projectType);


        const title = document.createElement('h3');
        title.className = 'text-xl font-bold mb-1';
        title.textContent = project.title;
        content.appendChild(title);


        if (project.technologies?.length) {
            const techList = document.createElement('div');
            techList.className = 'flex flex-wrap gap-1 mb-4';

            project.technologies.forEach(tech => {
                const techTag = document.createElement('span');
                techTag.className = `
                text-xs px-2 py-0.5
                bg-slate-300/40 dark:bg-slate-600/30
                text-slate-800 dark:text-slate-200
                rounded font-medium
                `;

                techTag.textContent = tech;
                techList.appendChild(techTag);
            });

            content.appendChild(techList);
        }

        const desc = document.createElement('p');
        desc.className = 'text-sm text-slate-600 dark:text-slate-400 mb-3';
        desc.textContent = project.description;
        content.appendChild(desc);

        const actions = document.createElement('div');
        actions.className = 'flex flex-wrap gap-3 mt-auto';
        if (project.urls.deployment) {
            actions.appendChild(createButton(project.urls.deployment, 'link', 'View'));
        }
        if (project.urls.github) {
            actions.appendChild(createButton(project.urls.github, 'code', 'Source'));
        }

        content.appendChild(actions);
        projectsContainer.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderSkills();
    renderProjects();
    lucide.createIcons();
});