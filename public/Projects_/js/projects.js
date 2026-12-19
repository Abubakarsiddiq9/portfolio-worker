
const featuredContainer = document.getElementById(
    "featuredProjectContainer"
);

const projectsContainer = document.getElementById(
    "projectsContainer"
);

// Load project data
async function loadProjects() {
    try {
        const response = await fetch("./data/projects.json");

        if (!response.ok) {
            throw new Error("Failed to load projects");
        }

        const data = await response.json();

        if (!Array.isArray(data.projects)) {
            throw new Error("Invalid projects data");
        }

        const projects = data.projects;

        // Separate featured and normal projects
        const featuredProjects = projects.filter(
            project => project.featured === true
        );

        const normalProjects = projects.filter(
            project => project.featured !== true
        );

        // Clear existing content
        featuredContainer.replaceChildren();
        projectsContainer.replaceChildren();

        // Generate cards
        featuredProjects.forEach(project => {
            featuredContainer.appendChild(
                createFeaturedCard(project)
            );
        });

        normalProjects.forEach(project => {
            projectsContainer.appendChild(
                createProjectCard(project)
            );
        });

    } catch (error) {
        console.error("Error loading projects:", error);

        featuredContainer.textContent =
            "Unable to load featured projects.";

        projectsContainer.textContent =
            "Unable to load projects.";
    }
}


// Create featured project card
function createFeaturedCard(project) {
    const card = document.createElement("div");
    card.className = "feature_card";
    card.id = `project-${project.id}`;

    const image = document.createElement("img");
    image.src = project.image;
    image.alt = project.imageAlt || project.title;
    image.loading = "lazy";

    const content = document.createElement("div");
    content.className = "feature_content";

    const name = document.createElement("p");
    name.className = "pj_name";
    name.textContent = project.title;

    const subtitle = document.createElement("p");
    subtitle.style.fontSize = "25px";
    subtitle.style.fontWeight = "700";
    subtitle.textContent = project.subtitle || "";

    const description = document.createElement("p");
    description.textContent = project.description;

    const buttons = createProjectButtons(project);

    content.append(name, subtitle, description, buttons);
    card.append(image, content);

    return card;
}


// Create normal project card
function createProjectCard(project) {
    const card = document.createElement("div");
    card.className = "c1";
    card.id = `project-${project.id}`;

    const image = document.createElement("img");
    image.src = project.image;
    image.alt = project.imageAlt || project.title;
    image.loading = "lazy";
    image.style.width = "240px";

    const content = document.createElement("div");
    content.className = "c1d";
    content.style.padding = "20px";

    const name = document.createElement("p");
    name.className = "pj_name";
    name.textContent = project.title;

    const description = document.createElement("p");
    description.style.marginBottom = "20px";
    description.textContent = project.description;

    const buttons = createProjectButtons(project);

    content.append(name, description, buttons);
    card.append(image, content);

    return card;
}


// Generate project links
function createProjectButtons(project) {
    const container = document.createElement("div");
    container.className = "card_buttons";
    container.style.marginTop = "10px";

    function addLink(label, url) {
        if (!url) return;

        // Only allow HTTPS external links
        try {
            const parsedUrl = new URL(url);

            if (parsedUrl.protocol !== "https:") return;
        } catch {
            return;
        }

        const link = document.createElement("a");
        link.className = "card_button";
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = label;

        container.appendChild(link);
    }

    addLink("View Site", project.liveUrl);
    addLink("GitHub Repo", project.githubUrl);

    return container;
}


// Start loading projects
loadProjects();
